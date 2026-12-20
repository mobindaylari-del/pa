<?php
defined( 'ABSPATH' ) || exit;

/** CSV export of orders and customers (Excel-friendly UTF-8). Products: محصولات ← برون‌بری. */
add_action( 'admin_menu', function () {
	add_submenu_page( 'nikzar', 'خروجی اطلاعات', 'خروجی اطلاعات', 'manage_woocommerce', 'nz-export', 'nz_export_page' );
}, 20 );

function nz_export_page() {
	?>
	<div class="wrap"><h1>خروجی اطلاعات</h1>
	<p>فایل‌ها با فرمت CSV ساخته می‌شوند و در اکسل باز می‌شوند. برای خروجی محصولات از <a href="<?php echo esc_url( admin_url( 'edit.php?post_type=product&page=product_exporter' ) ); ?>">محصولات ← برون‌بری</a> استفاده کنید. نمودار و گزارش فروش در <a href="<?php echo esc_url( admin_url( 'admin.php?page=wc-admin&path=/analytics/overview' ) ); ?>">ووکامرس ← تجزیه و تحلیل</a> است.</p>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<?php wp_nonce_field( 'nz_export' ); ?>
		<input type="hidden" name="action" value="nz_export">
		<h2>سفارش‌ها</h2>
		<p><label>از تاریخ <input type="date" name="from"></label> <label>تا تاریخ <input type="date" name="to"></label></p>
		<p><button class="button button-primary" name="what" value="orders">دانلود سفارش‌ها</button></p>
		<h2>مشتریان</h2>
		<p><button class="button button-primary" name="what" value="customers">دانلود مشتریان</button></p>
	</form></div>
	<?php
}

add_action( 'admin_post_nz_export', function () {
	if ( ! current_user_can( 'manage_woocommerce' ) || ! check_admin_referer( 'nz_export' ) ) {
		wp_die( 'دسترسی ندارید.' );
	}
	$what = 'customers' === ( $_POST['what'] ?? '' ) ? 'customers' : 'orders';
	nocache_headers();
	header( 'Content-Type: text/csv; charset=utf-8' );
	header( 'Content-Disposition: attachment; filename=nikzar-' . $what . '-' . gmdate( 'Ymd-His' ) . '.csv' );
	$out = fopen( 'php://output', 'w' );
	fwrite( $out, "\xEF\xBB\xBF" );
	if ( 'orders' === $what ) {
		fputcsv( $out, array( 'شماره', 'تاریخ', 'وضعیت', 'نام', 'موبایل', 'استان', 'شهر', 'آدرس', 'کد پستی', 'محصولات', 'روش ارسال', 'هزینه ارسال', 'تخفیف', 'مبلغ کل', 'روش پرداخت', 'کد رهگیری' ) );
		$args = array( 'limit' => 200, 'paged' => 1, 'orderby' => 'date', 'order' => 'DESC', 'type' => 'shop_order' );
		$from = sanitize_text_field( wp_unslash( $_POST['from'] ?? '' ) );
		$to   = sanitize_text_field( wp_unslash( $_POST['to'] ?? '' ) );
		if ( $from || $to ) {
			$args['date_created'] = ( $from ? $from : '2000-01-01' ) . '...' . ( $to ? $to : '2100-01-01' );
		}
		do {
			$orders = wc_get_orders( $args );
			foreach ( $orders as $o ) {
				$items = array();
				foreach ( $o->get_items() as $it ) {
					$items[] = $it->get_name() . ' ×' . $it->get_quantity();
				}
				$states = WC()->countries->get_states( $o->get_billing_country() );
				fputcsv( $out, array(
					$o->get_order_number(),
					$o->get_date_created() ? $o->get_date_created()->date_i18n( 'Y-m-d H:i' ) : '',
					wc_get_order_status_name( $o->get_status() ),
					$o->get_formatted_billing_full_name(),
					$o->get_billing_phone(),
					isset( $states[ $o->get_billing_state() ] ) ? $states[ $o->get_billing_state() ] : $o->get_billing_state(),
					$o->get_billing_city(),
					trim( $o->get_billing_address_1() . ' ' . $o->get_billing_address_2() ),
					$o->get_billing_postcode(),
					implode( ' | ', $items ),
					$o->get_shipping_method(),
					$o->get_shipping_total(),
					$o->get_discount_total(),
					$o->get_total(),
					$o->get_payment_method_title(),
					$o->get_meta( '_nz_tracking' ),
				) );
			}
			$args['paged']++;
		} while ( count( $orders ) === 200 );
	} else {
		fputcsv( $out, array( 'شناسه', 'نام', 'موبایل', 'ایمیل', 'شهر', 'تاریخ عضویت', 'تعداد سفارش', 'مجموع خرید', 'امتیاز باشگاه', 'خبرنامه پیامکی' ) );
		$paged = 1;
		do {
			$users = get_users( array( 'role__in' => array( 'customer', 'subscriber' ), 'number' => 200, 'paged' => $paged ) );
			foreach ( $users as $u ) {
				$c     = new WC_Customer( $u->ID );
				$email = $u->user_email;
				fputcsv( $out, array(
					$u->ID,
					trim( $c->get_first_name() . ' ' . $c->get_last_name() ),
					$c->get_billing_phone(),
					preg_match( '/^09\d{9}@/', $email ) ? '' : $email,
					$c->get_billing_city(),
					$u->user_registered,
					$c->get_order_count(),
					$c->get_total_spent(),
					function_exists( 'nz_points' ) ? nz_points( $u->ID ) : '',
					get_user_meta( $u->ID, 'nz_sms_optin', true ) === '1' ? 'بله' : 'خیر',
				) );
			}
			$paged++;
		} while ( count( $users ) === 200 );
	}
	fclose( $out );
	exit;
} );
