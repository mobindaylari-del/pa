<?php
defined( 'ABSPATH' ) || exit;

/**
 * Mobile + one-time-code login/registration.
 * REST: POST /nz/v1/otp/send {mobile}, POST /nz/v1/otp/verify {mobile, code, optin}
 */
add_action( 'rest_api_init', function () {
	register_rest_route( 'nz/v1', '/otp/send', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true',
		'callback'            => 'nz_otp_send',
	) );
	register_rest_route( 'nz/v1', '/otp/verify', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true',
		'callback'            => 'nz_otp_verify',
	) );
} );

function nz_otp_enabled() {
	return '1' === nz_opt( 'otp_enabled', '0' );
}

function nz_otp_key( $mobile ) {
	return 'nz_otp_' . md5( $mobile . wp_salt( 'auth' ) );
}

function nz_otp_send( WP_REST_Request $req ) {
	if ( ! nz_otp_enabled() ) {
		return new WP_Error( 'nz_off', 'ورود پیامکی غیرفعال است.', array( 'status' => 403 ) );
	}
	$mobile = nz_normalize_mobile( $req->get_param( 'mobile' ) );
	if ( ! $mobile ) {
		return new WP_Error( 'nz_mobile', 'شماره موبایل معتبر نیست.', array( 'status' => 400 ) );
	}
	if ( get_transient( 'nz_otp_wait_' . md5( $mobile ) ) ) {
		return new WP_Error( 'nz_wait', 'کد قبلاً ارسال شده؛ کمی صبر کنید.', array( 'status' => 429 ) );
	}
	if ( ! nz_rate_limit( 'otp_ip_' . nz_client_ip(), 8, HOUR_IN_SECONDS ) || ! nz_rate_limit( 'otp_m_' . $mobile, 5, HOUR_IN_SECONDS ) ) {
		return new WP_Error( 'nz_limit', 'تعداد درخواست‌ها زیاد است. یک ساعت دیگر تلاش کنید.', array( 'status' => 429 ) );
	}
	$code = (string) wp_rand( 10000, 99999 );
	set_transient( nz_otp_key( $mobile ), array(
		'h' => wp_hash_password( $code ),
		'n' => 0,
	), 3 * MINUTE_IN_SECONDS );
	set_transient( 'nz_otp_wait_' . md5( $mobile ), 1, 90 );
	if ( ! nz_sms_otp( $mobile, $code ) ) {
		delete_transient( 'nz_otp_wait_' . md5( $mobile ) );
		return new WP_Error( 'nz_sms', 'ارسال پیامک ناموفق بود. دوباره تلاش کنید.', array( 'status' => 502 ) );
	}
	return array(
		'ok'     => true,
		'wait'   => 90,
		'exists' => (bool) nz_user_by_mobile( $mobile ),
	);
}

function nz_otp_verify( WP_REST_Request $req ) {
	$mobile = nz_normalize_mobile( $req->get_param( 'mobile' ) );
	$code   = preg_replace( '/\D/', '', nz_en_digits( $req->get_param( 'code' ) ) );
	if ( ! $mobile || strlen( $code ) !== 5 ) {
		return new WP_Error( 'nz_bad', 'کد واردشده درست نیست.', array( 'status' => 400 ) );
	}
	$k = nz_otp_key( $mobile );
	$t = get_transient( $k );
	if ( ! $t ) {
		return new WP_Error( 'nz_expired', 'کد منقضی شده؛ دوباره درخواست کنید.', array( 'status' => 400 ) );
	}
	if ( $t['n'] >= 5 ) {
		delete_transient( $k );
		return new WP_Error( 'nz_tries', 'تعداد تلاش زیاد بود؛ کد جدید بگیرید.', array( 'status' => 429 ) );
	}
	if ( ! wp_check_password( $code, $t['h'] ) ) {
		$t['n']++;
		set_transient( $k, $t, 3 * MINUTE_IN_SECONDS );
		return new WP_Error( 'nz_bad', 'کد واردشده درست نیست.', array( 'status' => 400 ) );
	}
	delete_transient( $k );

	$user = nz_user_by_mobile( $mobile );
	$new  = false;
	if ( ! $user ) {
		// WooCommerce requires an e-mail; mobile-only customers get a non-deliverable placeholder.
		$uid  = wc_create_new_customer( $mobile . '@mobile.invalid', $mobile, wp_generate_password( 24 ), array( 'first_name' => '' ) );
		if ( is_wp_error( $uid ) ) {
			return new WP_Error( 'nz_create', $uid->get_error_message(), array( 'status' => 500 ) );
		}
		update_user_meta( $uid, 'billing_phone', $mobile );
		$user = get_user_by( 'id', $uid );
		$new  = true;
	}
	if ( $req->get_param( 'optin' ) ) {
		update_user_meta( $user->ID, 'nz_sms_optin', '1' );
	}
	wp_clear_auth_cookie();
	wp_set_current_user( $user->ID );
	wp_set_auth_cookie( $user->ID, true, is_ssl() );
	do_action( 'wp_login', $user->user_login, $user );
	if ( $new ) {
		do_action( 'nz_customer_registered', $user->ID );
	}
	$redirect = wp_validate_redirect( (string) $req->get_param( 'redirect' ), wc_get_page_permalink( 'myaccount' ) );
	return array(
		'ok'       => true,
		'new'      => $new,
		'redirect' => $redirect,
	);
}

