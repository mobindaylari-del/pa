<?php
defined( 'ABSPATH' ) || exit;
get_header();
?>
<main id="main" class="nz-main"><div class="nz-wrap nz-page">
	<?php if ( have_posts() ) : ?>
		<?php if ( ! is_singular() ) : ?><h1 class="nz-page-title"><?php the_archive_title(); ?></h1><?php endif; ?>
		<?php while ( have_posts() ) : the_post(); ?>
			<article <?php post_class( 'nz-article' ); ?>>
				<?php if ( is_singular() ) : ?>
					<h1 class="nz-page-title"><?php the_title(); ?></h1>
					<div class="nz-content"><?php the_content(); ?></div>
				<?php else : ?>
					<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
					<?php the_excerpt(); ?>
				<?php endif; ?>
			</article>
		<?php endwhile; ?>
		<?php the_posts_pagination(); ?>
	<?php else : ?>
		<h1 class="nz-page-title">چیزی پیدا نشد</h1>
		<p><a class="nz-btn" href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>">رفتن به فروشگاه</a></p>
	<?php endif; ?>
</div></main>
<?php
get_footer();
