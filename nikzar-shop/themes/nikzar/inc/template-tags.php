<?php
defined( 'ABSPATH' ) || exit;

function nzt_opt( $k ) {
	return function_exists( 'nz_opt' ) ? nz_opt( $k, '' ) : '';
}

function nzt_social_links() {
	$out = '';
	if ( nzt_opt( 'instagram' ) ) {
		$out .= '<a href="' . esc_url( 'https://instagram.com/' . nzt_opt( 'instagram' ) ) . '" target="_blank" rel="noopener" aria-label="اینستاگرام">' . nzt_icon( 'insta' ) . '</a>';
	}
	if ( nzt_opt( 'telegram' ) ) {
		$out .= '<a href="' . esc_url( 'https://t.me/' . nzt_opt( 'telegram' ) ) . '" target="_blank" rel="noopener" aria-label="تلگرام">' . nzt_icon( 'tg' ) . '</a>';
	}
	if ( nzt_opt( 'store_whatsapp' ) ) {
		$out .= '<a href="' . esc_url( 'https://wa.me/98' . ltrim( nz_en_digits( nzt_opt( 'store_whatsapp' ) ), '0' ) ) . '" target="_blank" rel="noopener" aria-label="واتساپ">' . nzt_icon( 'wa' ) . '</a>';
	}
	return $out ? '<div class="nz-social">' . $out . '</div>' : '';
}

function nzt_logo() {
	if ( has_custom_logo() ) {
		return get_custom_logo();
	}
	return '<a class="nz-logo" href="' . esc_url( home_url( '/' ) ) . '" rel="home"><b class="nz-logo-mark">NZR</b><span>' . esc_html( get_bloginfo( 'name' ) ) . '</span></a>';
}

function nzt_count( $n ) {
	return esc_html( nz_fa_digits( (int) $n ) );
}
