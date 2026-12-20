<?php
defined( 'ABSPATH' ) || exit;

/**
 * Customer club: points are earned when an order is completed and can be spent
 * at checkout as a discount. Balance: user meta nz_points; history: nz_points_log.
 */
function nz_club_on() {
	return '1' === nz_opt( 'club_on' );
}

function nz_points( $uid ) {
	return max( 0, (int) get_user_meta( $uid, 'nz_points', true ) );
}

function nz_points_add( $uid, $delta, $note ) {
	if ( ! $uid || 0 === (int) $delta ) {
		return;
	}
	$bal = nz_points( $uid ) + (int) $delta;
	update_user_meta( $uid, 'nz_points', max( 0, $bal ) );
	$log = get_user_meta( $uid, 'nz_points_log', true );
	$log = is_array( $log ) ? $log : array();
	array_unshift( $log, array( 't' => current_time( 'mysql' ), 'd' => (int) $delta, 'n' => $note ) );
	update_user_meta( $uid, 'nz_points_log', array_slice( $log, 0, 100 ) );
}

function nz_points_for_amount( $amount ) {
	return (int) floor( (float) $amount / 100000 * (float) nz_opt( 'club_earn' ) );
}

/** Max points spendable on the current cart. */
function nz_points_spendable( $uid ) {
	$cart = WC()->cart;
	if ( ! $cart ) {
		return 0;
	}
	$value = max( 1, (float) nz_opt( 'club_value' ) );
	$base  = (float) $cart->get_subtotal() - (float) $cart->get_discount_total();
	$cap   = floor( $base * (float) nz_opt( 'club_max_pct' ) / 100 / $value );
	return (int) max( 0, min( nz_points( $uid ), $cap ) );
}

/* Earn on completion, once per order. */
add_action( 'woocommerce_order_status_completed', function ( $order_id ) {
	$order = wc_get_order( $order_id );
	if ( ! nz_club_on() || ! $order || ! $order->get_customer_id() || $order->get_meta( '_nz_points_earned' ) ) {
		return;
	}
	$pts = nz_points_for_amount( $order->get_total() );
	if ( $pts > 0 ) {
		nz_points_add( $order->get_customer_id(), $pts, 'خرید سفارش ' . $order->get_order_number() );
		$order->update_meta_data( '_nz_points_earned', $pts );
		$order->add_order_note( sprintf( '%d امتیاز باشگاه به مشتری داده شد.', $pts ) );
		$order->save();
	}
}, 5 );

/* Take back earned points & refund spent points when an order is cancelled/refunded/failed. */
foreach ( array( 'cancelled', 'refunded', 'failed' ) as $nz_st ) {
	add_action( 'woocommerce_order_status_' . $nz_st, function ( $order_id ) {
		$order = wc_get_order( $order_id );
		if ( ! $order || ! $order->get_customer_id() ) {
			return;
		}
		$uid = $order->get_customer_id();
		if ( ( $e = (int) $order->get_meta( '_nz_points_earned' ) ) && ! $order->get_meta( '_nz_points_revoked' ) ) {
			nz_points_add( $uid, -$e, 'لغو سفارش ' . $order->get_order_number() );
			$order->update_meta_data( '_nz_points_revoked', 1 );
		}
		if ( ( $s = (int) $order->get_meta( '_nz_points_spent' ) ) && ! $order->get_meta( '_nz_points_returned' ) ) {
			nz_points_add( $uid, $s, 'بازگشت امتیاز سفارش ' . $order->get_order_number() );
			$order->update_meta_data( '_nz_points_returned', 1 );
		}
		$order->save();
	} );
}

/* Signup gift. */
add_action( 'woocommerce_created_customer', function ( $uid ) {
	$g = (int) nz_opt( 'club_signup' );
	if ( nz_club_on() && $g > 0 && ! get_user_meta( $uid, 'nz_signup_gift', true ) ) {
		update_user_meta( $uid, 'nz_signup_gift', 1 );
		nz_points_add( $uid, $g, 'هدیه عضویت' );
	}
} );

/* Approved review reward (once per product). */
add_action( 'comment_unapproved_to_approved', 'nz_review_reward' );
add_action( 'comment_post', function ( $id, $approved ) {
	if ( 1 === $approved ) {
		nz_review_reward( get_comment( $id ) );
	}
}, 10, 2 );
function nz_review_reward( $c ) {
	$r = (int) nz_opt( 'club_review' );
	if ( ! nz_club_on() || $r <= 0 || ! $c || ! $c->user_id || 'product' !== get_post_type( $c->comment_post_ID ) ) {
		return;
	}
	$key = 'nz_rev_' . $c->comment_post_ID;
	if ( get_user_meta( $c->user_id, $key, true ) ) {
		return;
	}
	update_user_meta( $c->user_id, $key, 1 );
	nz_points_add( $c->user_id, $r, 'ثبت نظر برای ' . get_the_title( $c->comment_post_ID ) );
}

