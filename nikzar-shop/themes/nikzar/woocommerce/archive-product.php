<?php
/**
 * Shop / category / search archive with filters.
 *
 * @package nikzar
 * @version 8.6.0
 */
defined( 'ABSPATH' ) || exit;
get_header( 'shop' );

$nz_base = strtok( ( is_ssl() ? 'https://' : 'http://' ) . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'], '?' ); // phpcs:ignore
$nz_base = preg_replace( '#/page/\d+/?$#', '/', $nz_base );
$nz_keep = array_intersect_key( $_GET, array_flip( array( 's', 'post_type', 'orderby', 'min_price', 'max_price', 'filter_size', 'stock', 'sale' ) ) ); // phpcs:ignore
$nz_keep = array_map( 'sanitize_text_field', array_map( 'wp_unslash', $nz_keep ) );
$nz_cur  = is_product_category() ? get_queried_object() : null;

do_action( 'woocommerce_before_main_content' );
?>
<div class="nz-shop-head">
	<?php if ( apply_filters( 'woocommerce_show_page_title', true ) ) : ?>
		<h1 class="nz-shop-title"><?php woocommerce_page_title(); ?></h1>
	<?php endif; ?>
	<?php do_action( 'woocommerce_archive_description' ); ?>
	<?php
	// Sub-category chips.
	$nz_parent = $nz_cur ? $nz_cur->term_id : 0;
	$nz_chips  = get_terms( array( 'taxonomy' => 'product_cat', 'parent' => $nz_parent, 'hide_empty' => true, 'exclude' => array( get_option( 'default_product_cat' ) ) ) );
	if ( ! $nz_chips && $nz_cur && $nz_cur->parent ) {
		$nz_chips = get_terms( array( 'taxonomy' => 'product_cat', 'parent' => $nz_cur->parent, 'hide_empty' => true ) );
	}
	if ( $nz_chips && ! is_search() ) {
		echo '<nav class="nz-chips" aria-label="زیردسته‌ها">';
		foreach ( $nz_chips as $t ) {
			$on = $nz_cur && $nz_cur->term_id === $t->term_id;
			echo '<a class="nz-chip' . ( $on ? ' on' : '' ) . '" href="' . esc_url( get_term_link( $t ) ) . '">' . esc_html( $t->name ) . ' <small>' . esc_html( nz_fa_digits( $t->count ) ) . '</small></a>';
		}
		echo '</nav>';
	}
	?>
</div>

<div class="nz-shop">
	<aside class="nz-filters" id="nz-filters" aria-label="فیلتر محصولات">
		<div class="nz-filters-h"><b>فیلترها</b><button type="button" class="nz-icon-btn nz-filters-x" data-nz-filters aria-label="بستن"><?php echo nzt_icon( 'close' ); // phpcs:ignore ?></button></div>
		<form method="get" action="<?php echo esc_url( $nz_base ); ?>" class="nz-filter-form">
			<?php foreach ( array( 's', 'post_type', 'orderby' ) as $k ) : ?>
				<?php if ( isset( $nz_keep[ $k ] ) ) : ?><input type="hidden" name="<?php echo esc_attr( $k ); ?>" value="<?php echo esc_attr( $nz_keep[ $k ] ); ?>"><?php endif; ?>
			<?php endforeach; ?>

			<?php
			$nz_top = get_terms( array( 'taxonomy' => 'product_cat', 'parent' => 0, 'hide_empty' => true, 'exclude' => array( get_option( 'default_product_cat' ) ) ) );
			if ( $nz_top ) :
				?>
				<fieldset class="nz-fs"><legend>دسته‌بندی</legend><ul class="nz-fcats">
					<?php foreach ( $nz_top as $t ) : ?>
						<li><a class="<?php echo $nz_cur && ( $nz_cur->term_id === $t->term_id || $nz_cur->parent === $t->term_id ) ? 'on' : ''; ?>" href="<?php echo esc_url( get_term_link( $t ) ); ?>"><?php echo esc_html( $t->name ); ?><small><?php echo esc_html( nz_fa_digits( $t->count ) ); ?></small></a></li>
					<?php endforeach; ?>
				</ul></fieldset>
			<?php endif; ?>

			<fieldset class="nz-fs"><legend>قیمت (تومان)</legend>
				<div class="nz-price-row">
					<label><span>از</span><input type="text" inputmode="numeric" name="min_price" value="<?php echo esc_attr( $nz_keep['min_price'] ?? '' ); ?>" placeholder="۰" data-nz-money></label>
					<label><span>تا</span><input type="text" inputmode="numeric" name="max_price" value="<?php echo esc_attr( $nz_keep['max_price'] ?? '' ); ?>" placeholder="بدون سقف" data-nz-money></label>
				</div>
				<div class="nz-price-quick">
					<?php foreach ( array( array( '', 3000000, 'زیر ۳ میلیون' ), array( 3000000, 6000000, '۳ تا ۶ میلیون' ), array( 6000000, '', 'بالای ۶ میلیون' ) ) as $r ) : ?>
						<button type="button" data-min="<?php echo esc_attr( $r[0] ); ?>" data-max="<?php echo esc_attr( $r[1] ); ?>"><?php echo esc_html( $r[2] ); ?></button>
					<?php endforeach; ?>
				</div>
			</fieldset>

			<?php
			$nz_sizes = get_terms( array( 'taxonomy' => 'pa_size', 'hide_empty' => true ) );
			if ( $nz_sizes && ! is_wp_error( $nz_sizes ) ) :
				$nz_sel = isset( $nz_keep['filter_size'] ) ? explode( ',', $nz_keep['filter_size'] ) : array();
				?>
				<fieldset class="nz-fs"><legend>سایز انگشتر</legend>
					<input type="hidden" name="filter_size" value="<?php echo esc_attr( implode( ',', $nz_sel ) ); ?>">
					<div class="nz-size-pills">
						<?php foreach ( $nz_sizes as $t ) : ?>
							<button type="button" class="<?php echo in_array( $t->slug, $nz_sel, true ) ? 'on' : ''; ?>" data-size="<?php echo esc_attr( $t->slug ); ?>" aria-pressed="<?php echo in_array( $t->slug, $nz_sel, true ) ? 'true' : 'false'; ?>"><?php echo esc_html( nz_fa_digits( $t->name ) ); ?></button>
						<?php endforeach; ?>
					</div>
				</fieldset>
			<?php endif; ?>

			<fieldset class="nz-fs">
				<label class="nz-switch"><input type="checkbox" name="stock" value="1" <?php checked( ! empty( $nz_keep['stock'] ) ); ?>> فقط کالاهای موجود</label>
				<label class="nz-switch"><input type="checkbox" name="sale" value="1" <?php checked( ! empty( $nz_keep['sale'] ) ); ?>> فقط تخفیف‌دارها</label>
			</fieldset>

			<div class="nz-filter-btns">
				<button class="nz-btn">اعمال فیلتر</button>
				<a class="nz-btn nz-btn-ghost" href="<?php echo esc_url( isset( $nz_keep['s'] ) ? add_query_arg( array( 's' => $nz_keep['s'], 'post_type' => 'product' ), $nz_base ) : $nz_base ); ?>">حذف فیلترها</a>
			</div>
		</form>
	</aside>

	<div class="nz-shop-main">
		<?php if ( woocommerce_product_loop() ) : ?>
			<div class="nz-toolbar">
				<button type="button" class="nz-btn nz-btn-ghost nz-btn-sm nz-filter-open" data-nz-filters><?php echo nzt_icon( 'filter' ); // phpcs:ignore ?>فیلترها</button>
				<?php ob_start(); woocommerce_result_count(); echo nz_fa_digits( ob_get_clean() ); // phpcs:ignore ?>
				<?php woocommerce_catalog_ordering(); ?>
			</div>
			<?php
			do_action( 'woocommerce_before_shop_loop' );
			woocommerce_product_loop_start();
			if ( wc_get_loop_prop( 'total' ) ) {
				while ( have_posts() ) {
					the_post();
					do_action( 'woocommerce_shop_loop' );
					wc_get_template_part( 'content', 'product' );
				}
			}
			woocommerce_product_loop_end();
			do_action( 'woocommerce_after_shop_loop' );
		else :
			?>
			<div class="nz-empty">
				<p>محصولی با این مشخصات پیدا نشد.</p>
				<a class="nz-btn" href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>">دیدن همه محصولات</a>
			</div>
		<?php endif; ?>
	</div>
</div>
<?php
do_action( 'woocommerce_after_main_content' );
get_footer( 'shop' );
