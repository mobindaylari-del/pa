<?php
defined( 'ABSPATH' ) || exit;

/** Contact form; submissions are stored under نیک‌زر ← پیام‌ها and e-mailed to the admin. */
add_action( 'init', 'nz_register_message_cpt' );
function nz_register_message_cpt() {
	register_post_type( 'nz_message', array(
		'labels'          => array( 'name' => 'پیام‌های تماس', 'singular_name' => 'پیام', 'all_items' => 'پیام‌های تماس', 'edit_item' => 'مشاهده پیام' ),
		'public'          => false,
		'show_ui'         => true,
		'show_in_menu'    => 'nikzar',
		'supports'        => array( 'title', 'editor' ),
		'capability_type' => 'shop_order',
		'map_meta_cap'    => true,
		'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
	) );
}

add_filter( 'manage_nz_message_posts_columns', function ( $c ) {
	return array( 'cb' => $c['cb'], 'title' => 'موضوع', 'nz_from' => 'فرستنده', 'date' => 'تاریخ' );
} );
add_action( 'manage_nz_message_posts_custom_column', function ( $col, $id ) {
	if ( 'nz_from' === $col ) {
		echo esc_html( get_post_meta( $id, '_nz_name', true ) . ' — ' . get_post_meta( $id, '_nz_mobile', true ) );
	}
}, 10, 2 );
add_action( 'edit_form_after_title', function ( $post ) {
	if ( 'nz_message' === $post->post_type ) {
		printf( '<p><b>نام:</b> %s &nbsp; <b>موبایل:</b> <span dir="ltr">%s</span> &nbsp; <b>ایمیل:</b> %s</p>', esc_html( get_post_meta( $post->ID, '_nz_name', true ) ), esc_html( get_post_meta( $post->ID, '_nz_mobile', true ) ), esc_html( get_post_meta( $post->ID, '_nz_email', true ) ) );
	}
} );

add_action( 'template_redirect', function () {
	if ( empty( $_POST['nz_contact_nonce'] ) ) {
		return;
	}
	// wp_get_referer() is empty when the form posts to its own page, so use the raw referer (validated) or the page itself.
	$back = wp_validate_redirect( wp_get_raw_referer(), '' );
	if ( ! $back ) {
		$back = is_singular() ? get_permalink( get_queried_object_id() ) : home_url( '/' );
	}
	if ( ! wp_verify_nonce( sanitize_key( $_POST['nz_contact_nonce'] ), 'nz_contact' ) ) {
		wp_safe_redirect( add_query_arg( 'nz_sent', 'expired', $back ) );
		exit;
	}
	if ( ! empty( $_POST['nz_website'] ) ) { // honeypot
		wp_safe_redirect( add_query_arg( 'nz_sent', '1', $back ) );
		exit;
	}
	$name   = sanitize_text_field( wp_unslash( $_POST['nz_name'] ?? '' ) );
	$mobile = nz_normalize_mobile( wp_unslash( $_POST['nz_mobile'] ?? '' ) );
	$email  = sanitize_email( wp_unslash( $_POST['nz_email'] ?? '' ) );
	$subj   = sanitize_text_field( wp_unslash( $_POST['nz_subject'] ?? '' ) );
	$msg    = sanitize_textarea_field( wp_unslash( $_POST['nz_message'] ?? '' ) );
	if ( ! $name || ! $mobile || mb_strlen( $msg ) < 5 ) {
		wp_safe_redirect( add_query_arg( 'nz_sent', 'invalid', $back ) );
		exit;
	}
	if ( ! nz_rate_limit( 'contact_' . nz_client_ip(), 5, HOUR_IN_SECONDS ) ) {
		wp_safe_redirect( add_query_arg( 'nz_sent', 'limit', $back ) );
		exit;
	}
	$id = wp_insert_post( array(
		'post_type'    => 'nz_message',
		'post_status'  => 'private',
		'post_title'   => $subj ? $subj : 'پیام از ' . $name,
		'post_content' => $msg,
	) );
	if ( $id ) {
		update_post_meta( $id, '_nz_name', $name );
		update_post_meta( $id, '_nz_mobile', $mobile );
		update_post_meta( $id, '_nz_email', $email );
		$to = nz_opt( 'store_email', get_option( 'admin_email' ) );
		wp_mail( $to, 'پیام جدید از فرم تماس: ' . $subj, "نام: {$name}\nموبایل: {$mobile}\nایمیل: {$email}\n\n{$msg}", $email ? array( 'Reply-To: ' . $email ) : array() );
	}
	wp_safe_redirect( add_query_arg( 'nz_sent', '1', remove_query_arg( 'nz_sent', $back ) ) . '#nz-contact' );
	exit;
} );

add_shortcode( 'nz_contact', function () {
	$state = isset( $_GET['nz_sent'] ) ? sanitize_key( $_GET['nz_sent'] ) : '';
	$msgs  = array(
		'1'       => array( 'ok', 'پیام شما رسید؛ به‌زودی پاسخ می‌دهیم.' ),
		'invalid' => array( 'error', 'نام، موبایل معتبر و متن پیام را کامل کنید.' ),
		'limit'   => array( 'error', 'تعداد پیام‌ها زیاد بود؛ کمی بعد دوباره بفرستید.' ),
		'expired' => array( 'error', 'صفحه منقضی شده بود؛ دوباره بفرستید.' ),
	);
	ob_start();
	echo '<form id="nz-contact" class="nz-form" method="post">';
	if ( isset( $msgs[ $state ] ) ) {
		echo '<p class="nz-notice nz-notice-' . esc_attr( $msgs[ $state ][0] ) . '">' . esc_html( $msgs[ $state ][1] ) . '</p>';
	}
	wp_nonce_field( 'nz_contact', 'nz_contact_nonce' );
	?>
	<div class="nz-form-grid">
		<label>نام و نام خانوادگی *<input name="nz_name" required autocomplete="name"></label>
		<label>موبایل *<input name="nz_mobile" required inputmode="tel" dir="ltr" placeholder="09xxxxxxxxx" autocomplete="tel"></label>
		<label>ایمیل<input name="nz_email" type="email" dir="ltr" autocomplete="email"></label>
		<label>موضوع<select name="nz_subject"><option>سؤال درباره محصول</option><option>پیگیری سفارش</option><option>مرجوعی و تعویض</option><option>همکاری</option><option>سایر</option></select></label>
	</div>
	<label>متن پیام *<textarea name="nz_message" rows="5" required></textarea></label>
	<p class="nz-hp" aria-hidden="true"><input name="nz_website" tabindex="-1" autocomplete="off"></p>
	<button class="button nz-btn">ارسال پیام</button>
	</form>
	<?php
	return ob_get_clean();
} );