/* ---- Redeem at cart/checkout ---- */
add_action( 'wp_ajax_nz_points_toggle', function () {
	check_ajax_referer( 'nz_points', 'nonce' );
	WC()->session->set( 'nz_use_points', ! empty( $_POST['use'] ) ? 1 : 0 );
	wp_send_json_success();
} );

add_action( 'woocommerce_cart_calculate_fees', function ( $cart ) {
	if ( ! nz_club_on() || ! is_user_logged_in() || ! WC()->session || ! WC()->session->get( 'nz_use_points' ) ) {
		return;
	}
	$uid = get_current_user_id();
	$pts = nz_points_spendable( $uid );
	if ( $pts < (int) nz_opt( 'club_min' ) ) {
		return;
	}
	$cart->add_fee( 'تخفیف امتیاز باشگاه', - $pts * (float) nz_opt( 'club_value' ), false );
	WC()->session->set( 'nz_points_pending', $pts );
} );

/** Box shown above the order review on checkout and under cart totals. */
function nz_points_box() {
	if ( ! nz_club_on() ) {
		return;
	}
	if ( ! is_user_logged_in() ) {
		echo '<div class="nz-club-box">با <a href="' . esc_url( wc_get_page_permalink( 'myaccount' ) ) . '">ورود به حساب</a>، از این خرید ' . esc_html( nz_fa_digits( nz_points_for_amount( WC()->cart->get_total( 'edit' ) ) ) ) . ' امتیاز باشگاه می‌گیرید.</div>';
		return;
	}
	$uid   = get_current_user_id();
	$bal   = nz_points( $uid );
	$use   = WC()->session && WC()->session->get( 'nz_use_points' );
	$spend = nz_points_spendable( $uid );
	$earn  = nz_points_for_amount( WC()->cart->get_total( 'edit' ) );
	echo '<div class="nz-club-box"><p>امتیاز شما: <b>' . esc_html( nz_fa_digits( $bal ) ) . '</b> — از این خرید <b>' . esc_html( nz_fa_digits( $earn ) ) . '</b> امتیاز می‌گیرید.</p>';
	if ( $spend >= (int) nz_opt( 'club_min' ) ) {
		printf(
			'<label class="nz-switch"><input type="checkbox" id="nz-use-points" data-nonce="%s" %s> استفاده از %s امتیاز (%s تخفیف)</label>',
			esc_attr( wp_create_nonce( 'nz_points' ) ),
			checked( $use, true, false ),
			esc_html( nz_fa_digits( $spend ) ),
			esc_html( nz_price( $spend * (float) nz_opt( 'club_value' ) ) )
		);
	} elseif ( $bal > 0 ) {
		echo '<p class="nz-muted">برای استفاده، حداقل ' . esc_html( nz_fa_digits( nz_opt( 'club_min' ) ) ) . ' امتیاز لازم است.</p>';
	}
	echo '</div>';
}
add_action( 'woocommerce_review_order_before_payment', 'nz_points_box' );
add_action( 'woocommerce_after_cart_totals', 'nz_points_box' );

/* Deduct when the order is created. */
add_action( 'woocommerce_checkout_order_created', function ( $order ) {
	if ( ! WC()->session || ! WC()->session->get( 'nz_use_points' ) || ! $order->get_customer_id() ) {
		return;
	}
	$used = 0;
	foreach ( $order->get_fees() as $fee ) {
		if ( 'تخفیف امتیاز باشگاه' === $fee->get_name() ) {
			$used = (int) round( abs( (float) $fee->get_total() ) / max( 1, (float) nz_opt( 'club_value' ) ) );
		}
	}
	if ( $used > 0 && $used <= nz_points( $order->get_customer_id() ) ) {
		nz_points_add( $order->get_customer_id(), -$used, 'استفاده در سفارش ' . $order->get_order_number() );
		$order->update_meta_data( '_nz_points_spent', $used );
		$order->save();
	}
	WC()->session->set( 'nz_use_points', 0 );
} );

