<?php defined( 'ABSPATH' ) || exit; ?>
<section class="nz-trust">
	<div class="nz-wrap nz-trust-row">
		<div><?php echo nzt_icon( 'shield' ); // phpcs:ignore ?><b>نقره اصل ۹۲۵</b><span>ضمانت اصالت کالا</span></div>
		<div><?php echo nzt_icon( 'truck' ); // phpcs:ignore ?><b>ارسال سراسری</b><span>با کد رهگیری پستی</span></div>
		<div><?php echo nzt_icon( 'gift' ); // phpcs:ignore ?><b>بسته‌بندی کادویی</b><span>آماده هدیه دادن</span></div>
		<div><?php echo nzt_icon( 'return' ); // phpcs:ignore ?><b>۷ روز بازگشت</b><span>طبق قوانین فروشگاه</span></div>
	</div>
</section>
<footer class="nz-footer">
	<div class="nz-wrap nz-foot-grid">
		<div class="nz-foot-about">
			<?php echo nzt_logo(); // phpcs:ignore ?>
			<p><?php echo esc_html( get_bloginfo( 'description' ) ? get_bloginfo( 'description' ) : 'زیورآلات نقره ۹۲۵؛ انگشتر، گردنبند، سرویس و دستبند با ارسال به سراسر ایران.' ); ?></p>
			<?php echo nzt_social_links(); // phpcs:ignore ?>
		</div>
		<div>
			<h4>دسته‌بندی‌ها</h4>
			<ul>
			<?php
			foreach ( get_terms( array( 'taxonomy' => 'product_cat', 'parent' => 0, 'hide_empty' => true, 'exclude' => array( get_option( 'default_product_cat' ) ) ) ) as $t ) {
				echo '<li><a href="' . esc_url( get_term_link( $t ) ) . '">' . esc_html( $t->name ) . '</a></li>';
			}
			?>
			</ul>
		</div>
		<div>
			<h4>خدمات مشتریان</h4>
			<?php wp_nav_menu( array( 'theme_location' => 'footer', 'container' => false, 'depth' => 1, 'fallback_cb' => false ) ); ?>
		</div>
		<div class="nz-foot-contact">
			<h4>ارتباط با ما</h4>
			<?php if ( nzt_opt( 'store_phone' ) ) : ?>
				<a href="tel:<?php echo esc_attr( nz_en_digits( nzt_opt( 'store_phone' ) ) ); ?>"><?php echo nzt_icon( 'phone' ); // phpcs:ignore ?><span dir="ltr"><?php echo esc_html( nzt_opt( 'store_phone' ) ); ?></span></a>
			<?php endif; ?>
			<?php if ( nzt_opt( 'work_hours' ) ) : ?>
				<p><?php echo esc_html( nzt_opt( 'work_hours' ) ); ?></p>
			<?php endif; ?>
			<?php if ( nzt_opt( 'store_address' ) ) : ?>
				<p><?php echo esc_html( nzt_opt( 'store_address' ) ); ?></p>
			<?php endif; ?>
			<div class="nz-enamad"><?php echo nzt_opt( 'enamad_code' ); // phpcs:ignore -- admin-provided trust seal HTML. ?></div>
		</div>
	</div>
	<div class="nz-foot-bottom"><div class="nz-wrap">© <?php echo esc_html( nz_fa_digits( wp_date( 'Y' ) ) ); ?> <?php bloginfo( 'name' ); ?> — همه حقوق محفوظ است.</div></div>
</footer>

<nav class="nz-bottom-nav" aria-label="ناوبری موبایل">
	<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="<?php echo is_front_page() ? 'on' : ''; ?>"><?php echo nzt_icon( 'home' ); // phpcs:ignore ?><span>خانه</span></a>
	<a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="<?php echo is_shop() || is_product_taxonomy() ? 'on' : ''; ?>"><?php echo nzt_icon( 'grid' ); // phpcs:ignore ?><span>فروشگاه</span></a>
	<button type="button" data-nz-open="nz-drawer-cart"><?php echo nzt_icon( 'bag' ); // phpcs:ignore ?><span>سبد</span><span class="nz-cart-count" data-n="<?php echo esc_attr( WC()->cart ? WC()->cart->get_cart_contents_count() : 0 ); ?>"><?php echo nzt_count( WC()->cart ? WC()->cart->get_cart_contents_count() : 0 ); // phpcs:ignore ?></span></button>
	<a href="<?php echo esc_url( function_exists( 'nz_page_url' ) ? nz_page_url( 'wishlist' ) : '#' ); ?>"><?php echo nzt_icon( 'heart' ); // phpcs:ignore ?><span>علاقه‌مندی</span></a>
	<a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>" class="<?php echo is_account_page() ? 'on' : ''; ?>"><?php echo nzt_icon( 'user' ); // phpcs:ignore ?><span>حساب</span></a>
</nav>
<?php wp_footer(); ?>
<?php echo nzt_opt( 'chat_code' ); // phpcs:ignore -- admin-provided chat widget embed. ?>
</body>
</html>
