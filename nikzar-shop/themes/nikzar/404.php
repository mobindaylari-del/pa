<?php
defined( 'ABSPATH' ) || exit;
get_header();
?>
<main id="main" class="nz-main"><div class="nz-wrap nz-page nz-404">
	<h1 class="nz-page-title">صفحه پیدا نشد</h1>
	<p>شاید آدرس اشتباه است یا محصول حذف شده. از جستجو یا دسته‌بندی‌ها کمک بگیرید.</p>
	<p><a class="nz-btn" href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>">رفتن به فروشگاه</a></p>
</div></main>
<?php
get_footer();