/* ---- My Account tab ---- */
add_action( 'init', function () {
	add_rewrite_endpoint( 'club', EP_ROOT | EP_PAGES );
} );
add_filter( 'woocommerce_get_query_vars', function ( $v ) {
	$v['club'] = 'club';
	return $v;
} );
add_filter( 'woocommerce_account_menu_items', function ( $items ) {
	$out = array();
	foreach ( $items as $k => $v ) {
		$out[ $k ] = $v;
		if ( 'orders' === $k ) {
			if ( nz_club_on() ) {
				$out['club'] = 'باشگاه مشتریان';
			}
			$out['wishlist'] = 'علاقه‌مندی‌ها';
		}
	}
	return $out;
} );
add_filter( 'woocommerce_get_endpoint_url', function ( $url, $endpoint ) {
	return 'wishlist' === $endpoint ? nz_page_url( 'wishlist' ) : $url;
}, 10, 2 );
add_action( 'woocommerce_account_club_endpoint', function () {
	$uid = get_current_user_id();
	$log = get_user_meta( $uid, 'nz_points_log', true );
	echo '<div class="nz-club-card"><span>امتیاز شما</span><b>' . esc_html( nz_fa_digits( nz_points( $uid ) ) ) . '</b><small>هر امتیاز = ' . esc_html( nz_price( nz_opt( 'club_value' ) ) ) . '</small></div>';
	echo '<p>به ازای هر ۱۰۰٬۰۰۰ تومان خرید ' . esc_html( nz_fa_digits( nz_opt( 'club_earn' ) ) ) . ' امتیاز می‌گیرید و در خریدهای بعدی تا ' . esc_html( nz_fa_digits( nz_opt( 'club_max_pct' ) ) ) . '٪ مبلغ را با امتیاز پرداخت می‌کنید. برای هر نظر تأییدشده هم ' . esc_html( nz_fa_digits( nz_opt( 'club_review' ) ) ) . ' امتیاز هدیه دارید.</p>';
	if ( is_array( $log ) && $log ) {
		echo '<table class="shop_table nz-club-log"><thead><tr><th>تاریخ</th><th>شرح</th><th>امتیاز</th></tr></thead><tbody>';
		foreach ( $log as $l ) {
			printf( '<tr><td>%s</td><td>%s</td><td class="%s">%s</td></tr>', esc_html( wc_format_datetime( wc_string_to_datetime( $l['t'] ) ) ), esc_html( $l['n'] ), $l['d'] > 0 ? 'plus' : 'minus', esc_html( nz_fa_digits( ( $l['d'] > 0 ? '+' : '' ) . $l['d'] ) ) );
		}
		echo '</tbody></table>';
	}
} );

/* ---- Admin: view/adjust a customer's points on the user profile ---- */
add_action( 'show_user_profile', 'nz_points_profile' );
add_action( 'edit_user_profile', 'nz_points_profile' );
function nz_points_profile( $user ) {
	if ( ! current_user_can( 'manage_woocommerce' ) ) {
		return;
	}
	echo '<h2>باشگاه مشتریان نیک‌زر</h2><table class="form-table"><tr><th>امتیاز فعلی</th><td><b>' . esc_html( nz_points( $user->ID ) ) . '</b></td></tr><tr><th><label for="nz_points_adj">افزایش/کاهش امتیاز</label></th><td><input type="number" name="nz_points_adj" id="nz_points_adj" value="0"> <input name="nz_points_note" placeholder="دلیل"></td></tr>';
	echo '<tr><th>پیامک تخفیف</th><td><label><input type="checkbox" name="nz_sms_optin" value="1" ' . checked( get_user_meta( $user->ID, 'nz_sms_optin', true ), '1', false ) . '> عضو خبرنامه پیامکی</label></td></tr></table>';
}
add_action( 'personal_options_update', 'nz_points_profile_save' );
add_action( 'edit_user_profile_update', 'nz_points_profile_save' );
function nz_points_profile_save( $uid ) {
	if ( ! current_user_can( 'manage_woocommerce' ) || ! check_admin_referer( 'update-user_' . $uid ) ) {
		return;
	}
	$adj = (int) ( $_POST['nz_points_adj'] ?? 0 );
	if ( $adj ) {
		nz_points_add( $uid, $adj, sanitize_text_field( wp_unslash( $_POST['nz_points_note'] ?? '' ) ) ?: 'تغییر توسط مدیر' );
	}
	update_user_meta( $uid, 'nz_sms_optin', empty( $_POST['nz_sms_optin'] ) ? '0' : '1' );
}
