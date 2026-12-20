<?php
defined( 'ABSPATH' ) || exit;

/* ---------- "ارسال شده" order status ---------- */
add_action( 'init', 'nz_register_order_status' );
function nz_register_order_status() {
	register_post_status( 'wc-shipped', array(
		'label'                     => 'ارسال شده',
		'public'                    => true,
		'show_in_admin_status_list' => true,
		'show_in_admin_all_list'    => true,
		'exclude_from_search'       => false,
		/* translators: %s: count */
		'label_count'               => _n_noop( 'ارسال شده <span class="count">(%s)</span>', 'ارسال شده <span class="count">(%s)</span>' ),
	) );
}

add_filter( 'wc_order_statuses', function ( $s ) {
	$out = array();
	foreach ( $s as $k => $v ) {
		$out[ $k ] = $v;
		if ( 'wc-processing' === $k ) {
			$out['wc-shipped'] = 'ارسال شده';
		}
	}
	return $out;
} );

// Shipped orders still count as paid for reports & downloads.
add_filter( 'woocommerce_order_is_paid_statuses', function ( $s ) {
	$s[] = 'shipped';
	return $s;
} );
add_filter( 'woocommerce_reports_order_statuses', function ( $s ) {
	if ( is_array( $s ) ) {
		$s[] = 'shipped';
	}
	return $s;
} );
add_filter( 'woocommerce_analytics_excluded_statuses', function ( $s ) {
	return array_diff( (array) $s, array( 'shipped' ) );
} );
add_filter( 'woocommerce_admin_order_actions', function ( $actions, $order ) {
	if ( $order->has_status( 'processing' ) ) {
		$actions['nz_ship'] = array(
			'url'    => wp_nonce_url( admin_url( 'admin-ajax.php?action=woocommerce_mark_order_status&status=shipped&order_id=' . $order->get_id() ), 'woocommerce-mark-order-status' ),
			'name'   => 'ارسال شد',
			'action' => 'nz-ship',
		);
	}
	return $actions;
}, 10, 2 );
add_filter( 'bulk_actions-woocommerce_page_wc-orders', 'nz_bulk_ship' );
add_filter( 'bulk_actions-edit-shop_order', 'nz_bulk_ship' );
function nz_bulk_ship( $a ) {
	$a['mark_shipped'] = 'تغییر وضعیت به ارسال شده';
	return $a;
}

/* ---------- Postal tracking code ---------- */
add_action( 'add_meta_boxes', function () {
	$screen = function_exists( 'wc_get_page_screen_id' ) ? wc_get_page_screen_id( 'shop-order' ) : 'shop_order';
	add_meta_box( 'nz_tracking', 'کد رهگیری مرسوله', 'nz_tracking_box', $screen, 'side', 'high' );
} );

function nz_tracking_box( $post_or_order ) {
	$order = ( $post_or_order instanceof WC_Order ) ? $post_or_order : wc_get_order( $post_or_order->ID );
	if ( ! $order ) {
		return;
	}
	wp_nonce_field( 'nz_tracking', 'nz_tracking_nonce' );
	printf( '<p><input type="text" name="nz_tracking" value="%s" style="width:100%%" dir="ltr" placeholder="کد رهگیری پست"></p><p><label><input type="checkbox" name="nz_tracking_ship" value="1" %s> با ذخیره، وضعیت «ارسال شده» شود و پیامک برود</label></p>',
		esc_attr( $order->get_meta( '_nz_tracking' ) ),
		checked( $order->has_status( 'processing' ), true, false )
	);
}

