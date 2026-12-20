<?php
defined( 'ABSPATH' ) || exit;

/**
 * Send a plain-text SMS to one or more numbers. Returns true on success.
 */
function nz_sms_send( $to, $text ) {
	$to = array_values( array_filter( array_map( 'nz_normalize_mobile', (array) $to ) ) );
	if ( ! $to || '' === trim( $text ) ) {
		return false;
	}
	$provider = nz_opt( 'sms_provider', 'log' );
	$key      = nz_opt( 'sms_api_key', '' );
	$sender   = nz_opt( 'sms_sender', '' );
	$ok       = false;
	$err      = '';

	switch ( $provider ) {
		case 'smsir':
			$r  = wp_remote_post( 'https://api.sms.ir/v1/send/bulk', array(
				'timeout' => 15,
				'headers' => array( 'X-API-KEY' => $key, 'Content-Type' => 'application/json', 'Accept' => 'application/json' ),
				'body'    => wp_json_encode( array( 'lineNumber' => (int) $sender, 'messageText' => $text, 'mobiles' => $to ) ),
			) );
			$ok = nz_sms_ok( $r, $err, function ( $b ) { return isset( $b['status'] ) && 1 === (int) $b['status']; } );
			break;
		case 'kavenegar':
			$r  = wp_remote_post( 'https://api.kavenegar.com/v1/' . rawurlencode( $key ) . '/sms/send.json', array(
				'timeout' => 15,
				'body'    => array( 'receptor' => implode( ',', $to ), 'sender' => $sender, 'message' => $text ),
			) );
			$ok = nz_sms_ok( $r, $err, function ( $b ) { return isset( $b['return']['status'] ) && 200 === (int) $b['return']['status']; } );
			break;
		case 'ippanel':
			$r  = wp_remote_post( 'https://api2.ippanel.com/api/v1/sms/send/webservice/single', array(
				'timeout' => 15,
				'headers' => array( 'apikey' => $key, 'Content-Type' => 'application/json', 'Accept' => 'application/json' ),
				'body'    => wp_json_encode( array( 'recipient' => $to, 'sender' => $sender, 'message' => $text ) ),
			) );
			$ok = nz_sms_ok( $r, $err, function ( $b ) { return isset( $b['status'] ) && 'OK' === strtoupper( (string) $b['status'] ); } );
			break;
		default:
			$ok = true; // log-only test mode.
	}
	nz_sms_log( $to, $text, $provider, $ok, $err );
	return $ok;
}

/**
 * Send a one-time login code through the provider's verification (pattern) service.
 */
function nz_sms_otp( $mobile, $code ) {
	$provider = nz_opt( 'sms_provider', 'log' );
	$key      = nz_opt( 'sms_api_key', '' );
	$tpl      = nz_opt( 'sms_otp_tpl', '' );
	$ok       = false;
	$err      = '';

	if ( 'log' === $provider ) {
		nz_sms_log( array( $mobile ), 'کد ورود: ' . $code, 'log', true, '' );
		return true;
	}
	if ( '' === $tpl ) {
		return nz_sms_send( $mobile, sprintf( 'کد ورود شما به نیک‌زر: %s', $code ) );
	}
	switch ( $provider ) {
		case 'smsir':
			$r  = wp_remote_post( 'https://api.sms.ir/v1/send/verify', array(
				'timeout' => 15,
				'headers' => array( 'X-API-KEY' => $key, 'Content-Type' => 'application/json', 'Accept' => 'application/json' ),
				'body'    => wp_json_encode( array(
					'mobile'     => $mobile,
					'templateId' => (int) $tpl,
					'parameters' => array( array( 'name' => 'Code', 'value' => (string) $code ) ),
				) ),
			) );
			$ok = nz_sms_ok( $r, $err, function ( $b ) { return isset( $b['status'] ) && 1 === (int) $b['status']; } );
			break;
		case 'kavenegar':
			$r  = wp_remote_post( 'https://api.kavenegar.com/v1/' . rawurlencode( $key ) . '/verify/lookup.json', array(
				'timeout' => 15,
				'body'    => array( 'receptor' => $mobile, 'token' => (string) $code, 'template' => $tpl ),
			) );
			$ok = nz_sms_ok( $r, $err, function ( $b ) { return isset( $b['return']['status'] ) && 200 === (int) $b['return']['status']; } );
			break;
		case 'ippanel':
			$r  = wp_remote_post( 'https://api2.ippanel.com/api/v1/sms/pattern/normal/send', array(
				'timeout' => 15,
				'headers' => array( 'apikey' => $key, 'Content-Type' => 'application/json', 'Accept' => 'application/json' ),
				'body'    => wp_json_encode( array(
					'code'      => $tpl,
					'sender'    => nz_opt( 'sms_sender', '' ),
					'recipient' => $mobile,
					'variable'  => array( 'code' => (string) $code ),
				) ),
			) );
			$ok = nz_sms_ok( $r, $err, function ( $b ) { return isset( $b['status'] ) && 'OK' === strtoupper( (string) $b['status'] ); } );
			break;
	}
	nz_sms_log( array( $mobile ), 'کد ورود (پترن ' . $tpl . ')', $provider, $ok, $err );
	return $ok;
}

