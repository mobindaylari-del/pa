<?php
defined( 'ABSPATH' ) || exit;

/**
 * Wishlist (account-bound for members, cookie for guests; merged on login)
 * and product comparison (cookie, max 4).
 */
function nz_page_url( $key ) {
	$pages = get_option( 'nz_pages', array() );
	return ! empty( $pages[ $key ] ) ? get_permalink( $pages[ $key ] ) : home_url( '/' . $key . '/' );
}

function nz_cookie_ids( $name ) {
	$raw = isset( $_COOKIE[ $name ] ) ? sanitize_text_field( wp_unslash( $_COOKIE[ $name ] ) ) : '';
	return array_values( array_unique( array_filter( array_map( 'absint', explode( '.', $raw ) ) ) ) );
}

function nz_set_cookie_ids( $name, $ids ) {
	$v = implode( '.', array_map( 'absint', $ids ) );
	$_COOKIE[ $name ] = $v;
	if ( ! headers_sent() ) {
		setcookie( $name, $v, array(
			'expires'  => time() + YEAR_IN_SECONDS,
			'path'     => COOKIEPATH ? COOKIEPATH : '/',
			'secure'   => is_ssl(),
			'httponly' => false,
			'samesite' => 'Lax',
		) );
	}
}

function nz_list_get( $type ) {
	if ( 'wishlist' === $type && is_user_logged_in() ) {
		$ids = get_user_meta( get_current_user_id(), 'nz_wishlist', true );
		return is_array( $ids ) ? array_values( array_map( 'absint', $ids ) ) : array();
	}
	return nz_cookie_ids( 'wishlist' === $type ? 'nz_wl' : 'nz_cmp' );
}

function nz_list_save( $type, $ids ) {
	$ids = array_values( array_unique( array_filter( array_map( 'absint', $ids ) ) ) );
	if ( 'wishlist' === $type && is_user_logged_in() ) {
		update_user_meta( get_current_user_id(), 'nz_wishlist', $ids );
		return $ids;
	}
	nz_set_cookie_ids( 'wishlist' === $type ? 'nz_wl' : 'nz_cmp', $ids );
	return $ids;
}

add_action( 'wp_login', function ( $login, $user ) {
	$guest = nz_cookie_ids( 'nz_wl' );
	if ( ! $guest ) {
		return;
	}
	$mine = get_user_meta( $user->ID, 'nz_wishlist', true );
	$mine = is_array( $mine ) ? $mine : array();
	update_user_meta( $user->ID, 'nz_wishlist', array_values( array_unique( array_merge( $mine, $guest ) ) ) );
	nz_set_cookie_ids( 'nz_wl', array() );
}, 10, 2 );

add_action( 'rest_api_init', function () {
	register_rest_route( 'nz/v1', '/list/(?P<type>wishlist|compare)', array(
		array(
			'methods'             => 'GET',
			'permission_callback' => '__return_true',
			'callback'            => function ( $r ) {
				$ids = nz_list_get( $r['type'] );
				return array( 'ids' => $ids, 'count' => count( $ids ) );
			},
		),
		array(
			'methods'             => 'POST',
			'permission_callback' => '__return_true',
			'callback'            => 'nz_list_toggle',
		),
	) );
} );

function nz_list_toggle( WP_REST_Request $r ) {
	$type = $r['type'];
	$id   = absint( $r->get_param( 'id' ) );
	$p    = $id ? wc_get_product( $id ) : null;
	if ( ! $p || 'publish' !== $p->get_status() ) {
		return new WP_Error( 'nz_product', 'محصول پیدا نشد.', array( 'status' => 404 ) );
	}
	$ids = nz_list_get( $type );
	$in  = in_array( $id, $ids, true );
	$msg = '';
	if ( $in ) {
		$ids = array_diff( $ids, array( $id ) );
		$msg = 'wishlist' === $type ? 'از علاقه‌مندی‌ها حذف شد' : 'از مقایسه حذف شد';
	} else {
		if ( 'compare' === $type && count( $ids ) >= 4 ) {
			array_shift( $ids );
		}
		$ids[] = $id;
		$msg   = 'wishlist' === $type ? 'به علاقه‌مندی‌ها اضافه شد' : 'به مقایسه اضافه شد';
	}
	$ids = nz_list_save( $type, $ids );
	return array(
		'ids'     => $ids,
		'count'   => count( $ids ),
		'active'  => ! $in,
		'message' => $msg,
		'url'     => nz_page_url( $type ),
	);
}

