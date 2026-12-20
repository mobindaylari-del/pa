<?php
defined( 'ABSPATH' ) || exit;
get_header();

$nz_hero  = function_exists( 'nz_get_banners' ) ? nz_get_banners( 'hero' ) : array();
$nz_promo = function_exists( 'nz_get_banners' ) ? nz_get_banners( 'promo' ) : array();
$nz_shop  = wc_get_page_permalink( 'shop' );
?>
<main id="main" class="nz-main nz-home">

<?php if ( $nz_hero ) : ?>
	<section class="nz-slider" aria-roledescription="carousel" aria-label="بنرهای ویژه">
		<div class="nz-slides">
			<?php foreach ( $nz_hero as $i => $b ) : ?>
				<a class="nz-slide<?php echo 0 === $i ? ' on' : ''; ?>" href="<?php echo esc_url( $b['link'] ); ?>" aria-label="<?php echo esc_attr( $b['title'] ); ?>">
					<?php echo wp_get_attachment_image( $b['img'], 'nz-hero', false, array( 'loading' => 0 === $i ? 'eager' : 'lazy', 'fetchpriority' => 0 === $i ? 'high' : 'auto', 'alt' => $b['title'] ) ); ?>
					<span class="nz-slide-txt">
						<?php if ( $b['kicker'] ) : ?><small><?php echo esc_html( $b['kicker'] ); ?></small><?php endif; ?>
						<b><?php echo esc_html( $b['title'] ); ?></b>
						<?php if ( $b['sub'] ) : ?><em><?php echo esc_html( $b['sub'] ); ?></em><?php endif; ?>
						<span class="nz-btn"><?php echo esc_html( $b['btn'] ); ?></span>
					</span>
				</a>
			<?php endforeach; ?>
		</div>
		<?php if ( count( $nz_hero ) > 1 ) : ?>
			<div class="nz-dots"><?php foreach ( $nz_hero as $i => $b ) : ?><button aria-label="بنر <?php echo esc_attr( $i + 1 ); ?>" class="<?php echo 0 === $i ? 'on' : ''; ?>"></button><?php endforeach; ?></div>
		<?php endif; ?>
	</section>
<?php else : ?>
	<?php
	$nz_feat = wc_get_products( array( 'featured' => true, 'limit' => 3, 'status' => 'publish', 'orderby' => 'rand' ) );
	if ( count( $nz_feat ) < 3 ) {
		$nz_feat = wc_get_products( array( 'limit' => 3, 'status' => 'publish', 'orderby' => 'date' ) );
	}
	?>
	<section class="nz-hero">
		<div class="nz-wrap nz-hero-grid">
			<div class="nz-hero-txt">
				<span class="nz-kicker">کالکشن زمستان</span>
				<h1>درخشش نقره،<br><em>امضای استایل تو</em></h1>
				<p>انگشتر، گردنبند، سرویس و دستبند نقره ۹۲۵ با آبکاری رادیوم و طلا؛ دست‌چین‌شده برای کسایی که دنبال یه چیز خاص هستن.</p>
				<div class="nz-hero-cta">
					<a class="nz-btn nz-btn-gold" href="<?php echo esc_url( $nz_shop ); ?>">مشاهده محصولات</a>
					<a class="nz-btn nz-btn-ghost" href="#nz-lux">منتخب لوکس</a>
				</div>
				<?php $nz_count = wp_count_posts( 'product' ); ?>
				<dl class="nz-hero-stats">
					<div><dt>محصول</dt><dd><?php echo esc_html( nz_fa_digits( (int) $nz_count->publish ) ); ?>+</dd></div>
					<div><dt>عیار نقره</dt><dd>۹۲۵</dd></div>
					<div><dt>ارسال</dt><dd>سراسری</dd></div>
				</dl>
			</div>
			<div class="nz-hero-art" aria-hidden="true">
				<?php foreach ( $nz_feat as $i => $p ) : ?>
					<a class="nz-hero-card c<?php echo esc_attr( $i ); ?>" href="<?php echo esc_url( $p->get_permalink() ); ?>" tabindex="-1"><?php echo $p->get_image( 'woocommerce_single', array( 'loading' => 0 === $i ? 'eager' : 'lazy', 'fetchpriority' => 0 === $i ? 'high' : 'auto' ) ); // phpcs:ignore ?></a>
				<?php endforeach; ?>
			</div>
		</div>
	</section>
<?php endif; ?>

