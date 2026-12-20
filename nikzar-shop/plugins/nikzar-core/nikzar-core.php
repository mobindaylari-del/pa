<?php
/**
 * Plugin Name: نیک‌زر — هسته فروشگاه
 * Description: امکانات اختصاصی فروشگاه نیک‌زر: ورود با پیامک، اعلان‌های پیامکی سفارش، باشگاه مشتریان، علاقه‌مندی‌ها، مقایسه، خبرم کن، بنرها، فرم تماس، جستجوی زنده و خروجی اطلاعات.
 * Version: 1.0.0
 * Requires at least: 6.4
 * Requires PHP: 7.4
 * Requires Plugins: woocommerce
 * Text Domain: nikzar
 * Author: Nikzar
 */

defined( 'ABSPATH' ) || exit;

define( 'NZ_VERSION', '1.0.0' );
define( 'NZ_FILE', __FILE__ );
define( 'NZ_DIR', plugin_dir_path( __FILE__ ) );
define( 'NZ_URL', plugin_dir_url( __FILE__ ) );

// HPOS (custom order tables) compatibility.
add_action( 'before_woocommerce_init', function () {
	if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', __FILE__, true );
	}
} );

require_once NZ_DIR . 'inc/helpers.php';
require_once NZ_DIR . 'inc/settings.php';
require_once NZ_DIR . 'inc/sms.php';
require_once NZ_DIR . 'inc/otp.php';
require_once NZ_DIR . 'inc/orders.php';
require_once NZ_DIR . 'inc/loyalty.php';
require_once NZ_DIR . 'inc/lists.php';
require_once NZ_DIR . 'inc/alerts.php';
require_once NZ_DIR . 'inc/banners.php';
require_once NZ_DIR . 'inc/contact.php';
require_once NZ_DIR . 'inc/search.php';
require_once NZ_DIR . 'inc/export.php';
require_once NZ_DIR . 'inc/seo.php';
require_once NZ_DIR . 'inc/setup.php';

register_activation_hook( __FILE__, 'nz_activate' );
function nz_activate() {
	nz_alerts_install_table();
	nz_register_banner_cpt();
	nz_register_message_cpt();
	nz_register_order_status();
	flush_rewrite_rules();
}

register_deactivation_hook( __FILE__, function () {
	flush_rewrite_rules();
} );
