<?php
/**
 * Product card.
 *
 * @package nikzar
 * @version 9.4.0
 */
defined( 'ABSPATH' ) || exit;
global $product;
if ( ! is_a( $product, WC_Product::class ) || ! $product->is_visible() ) {
	return;
}
$nz_id    = $product->get_id();
$nz_pct   = nzt_discount_pct( $product );
$nz_gal   = $product->get_gallery_image_ids();
$nz_link  = $product->get_permalink();
$nz_var   = $product->is_type( 'variable' );
?>
<li <?php wc_product_class( 'nz-card', $product ); ?>>
	<div class="nz-card-media">
		<a href="<?php echo esc_url( $nz_link ); ?>" class="nz-card-img" tabindex="-1" aria-hidden="true">
			<?php echo $product->get_image( 'woocommerce_thumbnail', array( 'loading' => 'lazy', 'class' => 'nz-img-a' ) ); // phpcs:ignore ?>
			<?php if ( $nz_gal ) : ?>
				<?php echo wp_get_attachment_image( $nz_gal[0], 'woocommerce_thumbnail', false, array( 'loading' => 'lazy', 'class' => 'nz-img-b', 'alt' => '' ) ); ?>
			<?php endif; ?>
		</a>
		<div class="nz-badges">
			<?php if ( ! $product->is_in_stock() ) : ?>
				<span class="nz-badge nz-badge-out">ناموجود</span>
			<?php elseif ( $nz_pct ) : ?>
				<span class="nz-badge nz-badge-sale">٪<?php echo esc_html( nz_fa_digits( $nz_pct ) ); ?>−</span>
			<?php endif; ?>
			<?php if ( $product->is_featured() ) : ?>
				<span class="nz-badge nz-badge-lux">لوکس</span>
			<?php endif; ?>
		</div>
		<div class="nz-card-acts">
			<button type="button" class="nz-card-act" data-nz-list="wishlist" data-id="<?php echo esc_attr( $nz_id ); ?>" aria-label="افزودن به علاقه‌مندی‌ها"><?php echo nzt_icon( 'heart' ); // phpcs:ignore ?></button>
			<button type="button" class="nz-card-act" data-nz-list="compare" data-id="<?php echo esc_attr( $nz_id ); ?>" aria-label="افزودن به مقایسه"><?php echo nzt_icon( 'compare' ); // phpcs:ignore ?></button>
		</div>
	</div>
	<div class="nz-card-body">
		<?php
		$nz_terms = get_the_terms( $nz_id, 'product_cat' );
		if ( $nz_terms && ! is_wp_error( $nz_terms ) ) {
			echo '<span class="nz-card-cat">' . esc_html( end( $nz_terms )->name ) . '</span>';
		}
		?>
		<h3 class="woocommerce-loop-product__title"><a href="<?php echo esc_url( $nz_link ); ?>"><?php echo esc_html( $product->get_name() ); ?></a></h3>
		<?php if ( $product->get_rating_count() ) : ?>
			<div class="nz-card-rate"><?php echo wc_get_rating_html( $product->get_average_rating() ); // phpcs:ignore ?><small>(<?php echo esc_html( nz_fa_digits( $product->get_rating_count() ) ); ?>)</small></div>
		<?php endif; ?>
		<div class="nz-card-foot">
			<span class="price"><?php echo $product->get_price_html(); // phpcs:ignore ?></span>
			<?php
			if ( $product->is_in_stock() ) {
				if ( $nz_var ) {
					echo '<a class="nz-card-add" href="' . esc_url( $nz_link ) . '" aria-label="انتخاب سایز ' . esc_attr( $product->get_name() ) . '">' . nzt_icon( 'ruler' ) . '<span>انتخاب سایز</span></a>';
				} else {
					woocommerce_template_loop_add_to_cart( array( 'class' => 'nz-card-add button product_type_simple add_to_cart_button ajax_add_to_cart' ) );
				}
			}
			?>
		</div>
	</div>
</li>
