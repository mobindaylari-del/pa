<?php
defined( 'ABSPATH' ) || exit;

/** Promotional banners managed from the dashboard (نیک‌زر ← بنرها). */
add_action( 'init', 'nz_register_banner_cpt' );
function nz_register_banner_cpt() {
	register_post_type( 'nz_banner', array(
		'labels'          => array(
			'name'          => 'بنرها',
			'singular_name' => 'بنر',
			'add_new'       => 'افزودن بنر',
			'add_new_item'  => 'افزودن بنر جدید',
			'edit_item'     => 'ویرایش بنر',
			'all_items'     => 'بنرها',
		),
		'public'          => false,
		'show_ui'         => true,
		'show_in_menu'    => 'nikzar',
		'supports'        => array( 'title', 'thumbnail', 'page-attributes' ),
		'capability_type' => 'product',
		'map_meta_cap'    => true,
	) );
}

function nz_banner_locations() {
	return array(
		'hero'  => 'اسلایدر اصلی صفحه اول (۱۹۲۰×۸۰۰)',
		'promo' => 'بنرهای میانی صفحه اول (۹۰۰×۵۰۰)',
		'shop'  => 'بالای صفحه فروشگاه (۱۶۰۰×۳۰۰)',
	);
}

add_action( 'add_meta_boxes_nz_banner', function () {
	add_meta_box( 'nz_banner_meta', 'تنظیمات بنر', function ( $post ) {
		wp_nonce_field( 'nz_banner', 'nz_banner_nonce' );
		$m = function ( $k ) use ( $post ) {
			return esc_attr( get_post_meta( $post->ID, $k, true ) );
		};
		echo '<p><label>محل نمایش<br><select name="nz_loc">';
		foreach ( nz_banner_locations() as $k => $v ) {
			printf( '<option value="%s" %s>%s</option>', esc_attr( $k ), selected( get_post_meta( $post->ID, '_nz_loc', true ), $k, false ), esc_html( $v ) );
		}
		echo '</select></label></p>';
		echo '<p><label>عنوان کوچک بالای تیتر (اختیاری)<br><input class="widefat" name="nz_kicker" value="' . $m( '_nz_kicker' ) . '"></label></p>'; // phpcs:ignore
		echo '<p><label>متن زیر تیتر (اختیاری)<br><input class="widefat" name="nz_sub" value="' . $m( '_nz_sub' ) . '"></label></p>'; // phpcs:ignore
		echo '<p><label>متن دکمه<br><input class="widefat" name="nz_btn" value="' . $m( '_nz_btn' ) . '" placeholder="مشاهده"></label></p>'; // phpcs:ignore
		echo '<p><label>لینک<br><input class="widefat" dir="ltr" name="nz_link" value="' . $m( '_nz_link' ) . '"></label></p>'; // phpcs:ignore
		echo '<p><label>شروع نمایش<br><input type="date" name="nz_from" value="' . $m( '_nz_from' ) . '"></label> <label>پایان نمایش<br><input type="date" name="nz_to" value="' . $m( '_nz_to' ) . '"></label></p>'; // phpcs:ignore
		echo '<p class="description">تصویر بنر را از «تصویر شاخص» انتخاب کنید. ترتیب با فیلد «ترتیب» تعیین می‌شود. برای پنهان کردن، بنر را پیش‌نویس کنید.</p>';
	}, 'nz_banner', 'normal', 'high' );
} );

add_action( 'save_post_nz_banner', function ( $id ) {
	if ( ! isset( $_POST['nz_banner_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['nz_banner_nonce'] ), 'nz_banner' ) || ! current_user_can( 'edit_post', $id ) ) {
		return;
	}
	update_post_meta( $id, '_nz_loc', array_key_exists( $_POST['nz_loc'] ?? '', nz_banner_locations() ) ? sanitize_key( $_POST['nz_loc'] ) : 'hero' );
	foreach ( array( 'kicker', 'sub', 'btn', 'from', 'to' ) as $k ) {
		update_post_meta( $id, '_nz_' . $k, sanitize_text_field( wp_unslash( $_POST[ 'nz_' . $k ] ?? '' ) ) );
	}
	update_post_meta( $id, '_nz_link', esc_url_raw( wp_unslash( $_POST['nz_link'] ?? '' ) ) );
} );

/** Active banners for a location. */
function nz_get_banners( $loc ) {
	$today = current_time( 'Y-m-d' );
	$out   = array();
	$q     = get_posts( array(
		'post_type'      => 'nz_banner',
		'post_status'    => 'publish',
		'posts_per_page' => 12,
		'orderby'        => array( 'menu_order' => 'ASC', 'date' => 'DESC' ),
		'meta_key'       => '_nz_loc',
		'meta_value'     => $loc,
	) );
	foreach ( $q as $b ) {
		$from = get_post_meta( $b->ID, '_nz_from', true );
		$to   = get_post_meta( $b->ID, '_nz_to', true );
		if ( ( $from && $today < $from ) || ( $to && $today > $to ) || ! has_post_thumbnail( $b ) ) {
			continue;
		}
		$out[] = array(
			'id'     => $b->ID,
			'title'  => get_the_title( $b ),
			'kicker' => get_post_meta( $b->ID, '_nz_kicker', true ),
			'sub'    => get_post_meta( $b->ID, '_nz_sub', true ),
			'btn'    => get_post_meta( $b->ID, '_nz_btn', true ) ?: 'مشاهده',
			'link'   => get_post_meta( $b->ID, '_nz_link', true ) ?: wc_get_page_permalink( 'shop' ),
			'img'    => get_post_thumbnail_id( $b ),
		);
	}
	return $out;
}