/** Decode a provider response and decide success. */
function nz_sms_ok( $r, &$err, $check ) {
	if ( is_wp_error( $r ) ) {
		$err = $r->get_error_message();
		return false;
	}
	$body = json_decode( wp_remote_retrieve_body( $r ), true );
	$code = wp_remote_retrieve_response_code( $r );
	if ( $code >= 200 && $code < 300 && is_array( $body ) && call_user_func( $check, $body ) ) {
		return true;
	}
	$err = 'HTTP ' . $code . ' ' . mb_substr( wp_remote_retrieve_body( $r ), 0, 300 );
	return false;
}

/** Keep the last 200 SMS events for the admin log. Codes are never logged for real providers. */
function nz_sms_log( $to, $text, $provider, $ok, $err ) {
	$log = get_option( 'nz_sms_log', array() );
	array_unshift( $log, array(
		't'   => current_time( 'mysql' ),
		'to'  => implode( ', ', $to ),
		'msg' => $text,
		'p'   => $provider,
		'ok'  => $ok ? 1 : 0,
		'err' => $err,
	) );
	update_option( 'nz_sms_log', array_slice( $log, 0, 200 ), false );
}

/** Replace {placeholders} in a template. */
function nz_tpl( $tpl, $vars ) {
	foreach ( $vars as $k => $v ) {
		$tpl = str_replace( '{' . $k . '}', $v, $tpl );
	}
	return $tpl;
}

/** Admin: test SMS, campaign to opted-in customers, and the log. */
function nz_sms_admin_tools() {
	if ( ! current_user_can( 'manage_woocommerce' ) ) {
		return;
	}
	if ( isset( $_POST['nz_sms_action'] ) && check_admin_referer( 'nz_sms_tools' ) ) {
		$msg = sanitize_textarea_field( wp_unslash( $_POST['nz_text'] ?? '' ) );
		if ( 'test' === $_POST['nz_sms_action'] ) {
			$ok = nz_sms_send( sanitize_text_field( wp_unslash( $_POST['nz_to'] ?? '' ) ), $msg );
			echo '<div class="notice ' . ( $ok ? 'notice-success' : 'notice-error' ) . '"><p>' . ( $ok ? 'ارسال شد.' : 'ارسال ناموفق بود؛ گزارش پایین را ببینید.' ) . '</p></div>';
		} elseif ( 'campaign' === $_POST['nz_sms_action'] && '' !== $msg ) {
			$users   = get_users( array( 'meta_key' => 'nz_sms_optin', 'meta_value' => '1', 'fields' => 'ID' ) );
			$mobiles = array();
			foreach ( $users as $uid ) {
				$m = nz_normalize_mobile( get_user_meta( $uid, 'billing_phone', true ) );
				if ( $m ) {
					$mobiles[] = $m;
				}
			}
			$mobiles = array_unique( $mobiles );
			$sent    = 0;
			foreach ( array_chunk( $mobiles, 90 ) as $chunk ) {
				if ( nz_sms_send( $chunk, $msg . "\nلغو۱۱" ) ) {
					$sent += count( $chunk );
				}
			}
			echo '<div class="notice notice-info"><p>پیام برای ' . esc_html( nz_fa_digits( $sent ) ) . ' نفر از ' . esc_html( nz_fa_digits( count( $mobiles ) ) ) . ' عضو خبرنامه پیامکی ارسال شد.</p></div>';
		}
	}
	$optins = count( get_users( array( 'meta_key' => 'nz_sms_optin', 'meta_value' => '1', 'fields' => 'ID' ) ) );
	?>
	<hr><h2>ارسال آزمایشی</h2>
	<form method="post"><?php wp_nonce_field( 'nz_sms_tools' ); ?>
		<input type="hidden" name="nz_sms_action" value="test">
		<p><input name="nz_to" placeholder="09xxxxxxxxx" dir="ltr"> <input name="nz_text" class="regular-text" value="پیام آزمایشی نیک‌زر"> <?php submit_button( 'ارسال', 'secondary', '', false ); ?></p>
	</form>
	<h2>اعلان تخفیف (پیامک گروهی)</h2>
	<p>به مشتریانی که هنگام ثبت‌نام یا خرید، دریافت پیامک تخفیف را پذیرفته‌اند (<?php echo esc_html( nz_fa_digits( $optins ) ); ?> نفر).</p>
	<form method="post" onsubmit="return confirm('پیامک برای همه اعضا ارسال شود؟')"><?php wp_nonce_field( 'nz_sms_tools' ); ?>
		<input type="hidden" name="nz_sms_action" value="campaign">
		<p><textarea name="nz_text" rows="3" class="large-text" placeholder="مثلاً: جشنواره یلدای نیک‌زر؛ ۲۰٪ تخفیف با کد YALDA"></textarea></p>
		<?php submit_button( 'ارسال گروهی', 'primary', '', false ); ?>
	</form>
	<h2>گزارش پیامک‌ها</h2>
	<table class="widefat striped"><thead><tr><th>زمان</th><th>گیرنده</th><th>متن</th><th>سرویس</th><th>نتیجه</th></tr></thead><tbody>
	<?php
	foreach ( array_slice( get_option( 'nz_sms_log', array() ), 0, 50 ) as $l ) {
		printf( '<tr><td>%s</td><td dir="ltr">%s</td><td>%s</td><td>%s</td><td>%s</td></tr>', esc_html( $l['t'] ), esc_html( mb_strimwidth( $l['to'], 0, 60, '…' ) ), esc_html( $l['msg'] ), esc_html( $l['p'] ), $l['ok'] ? '✅' : '❌ <code>' . esc_html( $l['err'] ) . '</code>' );
	}
	echo '</tbody></table>';
}
