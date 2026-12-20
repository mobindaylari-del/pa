<?php
defined( 'ABSPATH' ) || exit;

/** Field definitions: tab => [ key => [label, type, help, default] ]. */
function nz_settings_fields() {
	return array(
		'general' => array(
			'_title'          => 'عمومی',
			'store_phone'     => array( 'تلفن پشتیبانی', 'text', 'در سربرگ، پاورقی و صفحه تماس نمایش داده می‌شود.' ),
			'store_whatsapp'  => array( 'شماره واتساپ', 'text', 'مثلاً 09121234567' ),
			'store_email'     => array( 'ایمیل پشتیبانی', 'text', '' ),
			'store_address'   => array( 'آدرس', 'textarea', '' ),
			'work_hours'      => array( 'ساعات پاسخگویی', 'text', 'مثلاً شنبه تا پنجشنبه ۱۰ تا ۲۰' ),
			'instagram'       => array( 'آیدی اینستاگرام', 'text', 'بدون @' ),
			'telegram'        => array( 'آیدی تلگرام', 'text', 'بدون @' ),
			'announce_on'     => array( 'نوار اعلان بالای سایت', 'checkbox', 'برای اطلاع‌رسانی تخفیف‌ها و جشنواره‌ها' ),
			'announce_text'   => array( 'متن نوار اعلان', 'text', '' ),
			'announce_link'   => array( 'لینک نوار اعلان', 'text', '' ),
			'chat_code'       => array( 'کد چت آنلاین', 'code', 'کد اسکریپتی که گفتینو، رایچت یا کریسپ می‌دهند را اینجا بگذارید.' ),
			'enamad_code'     => array( 'کد نماد اعتماد', 'code', 'کد HTML نماد اعتماد الکترونیکی برای پاورقی.' ),
		),
		'sms'     => array(
			'_title'          => 'پیامک',
			'sms_provider'    => array( 'سرویس پیامک', 'select', '«ثبت در گزارش» فقط برای آزمایش است و پیامکی ارسال نمی‌کند.', 'log', array(
				'log'       => 'ثبت در گزارش (آزمایشی)',
				'smsir'     => 'sms.ir',
				'kavenegar' => 'کاوه‌نگار',
				'ippanel'   => 'فراز اس‌ام‌اس / IPPanel',
			) ),
			'sms_api_key'     => array( 'کلید API', 'password', '' ),
			'sms_sender'      => array( 'شماره خط ارسال', 'text', 'برای پیامک‌های متنی (اعلان سفارش و پیامک گروهی).' ),
			'sms_otp_tpl'     => array( 'کد قالب (پترن) کد ورود', 'text', 'sms.ir: شناسه قالب با پارامتر Code — کاوه‌نگار: نام قالب با %token — فراز: کد پترن با متغیر code' ),
			'otp_enabled'     => array( 'ورود و ثبت‌نام با کد پیامکی', 'checkbox', '' ),
			'sms_admin'       => array( 'موبایل مدیر', 'text', 'برای اطلاع از سفارش جدید. خالی = ارسال نشود.' ),
			'tpl_processing'  => array( 'پیامک «سفارش ثبت و پرداخت شد»', 'textarea', 'متغیرها: {name} {order} {total}', '{name} عزیز، سفارش {order} به مبلغ {total} در نیک‌زر ثبت شد و در حال آماده‌سازی است. ممنون از خریدتون 🌹' ),
			'tpl_shipped'     => array( 'پیامک «ارسال شد»', 'textarea', 'متغیرها: {name} {order} {tracking}', 'سفارش {order} ارسال شد. کد رهگیری پستی: {tracking}' ),
			'tpl_completed'   => array( 'پیامک «تحویل شد»', 'textarea', 'متغیرها: {name} {order} {points}', 'سفارش {order} تحویل شد. {points} امتیاز به باشگاه مشتریان شما اضافه شد.' ),
			'tpl_admin'       => array( 'پیامک سفارش جدید برای مدیر', 'textarea', '', 'سفارش جدید {order} به مبلغ {total}' ),
			'tpl_alert'       => array( 'پیامک «خبرم کن»', 'textarea', 'متغیرها: {product} {link} {reason}', '{product} {reason}! {link}' ),
		),
		'club'    => array(
			'_title'          => 'باشگاه مشتریان',
			'club_on'         => array( 'باشگاه مشتریان فعال باشد', 'checkbox', '', '1' ),
			'club_earn'       => array( 'امتیاز به ازای هر ۱۰۰٬۰۰۰ تومان خرید', 'number', '', '1' ),
			'club_value'      => array( 'ارزش هر امتیاز (تومان)', 'number', '', '1000' ),
			'club_min'        => array( 'حداقل امتیاز برای استفاده', 'number', '', '50' ),
			'club_max_pct'    => array( 'حداکثر درصد قابل پرداخت با امتیاز', 'number', '', '30' ),
			'club_signup'     => array( 'امتیاز هدیه ثبت‌نام', 'number', '', '20' ),
			'club_review'     => array( 'امتیاز ثبت نظر تأییدشده', 'number', '', '5' ),
		),
	);
}