<section class="nz-sec nz-cats nz-reveal">
	<div class="nz-wrap">
		<div class="nz-sec-h"><div><h2>خرید بر اساس دسته‌بندی</h2><p>هرچی دنبالشی، اینجاست</p></div></div>
		<div class="nz-cat-grid">
			<?php
			$nz_cats = get_terms( array( 'taxonomy' => 'product_cat', 'hide_empty' => true, 'exclude' => array( get_option( 'default_product_cat' ) ), 'orderby' => 'meta_value_num', 'meta_key' => 'order', 'number' => 12 ) );
			foreach ( $nz_cats as $t ) :
				if ( 0 === $t->parent && get_term_children( $t->term_id, 'product_cat' ) ) {
					continue; // Parent with children: show the children instead.
				}
				?>
				<a class="nz-cat" href="<?php echo esc_url( get_term_link( $t ) ); ?>">
					<span class="nz-cat-img"><?php echo nzt_cat_image( $t ); // phpcs:ignore ?></span>
					<b><?php echo esc_html( $t->name ); ?></b>
					<small><?php echo esc_html( nz_fa_digits( $t->count ) ); ?> محصول</small>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<?php
nzt_products_section( 'منتخب لوکس', 'خاص‌ترین‌های نیک‌زر', array( 'featured' => true, 'limit' => 8, 'orderby' => 'menu_order', 'order' => 'ASC' ), add_query_arg( 'orderby', 'menu_order', $nz_shop ), 'nz-lux' );

$nz_sale = array_slice( wc_get_product_ids_on_sale(), 0, 40 );
if ( $nz_sale ) {
	nzt_products_section( 'تخفیف‌های ویژه', 'تا موجودی هست', array( 'include' => $nz_sale, 'limit' => 8 ), add_query_arg( 'sale', 1, $nz_shop ) );
}

if ( $nz_promo ) :
	?>
	<section class="nz-sec nz-promos nz-reveal"><div class="nz-wrap nz-promo-grid">
		<?php foreach ( array_slice( $nz_promo, 0, 3 ) as $b ) : ?>
			<a class="nz-promo" href="<?php echo esc_url( $b['link'] ); ?>">
				<?php echo wp_get_attachment_image( $b['img'], 'large', false, array( 'loading' => 'lazy', 'alt' => $b['title'] ) ); ?>
				<span><b><?php echo esc_html( $b['title'] ); ?></b><?php if ( $b['sub'] ) : ?><em><?php echo esc_html( $b['sub'] ); ?></em><?php endif; ?></span>
			</a>
		<?php endforeach; ?>
	</div></section>
	<?php
endif;

nzt_products_section( 'جدیدترین‌ها', 'تازه‌های فروشگاه', array( 'limit' => 8, 'orderby' => 'date', 'order' => 'DESC' ), add_query_arg( 'orderby', 'date', $nz_shop ) );

global $wpdb;
$nz_has_sales = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->wc_product_meta_lookup} WHERE total_sales > 0" ); // phpcs:ignore
if ( $nz_has_sales ) {
	nzt_products_section( 'پرفروش‌ترین‌ها', 'انتخاب مشتری‌های نیک‌زر', array( 'limit' => 8, 'orderby' => 'popularity' ), add_query_arg( 'orderby', 'popularity', $nz_shop ) );
}

foreach ( array( 'sets' => 'سرویس و نیم‌ست', 'women-rings' => 'انگشتر زنانه', 'men-rings' => 'انگشتر مردانه' ) as $nz_slug => $nz_title ) {
	$nz_t = get_term_by( 'slug', $nz_slug, 'product_cat' );
	if ( $nz_t && $nz_t->count ) {
		nzt_products_section( $nz_title, '', array( 'category' => array( $nz_slug ), 'limit' => 8, 'orderby' => 'menu_order', 'order' => 'ASC' ), get_term_link( $nz_t ) );
	}
}
?>

<section class="nz-sec nz-club-cta nz-reveal"><div class="nz-wrap">
	<div class="nz-club-inner">
		<div>
			<h2>باشگاه مشتریان نیک‌زر</h2>
			<p>با هر خرید امتیاز بگیر و در خرید بعدی به‌جای پول خرجش کن. با ثبت‌نام هم امتیاز هدیه داری.</p>
		</div>
		<a class="nz-btn nz-btn-gold" href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>"><?php echo is_user_logged_in() ? 'امتیازهای من' : 'عضویت با شماره موبایل'; ?></a>
	</div>
</div></section>

</main>
<?php
get_footer();
