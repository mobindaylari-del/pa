<?php
defined( 'ABSPATH' ) || exit;

/**
 * "خبرم کن": customers leave a mobile number on a product to get an SMS when it
 * is back in stock or goes on sale.
 */
function nz_alerts_table() {
	global $wpdb;
	return $wpdb->prefix . 'nz_alerts';
}

function nz_alerts_install_table() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = nz_alerts_table();
	dbDelta( "CREATE TABLE {$t} (
		id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
		product_id bigint(20) unsigned NOT NULL,
		mobile varchar(15) NOT NULL,
		kind varchar(10) NOT NULL,
		created datetime NOT NULL,
		sent datetime NULL,
		PRIMARY KEY  (id),
		KEY product_kind (product_id, kind, sent),
		UNIQUE KEY uniq (product_id, mobile, kind)
	) {$wpdb->get_charset_collate()};" );
	update_option( 'nz_db_version', NZ_VERSION );
}

add_action( 'plugins_loaded', function () {
	if ( get_option( 'nz_db_version' ) !== NZ_VERSION ) {
		nz_alerts_install_table();
	}
} );

add_action( 'rest_api_init', function () {
	register_rest_route( 'nz/v1', '/alert', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true',
		'callback'            => function ( WP_REST_Request $r ) {
			global $wpdb;
			$pid    = absint( $r->get_param( 'product' ) );
			$kind   = 'sale' === $r->get_param( 'kind' ) ? 'sale' : 'stock';
			$mobile = nz_normalize_mobile( $r->get_param( 'mobile' ) );
			if ( ! $mobile ) {
				return new WP_Error( 'nz_mobile', 'شماره موبایل معتبر نیست.', array( 'status' => 400 ) );
			}
			if ( ! $pid || 'product' !== get_post_type( $pid ) ) {
				return new WP_Error( 'nz_product', 'محصول پیدا نشد.', array( 'status' => 404 ) );
			}
			if ( ! nz_rate_limit( 'alert_' . nz_client_ip(), 20, HOUR_IN_SECONDS ) ) {
				return new WP_Error( 'nz_limit', 'درخواست زیاد بود؛ بعداً تلاش کنید.', array( 'status' => 429 ) );
			}
			$wpdb->query( $wpdb->prepare( 'INSERT INTO ' . nz_alerts_table() . ' (product_id, mobile, kind, created) VALUES (%d, %s, %s, %s) ON DUPLICATE KEY UPDATE sent = NULL, created = VALUES(created)', $pid, $mobile, $kind, current_time( 'mysql' ) ) ); // phpcs:ignore
			return array(
				'ok'      => true,
				'message' => 'stock' === $kind ? 'به‌محض موجود شدن، پیامک می‌گیرید.' : 'اولین تخفیف این محصول را پیامک می‌کنیم.',
			);
		},
	) );
} );

function nz_alerts_dispatch( $product_id, $kind, $reason ) {
	global $wpdb;
	$t    = nz_alerts_table();
	$rows = $wpdb->get_results( $wpdb->prepare( "SELECT id, mobile FROM {$t} WHERE product_id = %d AND kind = %s AND sent IS NULL LIMIT 500", $product_id, $kind ) ); // phpcs:ignore
	if ( ! $rows ) {
		return;
	}
	$p   = wc_get_product( $product_id );
	$msg = nz_tpl( nz_opt( 'tpl_alert' ), array(
		'product' => $p ? $p->get_name() : '',
		'link'    => wp_get_shortlink( $product_id ) ? wp_get_shortlink( $product_id ) : get_permalink( $product_id ),
		'reason'  => $reason,
	) );
	foreach ( array_chunk( $rows, 90 ) as $chunk ) {
		if ( nz_sms_send( wp_list_pluck( $chunk, 'mobile' ), $msg ) ) {
			$ids = implode( ',', array_map( 'absint', wp_list_pluck( $chunk, 'id' ) ) );
			$wpdb->query( $wpdb->prepare( "UPDATE {$t} SET sent = %s WHERE id IN ({$ids})", current_time( 'mysql' ) ) ); // phpcs:ignore
		}
	}
}

add_action( 'woocommerce_product_set_stock_status', function ( $id, $status ) {
	if ( 'instock' === $status ) {
		$p = wc_get_product( $id );
		nz_alerts_dispatch( $p && $p->get_parent_id() ? $p->get_parent_id() : $id, 'stock', 'دوباره موجود شد' );
	}
}, 10, 2 );
add_action( 'woocommerce_variation_set_stock_status', function ( $id, $status ) {
	if ( 'instock' === $status ) {
		$p = wc_get_product( $id );
		if ( $p ) {
			nz_alerts_dispatch( $p->get_parent_id(), 'stock', 'دوباره موجود شد' );
		}
	}
}, 10, 2 );

/* Sale alert: fire when a product goes from "not on sale" to "on sale". */
add_action( 'woocommerce_update_product', function ( $id ) {
	$p = wc_get_product( $id );
	if ( ! $p ) {
		return;
	}
	$was = (bool) get_post_meta( $id, '_nz_was_on_sale', true );
	$now = $p->is_on_sale();
	if ( $now !== $was ) {
		update_post_meta( $id, '_nz_was_on_sale', $now ? 1 : 0 );
	}
	if ( $now && ! $was ) {
		nz_alerts_dispatch( $id, 'sale', 'تخفیف خورد' );
	}
}, 20 );

/* Admin: subscriber counts on the product list. */
add_filter( 'manage_edit-product_columns', function ( $c ) {
	$c['nz_alerts'] = 'خبرم کن';
	return $c;
} );
add_action( 'manage_product_posts_custom_column', function ( $col, $id ) {
	global $wpdb;
	if ( 'nz_alerts' !== $col ) {
		return;
	}
	$n = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM ' . nz_alerts_table() . ' WHERE product_id = %d AND sent IS NULL', $id ) ); // phpcs:ignore
	echo $n ? esc_html( $n ) . ' نفر' : '—';
}, 10, 2 );