add_action( 'admin_menu', function () {
	add_menu_page( 'نیک‌زر', 'نیک‌زر', 'manage_woocommerce', 'nikzar', 'nz_settings_page', 'dashicons-store', 56 );
	add_submenu_page( 'nikzar', 'تنظیمات نیک‌زر', 'تنظیمات', 'manage_woocommerce', 'nikzar', 'nz_settings_page' );
} );

add_action( 'admin_init', function () {
	register_setting( 'nz_settings', 'nz_settings', array( 'sanitize_callback' => 'nz_sanitize_settings' ) );
} );

function nz_sanitize_settings( $in ) {
	$old = get_option( 'nz_settings', array() );
	$out = is_array( $old ) ? $old : array();
	$tab = isset( $in['_tab'] ) ? sanitize_key( $in['_tab'] ) : 'general';
	$all = nz_settings_fields();
	if ( empty( $all[ $tab ] ) ) {
		return $out;
	}
	foreach ( $all[ $tab ] as $key => $f ) {
		if ( '_title' === $key ) {
			continue;
		}
		$v = isset( $in[ $key ] ) ? wp_unslash( $in[ $key ] ) : '';
		switch ( $f[1] ) {
			case 'checkbox':
				$out[ $key ] = $v ? '1' : '0';
				break;
			case 'number':
				$out[ $key ] = (string) max( 0, (float) nz_en_digits( $v ) );
				break;
			case 'textarea':
				$out[ $key ] = sanitize_textarea_field( $v );
				break;
			case 'code':
				// Only administrators may store raw script embeds.
				$out[ $key ] = current_user_can( 'unfiltered_html' ) ? $v : wp_kses_post( $v );
				break;
			case 'password':
				if ( '' !== $v ) {
					$out[ $key ] = sanitize_text_field( $v );
				}
				break;
			default:
				$out[ $key ] = sanitize_text_field( $v );
		}
	}
	return $out;
}

function nz_settings_page() {
	$fields = nz_settings_fields();
	$tab    = isset( $_GET['tab'] ) && isset( $fields[ $_GET['tab'] ] ) ? sanitize_key( $_GET['tab'] ) : 'general';
	$vals   = get_option( 'nz_settings', array() );
	echo '<div class="wrap"><h1>تنظیمات نیک‌زر</h1><nav class="nav-tab-wrapper">';
	foreach ( $fields as $k => $f ) {
		printf( '<a class="nav-tab %s" href="%s">%s</a>', $k === $tab ? 'nav-tab-active' : '', esc_url( admin_url( 'admin.php?page=nikzar&tab=' . $k ) ), esc_html( $f['_title'] ) );
	}
	echo '</nav><form method="post" action="options.php">';
	settings_fields( 'nz_settings' );
	echo '<input type="hidden" name="nz_settings[_tab]" value="' . esc_attr( $tab ) . '"><table class="form-table">';
	foreach ( $fields[ $tab ] as $key => $f ) {
		if ( '_title' === $key ) {
			continue;
		}
		$name = 'nz_settings[' . $key . ']';
		$val  = isset( $vals[ $key ] ) ? $vals[ $key ] : ( isset( $f[3] ) ? $f[3] : '' );
		echo '<tr><th><label for="nz_' . esc_attr( $key ) . '">' . esc_html( $f[0] ) . '</label></th><td>';
		switch ( $f[1] ) {
			case 'checkbox':
				printf( '<label><input type="checkbox" id="nz_%1$s" name="%2$s" value="1" %3$s> فعال</label>', esc_attr( $key ), esc_attr( $name ), checked( $val, '1', false ) );
				break;
			case 'textarea':
				printf( '<textarea id="nz_%1$s" name="%2$s" rows="3" class="large-text">%3$s</textarea>', esc_attr( $key ), esc_attr( $name ), esc_textarea( $val ) );
				break;
			case 'code':
				printf( '<textarea id="nz_%1$s" name="%2$s" rows="5" class="large-text code" dir="ltr">%3$s</textarea>', esc_attr( $key ), esc_attr( $name ), esc_textarea( $val ) );
				break;
			case 'select':
				printf( '<select id="nz_%1$s" name="%2$s">', esc_attr( $key ), esc_attr( $name ) );
				foreach ( $f[4] as $ov => $ol ) {
					printf( '<option value="%s" %s>%s</option>', esc_attr( $ov ), selected( $val, $ov, false ), esc_html( $ol ) );
				}
				echo '</select>';
				break;
			case 'password':
				printf( '<input type="password" id="nz_%1$s" name="%2$s" value="" class="regular-text" dir="ltr" autocomplete="new-password" placeholder="%3$s">', esc_attr( $key ), esc_attr( $name ), $val ? '•••••••• (ذخیره شده؛ برای تغییر وارد کنید)' : '' );
				break;
			default:
				printf( '<input type="%4$s" id="nz_%1$s" name="%2$s" value="%3$s" class="regular-text">', esc_attr( $key ), esc_attr( $name ), esc_attr( $val ), 'number' === $f[1] ? 'number' : 'text' );
		}
		if ( ! empty( $f[2] ) ) {
			echo '<p class="description">' . esc_html( $f[2] ) . '</p>';
		}
		echo '</td></tr>';
	}
	echo '</table>';
	submit_button( 'ذخیره تنظیمات' );
	echo '</form>';
	if ( 'sms' === $tab ) {
		nz_sms_admin_tools();
	}
	echo '</div>';
}