/** Allow customers to enter a mobile number as the WooCommerce username/email login too. */
add_filter( 'authenticate', function ( $user, $username, $password ) {
	if ( $user instanceof WP_User || '' === $username || '' === $password ) {
		return $user;
	}
	$m = nz_normalize_mobile( $username );
	if ( $m ) {
		$u = nz_user_by_mobile( $m );
		if ( $u ) {
			return wp_authenticate_username_password( null, $u->user_login, $password );
		}
	}
	return $user;
}, 25, 3 );

/** Remember the SMS opt-in checkbox at checkout and in account details. */
add_action( 'woocommerce_after_checkout_billing_form', function () {
	if ( is_user_logged_in() && get_user_meta( get_current_user_id(), 'nz_sms_optin', true ) ) {
		return;
	}
	echo '<p class="form-row nz-optin"><label class="woocommerce-form__label woocommerce-form__label-for-checkbox checkbox"><input type="checkbox" name="nz_sms_optin" value="1" class="woocommerce-form__input-checkbox"> <span>اطلاع از تخفیف‌ها و محصولات جدید با پیامک</span></label></p>';
} );

add_action( 'woocommerce_checkout_order_processed', function ( $order_id ) {
	if ( empty( $_POST['nz_sms_optin'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification -- checkout nonce verified by WooCommerce.
		return;
	}
	$order = wc_get_order( $order_id );
	if ( $order && $order->get_customer_id() ) {
		update_user_meta( $order->get_customer_id(), 'nz_sms_optin', '1' );
	}
} );

/** Validate & normalise the billing phone as an Iranian mobile. */
add_action( 'woocommerce_after_checkout_validation', function ( $data, $errors ) {
	if ( ! empty( $data['billing_phone'] ) && ! nz_normalize_mobile( $data['billing_phone'] ) ) {
		$errors->add( 'billing_phone', 'شماره موبایل را به شکل ۰۹۱۲۳۴۵۶۷۸۹ وارد کنید.' );
	}
}, 10, 2 );

add_filter( 'woocommerce_process_checkout_field_billing_phone', function ( $v ) {
	$m = nz_normalize_mobile( $v );
	return $m ? $m : $v;
} );

add_filter( 'woocommerce_billing_fields', function ( $f ) {
	if ( isset( $f['billing_phone'] ) ) {
		$f['billing_phone']['required'] = true;
		$f['billing_phone']['label']    = 'موبایل';
		$f['billing_phone']['priority'] = 25;
	}
	if ( isset( $f['billing_email'] ) ) {
		$f['billing_email']['required'] = false;
	}
	return $f;
} );

/** Never try to e-mail placeholder addresses of mobile-only customers. */
add_filter( 'pre_wp_mail', function ( $null, $atts ) {
	$to = is_array( $atts['to'] ) ? $atts['to'] : explode( ',', (string) $atts['to'] );
	$to = array_filter( array_map( 'trim', $to ) );
	if ( $to && count( preg_grep( '/@mobile\.invalid$/i', $to ) ) === count( $to ) ) {
		return false;
	}
	return $null;
}, 10, 2 );

/** Placeholder emails of mobile-only accounts are never shown. */
function nz_is_placeholder_email( $e ) {
	return is_string( $e ) && (bool) preg_match( '/@mobile\.invalid$/i', $e );
}
add_filter( 'woocommerce_order_get_billing_email', function ( $e ) {
	return nz_is_placeholder_email( $e ) ? '' : $e;
} );
add_filter( 'woocommerce_customer_get_billing_email', function ( $e ) {
	return nz_is_placeholder_email( $e ) ? '' : $e;
} );
add_filter( 'woocommerce_customer_get_email', function ( $e ) {
	return ( ! is_admin() && nz_is_placeholder_email( $e ) ) ? '' : $e;
} );
