<?php
defined( 'ABSPATH' ) || exit;

/** Read one Nikzar setting. */
function nz_opt( $key, $default = null ) {
	$all = get_option( 'nz_settings', array() );
	if ( isset( $all[ $key ] ) && '' !== $all[ $key ] ) {
		return $all[ $key ];
	}
	if ( null !== $default ) {
		return $default;
	}
	foreach ( nz_settings_fields() as $tab ) {
		if ( isset( $tab[ $key ][3] ) ) {
			return $tab[ $key ][3];
		}
	}
	return '';
}

/** Persian/Arabic digits → Latin. */
function nz_en_digits( $s ) {
	$fa = array( '۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹', '٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩' );
	$en = array( '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' );
	return str_replace( $fa, $en, (string) $s );
}

/** Latin digits → Persian. */
function nz_fa_digits( $s ) {
	return str_replace( range( 0, 9 ), array( '۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹' ), (string) $s );
}

/** Normalise an Iranian mobile number to 09xxxxxxxxx, or '' when invalid. */
function nz_normalize_mobile( $m ) {
	$m = preg_replace( '/\D+/', '', nz_en_digits( $m ) );
	if ( 0 === strpos( $m, '0098' ) ) {
		$m = '0' . substr( $m, 4 );
	} elseif ( 0 === strpos( $m, '98' ) && strlen( $m ) === 12 ) {
		$m = '0' . substr( $m, 2 );
	} elseif ( strlen( $m ) === 10 && '9' === $m[0] ) {
		$m = '0' . $m;
	}
	return preg_match( '/^09\d{9}$/', $m ) ? $m : '';
}

/** Unify Arabic/Persian letter variants and digits for searching. */
function nz_normalize_text( $s ) {
	$s = str_replace( array( 'ي', 'ك', 'ة', 'ؤ', 'إ', 'أ', '‌' ), array( 'ی', 'ک', 'ه', 'و', 'ا', 'ا', ' ' ), (string) $s );
	return trim( preg_replace( '/\s+/u', ' ', nz_en_digits( $s ) ) );
}

function nz_client_ip() {
	return isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '0.0.0.0';
}

/**
 * Simple fixed-window rate limiter. Returns true when the action is allowed.
 */
function nz_rate_limit( $key, $max, $window ) {
	$t     = 'nz_rl_' . md5( $key );
	$count = (int) get_transient( $t );
	if ( $count >= $max ) {
		return false;
	}
	set_transient( $t, $count + 1, $window );
	return true;
}

/** Format an amount using the store currency (toman). */
function nz_price( $amount ) {
	return trim( str_replace( array( "\xC2\xA0", '&nbsp;' ), ' ', html_entity_decode( wp_strip_all_tags( wc_price( $amount ) ), ENT_QUOTES, 'UTF-8' ) ) );
}

/** Find a user by mobile (user_login or billing_phone). */
function nz_user_by_mobile( $mobile ) {
	$u = get_user_by( 'login', $mobile );
	if ( $u ) {
		return $u;
	}
	$q = get_users( array(
		'meta_key'   => 'billing_phone',
		'meta_value' => $mobile,
		'number'     => 1,
	) );
	return $q ? $q[0] : false;
}