/** Wishlist page. */
add_shortcode( 'nz_wishlist', function () {
	$ids = nz_list_get( 'wishlist' );
	if ( ! $ids ) {
		return '<div class="nz-empty"><p>هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.</p><a class="button nz-btn" href="' . esc_url( wc_get_page_permalink( 'shop' ) ) . '">دیدن محصولات</a></div>';
	}
	$out = '';
	if ( ! is_user_logged_in() ) {
		$out .= '<p class="nz-notice">برای نگه‌داشتن این لیست روی همه دستگاه‌ها، <a href="' . esc_url( wc_get_page_permalink( 'myaccount' ) ) . '">وارد حساب شوید</a>.</p>';
	}
	return $out . do_shortcode( '[products ids="' . esc_attr( implode( ',', $ids ) ) . '" orderby="post__in" columns="4" limit="48"]' );
} );

/** Comparison table. */
add_shortcode( 'nz_compare', function () {
	$ids = nz_list_get( 'compare' );
	$ps  = array_filter( array_map( 'wc_get_product', $ids ) );
	if ( ! $ps ) {
		return '<div class="nz-empty"><p>برای مقایسه، روی آیکون مقایسه در کارت محصولات بزنید (حداکثر ۴ محصول).</p><a class="button nz-btn" href="' . esc_url( wc_get_page_permalink( 'shop' ) ) . '">دیدن محصولات</a></div>';
	}
	$rows = array(
		'قیمت'      => function ( $p ) { return $p->get_price_html(); },
		'دسته'      => function ( $p ) { return wc_get_product_category_list( $p->get_id(), '، ' ); },
		'وضعیت'     => function ( $p ) { return $p->is_in_stock() ? '<span class="in">موجود</span>' : '<span class="out">ناموجود</span>'; },
		'امتیاز'    => function ( $p ) { return $p->get_rating_count() ? wc_get_rating_html( $p->get_average_rating() ) : '—'; },
		'وزن'       => function ( $p ) { return $p->get_weight() ? esc_html( nz_fa_digits( $p->get_weight() ) ) . ' گرم' : '—'; },
		'کد محصول'  => function ( $p ) { return $p->get_sku() ? '<span dir="ltr">' . esc_html( $p->get_sku() ) . '</span>' : '—'; },
	);
	$attrs = array();
	foreach ( $ps as $p ) {
		foreach ( $p->get_attributes() as $a ) {
			$attrs[ $a->get_name() ] = wc_attribute_label( $a->get_name() );
		}
	}
	ob_start();
	echo '<div class="nz-compare"><table><thead><tr><th></th>';
	foreach ( $ps as $p ) {
		printf( '<th><button class="nz-cmp-remove" data-nz-list="compare" data-id="%1$d" aria-label="حذف">×</button><a href="%2$s">%3$s<b>%4$s</b></a><a class="button nz-btn nz-btn-sm" href="%2$s">مشاهده و خرید</a></th>', $p->get_id(), esc_url( $p->get_permalink() ), $p->get_image( 'woocommerce_thumbnail' ), esc_html( $p->get_name() ) );
	}
	echo '</tr></thead><tbody>';
	foreach ( $rows as $label => $fn ) {
		echo '<tr><th>' . esc_html( $label ) . '</th>';
		foreach ( $ps as $p ) {
			echo '<td>' . wp_kses_post( $fn( $p ) ) . '</td>';
		}
		echo '</tr>';
	}
	foreach ( $attrs as $name => $label ) {
		echo '<tr><th>' . esc_html( $label ) . '</th>';
		foreach ( $ps as $p ) {
			$v = $p->get_attribute( $name );
			echo '<td>' . esc_html( $v ? $v : '—' ) . '</td>';
		}
		echo '</tr>';
	}
	echo '</tbody></table></div>';
	return ob_get_clean();
} );
