<?php
defined( 'ABSPATH' ) || exit;

/**
 * Basic SEO: meta description, canonical-friendly Open Graph tags and a store
 * Organization schema. Skipped automatically when Yoast or Rank Math is active.
 * WooCommerce itself prints Product / Breadcrumb structured data.
 */
function nz_seo_plugin_active() {
	return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' );
}

function nz_meta_description() {
	if ( is_singular( 'product' ) ) {
		$p = wc_get_product( get_queried_object_id() );
		$d = $p ? ( $p->get_short_description() ? $p->get_short_description() : $p->get_description() ) : '';
		if ( ! $d && $p ) {
			$d = $p->get_name() . ' با ضمانت اصالت و ارسال به سراسر ایران از نیک‌زر.';
		}
	} elseif ( is_product_category() ) {
		$t = get_queried_object();
		$d = $t->description ? $t->description : 'خرید ' . $t->name . ' نقره با بهترین قیمت و ارسال سریع از نیک‌زر.';
	} elseif ( is_singular() ) {
		$d = get_the_excerpt();
	} else {
		$d = get_bloginfo( 'description' );
	}
	return mb_substr( trim( preg_replace( '/\s+/u', ' ', wp_strip_all_tags( (string) $d ) ) ), 0, 160 );
}

add_action( 'wp_head', function () {
	if ( nz_seo_plugin_active() ) {
		return;
	}
	$desc = nz_meta_description();
	$img  = '';
	if ( is_singular() && has_post_thumbnail() ) {
		$img = get_the_post_thumbnail_url( null, 'large' );
	} elseif ( is_product_category() ) {
		$tid = get_term_meta( get_queried_object_id(), 'thumbnail_id', true );
		$img = $tid ? wp_get_attachment_image_url( $tid, 'large' ) : '';
	}
	if ( ! $img && has_custom_logo() ) {
		$img = wp_get_attachment_image_url( get_theme_mod( 'custom_logo' ), 'full' );
	}
	$url = is_singular() ? get_permalink() : ( is_tax() || is_category() ? get_term_link( get_queried_object() ) : home_url( add_query_arg( array() ) ) );
	if ( $desc ) {
		echo '<meta name="description" content="' . esc_attr( $desc ) . "\">\n";
	}
	echo '<meta property="og:locale" content="fa_IR">' . "\n";
	echo '<meta property="og:site_name" content="' . esc_attr( get_bloginfo( 'name' ) ) . "\">\n";
	echo '<meta property="og:type" content="' . ( is_singular( 'product' ) ? 'product' : 'website' ) . "\">\n";
	echo '<meta property="og:title" content="' . esc_attr( wp_get_document_title() ) . "\">\n";
	if ( $desc ) {
		echo '<meta property="og:description" content="' . esc_attr( $desc ) . "\">\n";
	}
	if ( ! is_wp_error( $url ) ) {
		echo '<meta property="og:url" content="' . esc_url( $url ) . "\">\n";
	}
	if ( $img ) {
		echo '<meta property="og:image" content="' . esc_url( $img ) . "\">\n";
		echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
	}
	if ( is_singular( 'product' ) && ( $p = wc_get_product( get_queried_object_id() ) ) ) {
		echo '<meta property="product:availability" content="' . ( $p->is_in_stock() ? 'in stock' : 'out of stock' ) . "\">\n";
	}
	if ( is_front_page() ) {
		$same = array();
		if ( nz_opt( 'instagram', '' ) ) {
			$same[] = 'https://instagram.com/' . nz_opt( 'instagram' );
		}
		if ( nz_opt( 'telegram', '' ) ) {
			$same[] = 'https://t.me/' . nz_opt( 'telegram' );
		}
		$org = array(
			'@context' => 'https://schema.org',
			'@type'    => 'JewelryStore',
			'name'     => get_bloginfo( 'name' ),
			'url'      => home_url( '/' ),
			'sameAs'   => $same,
		);
		if ( nz_opt( 'store_phone', '' ) ) {
			$org['telephone'] = nz_opt( 'store_phone' );
		}
		if ( $img ) {
			$org['logo'] = $img;
		}
		echo '<script type="application/ld+json">' . wp_json_encode( $org, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ) . "</script>\n";
	}
}, 2 );

// Do not index search, cart, checkout, account and comparison pages.
add_filter( 'wp_robots', function ( $r ) {
	if ( is_search() || ( function_exists( 'is_cart' ) && ( is_cart() || is_checkout() || is_account_page() ) ) || is_page( array( 'compare', 'wishlist', 'track' ) ) ) {
		$r['noindex'] = true;
		$r['follow']  = true;
	}
	return $r;
} );
