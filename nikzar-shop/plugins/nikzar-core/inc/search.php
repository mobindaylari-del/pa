<?php
defined( 'ABSPATH' ) || exit;

/** Live search: GET /wp-json/nz/v1/search?q=... (products by name or code, plus categories). */
add_action( 'rest_api_init', function () {
	register_rest_route( 'nz/v1', '/search', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => 'nz_live_search',
		'args'                => array( 'q' => array( 'type' => 'string', 'required' => true ) ),
	) );
} );

function nz_search_ids( $q, $limit ) {
	global $wpdb;
	$q    = nz_normalize_text( $q );
	$like = '%' . $wpdb->esc_like( $q ) . '%';
	// Title (Arabic/Persian variants unified), or SKU.
	$sql = "SELECT p.ID FROM {$wpdb->posts} p
		LEFT JOIN {$wpdb->postmeta} m ON m.post_id = p.ID AND m.meta_key = '_sku'
		WHERE p.post_type = 'product' AND p.post_status = 'publish'
		AND ( REPLACE(REPLACE(REPLACE(p.post_title,'ي','ی'),'ك','ک'),'‌',' ') LIKE %s OR m.meta_value LIKE %s )
		ORDER BY (p.post_title LIKE %s) DESC, p.menu_order ASC, p.post_date DESC
		LIMIT %d";
	$ids = $wpdb->get_col( $wpdb->prepare( $sql, $like, $like, $wpdb->esc_like( $q ) . '%', $limit ) ); // phpcs:ignore
	if ( count( $ids ) < $limit && strpos( $q, ' ' ) !== false ) {
		// Every word must match, in any order.
		$words = array_slice( array_filter( explode( ' ', $q ) ), 0, 5 );
		$where = array();
		$args  = array();
		foreach ( $words as $w ) {
			$where[] = "REPLACE(REPLACE(p.post_title,'ي','ی'),'ك','ک') LIKE %s";
			$args[]  = '%' . $wpdb->esc_like( $w ) . '%';
		}
		$args[] = $limit;
		$more   = $wpdb->get_col( $wpdb->prepare( "SELECT p.ID FROM {$wpdb->posts} p WHERE p.post_type='product' AND p.post_status='publish' AND " . implode( ' AND ', $where ) . ' LIMIT %d', $args ) ); // phpcs:ignore
		$ids    = array_values( array_unique( array_merge( $ids, $more ) ) );
	}
	return array_slice( array_map( 'absint', $ids ), 0, $limit );
}

function nz_live_search( WP_REST_Request $r ) {
	$q = trim( (string) $r->get_param( 'q' ) );
	if ( mb_strlen( $q ) < 2 ) {
		return array( 'products' => array(), 'cats' => array() );
	}
	$items = array();
	foreach ( nz_search_ids( $q, 8 ) as $id ) {
		$p = wc_get_product( $id );
		if ( ! $p || ! $p->is_visible() ) {
			continue;
		}
		$items[] = array(
			'name'  => $p->get_name(),
			'url'   => $p->get_permalink(),
			'price' => html_entity_decode( wp_strip_all_tags( $p->get_price_html() ) ),
			'img'   => wp_get_attachment_image_url( $p->get_image_id(), 'woocommerce_gallery_thumbnail' ),
			'stock' => $p->is_in_stock(),
		);
	}
	$cats = array();
	foreach ( get_terms( array( 'taxonomy' => 'product_cat', 'hide_empty' => true, 'name__like' => nz_normalize_text( $q ), 'number' => 4 ) ) as $t ) {
		$cats[] = array( 'name' => $t->name, 'url' => get_term_link( $t ), 'count' => $t->count );
	}
	return array(
		'products' => $items,
		'cats'     => $cats,
		'all'      => add_query_arg( array( 's' => $q, 'post_type' => 'product' ), home_url( '/' ) ),
	);
}

/** Make the normal shop search use the same matching (variants + product code). */
add_action( 'pre_get_posts', function ( $q ) {
	if ( is_admin() || ! $q->is_main_query() || ! $q->is_search() ) {
		return;
	}
	$s = $q->get( 's' );
	if ( '' === $s ) {
		return;
	}
	$ids = nz_search_ids( $s, 300 );
	$q->set( 'post_type', 'product' );
	$q->set( 'post__in', $ids ? $ids : array( 0 ) );
	$q->set( 'nz_search', $s );
	$q->set( 's', '' );
	$q->is_search = true;
}, 20 );

// Keep the search term visible in templates after we cleared it from the query.
add_filter( 'get_search_query', function ( $s ) {
	global $wp_query;
	return ( '' === $s && $wp_query && $wp_query->get( 'nz_search' ) ) ? $wp_query->get( 'nz_search' ) : $s;
} );
