<?php
defined( 'ABSPATH' ) || exit;
get_header();
$nz_wide = function_exists( 'is_cart' ) && ( is_cart() || is_checkout() || is_account_page() );
?>
<main id="main" class="nz-main"><div class="nz-wrap nz-page <?php echo $nz_wide ? 'nz-page-wide' : ''; ?>">
	<?php while ( have_posts() ) : the_post(); ?>
		<?php if ( ! ( function_exists( 'is_checkout' ) && is_checkout() && is_wc_endpoint_url( 'order-received' ) ) ) : ?>
			<header class="nz-page-head"><h1 class="nz-page-title"><?php the_title(); ?></h1></header>
		<?php endif; ?>
		<div class="nz-content"><?php the_content(); ?></div>
	<?php endwhile; ?>
</div></main>
<?php
get_footer();
