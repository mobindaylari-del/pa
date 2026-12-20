<?php defined( 'ABSPATH' ) || exit; ?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="nz-skip" href="#main">رفتن به محتوا</a>
<?php if ( '1' === nzt_opt( 'announce_on' ) && nzt_opt( 'announce_text' ) ) : ?>
	<div class="nz-announce"><div class="nz-wrap">
		<?php if ( nzt_opt( 'announce_link' ) ) : ?>
			<a href="<?php echo esc_url( nzt_opt( 'announce_link' ) ); ?>"><?php echo esc_html( nzt_opt( 'announce_text' ) ); ?></a>
		<?php else : ?>
			<span><?php echo esc_html( nzt_opt( 'announce_text' ) ); ?></span>
		<?php endif; ?>
	</div></div>
<?php endif; ?>
<header class="nz-header" id="nz-header">
	<div class="nz-wrap nz-header-row">
		<button class="nz-icon-btn nz-burger" aria-label="منو" aria-controls="nz-drawer-menu" data-nz-open="nz-drawer-menu"><?php echo nzt_icon( 'menu' ); // phpcs:ignore ?></button>
		<?php echo nzt_logo(); // phpcs:ignore ?>
		<form class="nz-search" role="search" action="<?php echo esc_url( home_url( '/' ) ); ?>" autocomplete="off">
			<label class="screen-reader-text" for="nz-s">جستجو</label>
			<input id="nz-s" type="search" name="s" placeholder="جستجوی انگشتر، گردنبند، کد محصول…" value="<?php echo esc_attr( get_search_query() ); ?>" aria-autocomplete="list" aria-controls="nz-search-pop">
			<input type="hidden" name="post_type" value="product">
			<button aria-label="جستجو"><?php echo nzt_icon( 'search' ); // phpcs:ignore ?></button>
			<div class="nz-search-pop" id="nz-search-pop" role="listbox" hidden></div>
		</form>
		<nav class="nz-tools" aria-label="ابزارها">
			<button class="nz-icon-btn nz-search-toggle" aria-label="جستجو" data-nz-search><?php echo nzt_icon( 'search' ); // phpcs:ignore ?></button>
			<a class="nz-icon-btn" href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>" aria-label="حساب کاربری"><?php echo nzt_icon( 'user' ); // phpcs:ignore ?><span class="nz-tool-label"><?php echo is_user_logged_in() ? 'حساب من' : 'ورود'; ?></span></a>
			<a class="nz-icon-btn nz-hide-sm" href="<?php echo esc_url( function_exists( 'nz_page_url' ) ? nz_page_url( 'wishlist' ) : '#' ); ?>" aria-label="علاقه‌مندی‌ها"><?php echo nzt_icon( 'heart' ); // phpcs:ignore ?><span class="nz-dot" data-nz-count="wishlist"></span></a>
			<a class="nz-icon-btn nz-hide-sm" href="<?php echo esc_url( function_exists( 'nz_page_url' ) ? nz_page_url( 'compare' ) : '#' ); ?>" aria-label="مقایسه"><?php echo nzt_icon( 'compare' ); // phpcs:ignore ?><span class="nz-dot" data-nz-count="compare"></span></a>
			<button class="nz-icon-btn nz-cart-btn" aria-label="سبد خرید" data-nz-open="nz-drawer-cart"><?php echo nzt_icon( 'bag' ); // phpcs:ignore ?><span class="nz-cart-count" data-n="<?php echo esc_attr( WC()->cart ? WC()->cart->get_cart_contents_count() : 0 ); ?>"><?php echo nzt_count( WC()->cart ? WC()->cart->get_cart_contents_count() : 0 ); // phpcs:ignore ?></span></button>
		</nav>
	</div>
	<nav class="nz-nav" aria-label="منوی اصلی"><div class="nz-wrap">
		<?php
		wp_nav_menu( array(
			'theme_location' => 'primary',
			'container'      => false,
			'menu_class'     => 'nz-menu',
			'depth'          => 2,
			'fallback_cb'    => false,
		) );
		?>
	</div></nav>
</header>

<aside class="nz-drawer nz-drawer-right" id="nz-drawer-menu" aria-label="منو" hidden>
	<div class="nz-drawer-h"><?php echo nzt_logo(); // phpcs:ignore ?><button class="nz-icon-btn" data-nz-close aria-label="بستن"><?php echo nzt_icon( 'close' ); // phpcs:ignore ?></button></div>
	<?php
	wp_nav_menu( array(
		'theme_location' => 'primary',
		'container'      => false,
		'menu_class'     => 'nz-mmenu',
		'depth'          => 2,
		'fallback_cb'    => false,
	) );
	wp_nav_menu( array(
		'theme_location' => 'footer',
		'container'      => false,
		'menu_class'     => 'nz-mmenu nz-mmenu-sub',
		'depth'          => 1,
		'fallback_cb'    => false,
	) );
	echo nzt_social_links(); // phpcs:ignore
	?>
</aside>
<aside class="nz-drawer nz-drawer-left" id="nz-drawer-cart" aria-label="سبد خرید" hidden>
	<div class="nz-drawer-h"><b>سبد خرید</b><button class="nz-icon-btn" data-nz-close aria-label="بستن"><?php echo nzt_icon( 'close' ); // phpcs:ignore ?></button></div>
	<div class="nz-mini-cart"><?php woocommerce_mini_cart(); ?></div>
</aside>
<div class="nz-scrim" data-nz-close hidden></div>
<div class="nz-toast" role="status" aria-live="polite"></div>