add_action( 'woocommerce_process_shop_order_meta', function ( $order_id ) {
	if ( empty( $_POST['nz_tracking_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['nz_tracking_nonce'] ), 'nz_tracking' ) ) {
		return;
	}
	$order = wc_get_order( $order_id );
	$code  = sanitize_text_field( wp_unslash( $_POST['nz_tracking'] ?? '' ) );
	if ( ! $order ) {
		return;
	}
	$order->update_meta_data( '_nz_tracking', nz_en_digits( $code ) );
	$order->save();
	if ( $code && ! empty( $_POST['nz_tracking_ship'] ) && ! $order->has_status( array( 'shipped', 'completed' ) ) ) {
		// Let WooCommerce save its own status field first, then move to shipped.
		add_action( 'woocommerce_after_order_object_save', function ( $o ) use ( $order_id ) {
			static $done = false;
			if ( $done || $o->get_id() !== $order_id ) {
				return;
			}
			$done = true;
			$o->update_status( 'shipped', 'کد رهگیری ثبت شد.' );
		} );
	}
}, 50 );

/** Show the tracking code to the customer (order view, tracking page, e-mails). */
add_action( 'woocommerce_order_details_before_order_table', 'nz_show_tracking' );
function nz_show_tracking( $order ) {
	$code = $order->get_meta( '_nz_tracking' );
	if ( ! $code ) {
		return;
	}
	printf( '<div class="nz-tracking-box"><span>کد رهگیری پستی:</span> <b dir="ltr">%1$s</b> <a href="https://tracking.post.ir/?id=%1$s" target="_blank" rel="noopener">پیگیری در سایت پست</a></div>', esc_html( $code ) );
}
add_action( 'woocommerce_email_order_meta', function ( $order, $sent_to_admin, $plain ) {
	$code = $order->get_meta( '_nz_tracking' );
	if ( $code && ! $sent_to_admin ) {
		echo $plain ? "\nکد رهگیری: " . esc_html( $code ) . "\n" : '<p>کد رهگیری پستی: <b>' . esc_html( $code ) . '</b></p>';
	}
}, 10, 3 );

/* ---------- SMS notifications ---------- */
add_action( 'woocommerce_order_status_changed', function ( $id, $from, $to, $order ) {
	$mobile = nz_normalize_mobile( $order->get_billing_phone() );
	$vars   = array(
		'name'     => trim( $order->get_billing_first_name() ) ? $order->get_billing_first_name() : 'مشتری',
		'order'    => nz_fa_digits( $order->get_order_number() ),
		'total'    => nz_price( $order->get_total() ),
		'tracking' => $order->get_meta( '_nz_tracking' ),
		// Fresh read: the club hook saved the earned points on another instance of this order.
		'points'   => nz_fa_digits( (int) wc_get_order( $id )->get_meta( '_nz_points_earned' ) ),
	);
	$map = array(
		'processing' => 'tpl_processing',
		'shipped'    => 'tpl_shipped',
		'completed'  => 'tpl_completed',
	);
	if ( $mobile && isset( $map[ $to ] ) && ! $order->get_meta( '_nz_sms_' . $to ) ) {
		if ( nz_sms_send( $mobile, nz_tpl( nz_opt( $map[ $to ] ), $vars ) ) ) {
			$order->update_meta_data( '_nz_sms_' . $to, 1 );
			$order->save_meta_data();
		}
	}
	$admin = nz_normalize_mobile( nz_opt( 'sms_admin', '' ) );
	if ( $admin && 'processing' === $to && ! in_array( $from, array( 'shipped', 'completed' ), true ) ) {
		nz_sms_send( $admin, nz_tpl( nz_opt( 'tpl_admin' ), $vars ) );
	}
}, 20, 4 );

/* ---------- Customer order-tracking lookup by order number + mobile ---------- */
add_shortcode( 'nz_track', function () {
	ob_start();
	$order = null;
	$error = '';
	if ( isset( $_POST['nz_track_nonce'] ) ) {
		if ( ! wp_verify_nonce( sanitize_key( $_POST['nz_track_nonce'] ), 'nz_track' ) ) {
			$error = 'نشست منقضی شده؛ صفحه را تازه کنید.';
		} elseif ( ! nz_rate_limit( 'track_' . nz_client_ip(), 20, HOUR_IN_SECONDS ) ) {
			$error = 'تعداد جستجو زیاد بود؛ کمی بعد تلاش کنید.';
		} else {
			$num    = absint( nz_en_digits( wp_unslash( $_POST['order'] ?? '' ) ) );
			$mobile = nz_normalize_mobile( wp_unslash( $_POST['mobile'] ?? '' ) );
			$o      = $num ? wc_get_order( $num ) : null;
			if ( $o && $mobile && nz_normalize_mobile( $o->get_billing_phone() ) === $mobile ) {
				$order = $o;
			} else {
				$error = 'سفارشی با این شماره و موبایل پیدا نشد.';
			}
		}
	}
	?>
	<form method="post" class="nz-track-form">
		<?php wp_nonce_field( 'nz_track', 'nz_track_nonce' ); ?>
		<label>شماره سفارش<input name="order" inputmode="numeric" required value="<?php echo isset( $_POST['order'] ) ? esc_attr( sanitize_text_field( wp_unslash( $_POST['order'] ) ) ) : ''; ?>"></label>
		<label>موبایل ثبت‌شده در سفارش<input name="mobile" inputmode="tel" dir="ltr" required placeholder="09xxxxxxxxx" value="<?php echo isset( $_POST['mobile'] ) ? esc_attr( sanitize_text_field( wp_unslash( $_POST['mobile'] ) ) ) : ''; ?>"></label>
		<button class="button nz-btn">پیگیری سفارش</button>
	</form>
	<?php
	if ( $error ) {
		echo '<p class="nz-notice nz-notice-error">' . esc_html( $error ) . '</p>';
	}
	if ( $order ) {
		nz_render_order_progress( $order );
		$items = array();
		foreach ( $order->get_items() as $it ) {
			$items[] = esc_html( $it->get_name() ) . ' × ' . esc_html( nz_fa_digits( $it->get_quantity() ) );
		}
		echo '<div class="nz-track-result"><p><b>سفارش ' . esc_html( nz_fa_digits( $order->get_order_number() ) ) . '</b> — ' . esc_html( wc_format_datetime( $order->get_date_created() ) ) . '</p><p>' . implode( '<br>', $items ) . '</p><p>مبلغ: ' . wp_kses_post( $order->get_formatted_order_total() ) . '</p>';
		nz_show_tracking( $order );
		echo '</div>';
	}
	return ob_get_clean();
} );

/** Step bar: ثبت → پرداخت → آماده‌سازی → ارسال → تحویل */
function nz_render_order_progress( $order ) {
	$st    = $order->get_status();
	$steps = array( 'ثبت سفارش', 'پرداخت', 'آماده‌سازی', 'ارسال', 'تحویل' );
	$map   = array( 'pending' => 0, 'on-hold' => 1, 'failed' => 0, 'processing' => 2, 'shipped' => 3, 'completed' => 4 );
	if ( in_array( $st, array( 'cancelled', 'refunded' ), true ) ) {
		echo '<p class="nz-notice nz-notice-error">این سفارش ' . esc_html( wc_get_order_status_name( $st ) ) . ' است.</p>';
		return;
	}
	$cur = isset( $map[ $st ] ) ? $map[ $st ] : 0;
	echo '<ol class="nz-progress">';
	foreach ( $steps as $i => $s ) {
		printf( '<li class="%s"><i>%s</i><span>%s</span></li>', $i < $cur ? 'done' : ( $i === $cur ? 'now' : '' ), esc_html( nz_fa_digits( $i + 1 ) ), esc_html( $s ) );
	}
	echo '</ol>';
}
add_action( 'woocommerce_view_order', function ( $order_id ) {
	$o = wc_get_order( $order_id );
	if ( $o ) {
		nz_render_order_progress( $o );
	}
}, 5 );

/** When free shipping applies, hide the paid methods so the customer is not offered a worse option. */
add_filter( 'woocommerce_package_rates', function ( $rates ) {
	$free = array_filter( $rates, function ( $r ) {
		return 'free_shipping' === $r->get_method_id();
	} );
	return $free ? $free : $rates;
}, 100 );
