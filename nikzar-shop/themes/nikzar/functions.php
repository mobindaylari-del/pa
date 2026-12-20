<?php
defined( 'ABSPATH' ) || exit;

define( 'NZT_VER', '1.0.0' );
define( 'NZT_URI', get_template_directory_uri() );
define( 'NZT_DIR', get_template_directory() );

add_action( 'after_setup_theme', function () {
	load_theme_textdomain( 'nikzar' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', array( 'height' => 80, 'width' => 240, 'flex-width' => true, 'flex-height' => true ) );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'woocommerce', array(
		'thumbnail_image_width' => 600,
		'single_image_width'    => 900,
		'product_grid'          => array( 'default_columns' => 4, 'default_rows' => 6, 'min_columns' => 2, 'max_columns' => 5 ),
	) );
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-lightbox' );
	add_theme_support( 'wc-product-gallery-slider' );
	register_nav_menus( array(
		'primary' => 'منوی اصلی',
		'footer'  => 'منوی پاورقی',
	) );
	add_image_size( 'nz-hero', 1920, 800, true );
	add_image_size( 'nz-cat', 480, 480, true );
} );

// Square product crops (jewellery photos are mostly square/portrait).
add_filter( 'woocommerce_get_image_size_thumbnail', function () {
	return array( 'width' => 600, 'height' => 600, 'crop' => 1 );
} );
add_filter( 'woocommerce_get_image_size_gallery_thumbnail', function () {
	return array( 'width' => 160, 'height' => 160, 'crop' => 1 );
} );

/* ---------- Assets ---------- */
add_filter( 'woocommerce_enqueue_styles', '__return_empty_array' );

add_action( 'wp_enqueue_scripts', function () {
	$v = function ( $rel ) {
		$f = NZT_DIR . $rel;
		return file_exists( $f ) ? (string) filemtime( $f ) : NZT_VER;
	};
	wp_enqueue_style( 'nikzar', NZT_URI . '/assets/css/main.css', array(), $v( '/assets/css/main.css' ) );
	wp_enqueue_script( 'nikzar', NZT_URI . '/assets/js/main.js', array( 'jquery' ), $v( '/assets/js/main.js' ), true );
	wp_localize_script( 'nikzar', 'NZ', array(
		'rest'     => esc_url_raw( rest_url( 'nz/v1/' ) ),
		'nonce'    => wp_create_nonce( 'wp_rest' ),
		'ajax'     => admin_url( 'admin-ajax.php' ),
		'wishlist' => function_exists( 'nz_list_get' ) ? nz_list_get( 'wishlist' ) : array(),
		'compare'  => function_exists( 'nz_list_get' ) ? nz_list_get( 'compare' ) : array(),
		'otp'      => function_exists( 'nz_otp_enabled' ) && nz_otp_enabled(),
		'loggedIn' => is_user_logged_in(),
		'account'  => wc_get_page_permalink( 'myaccount' ),
		'compareUrl'  => function_exists( 'nz_page_url' ) ? nz_page_url( 'compare' ) : '',
		'wishlistUrl' => function_exists( 'nz_page_url' ) ? nz_page_url( 'wishlist' ) : '',
	) );
	if ( is_singular( 'product' ) || is_singular() && comments_open() ) {
		wp_enqueue_script( 'comment-reply' );
	}
	// Block styles are not used on shop pages.
	if ( function_exists( 'is_woocommerce' ) && ( is_woocommerce() || is_cart() || is_checkout() ) ) {
		wp_dequeue_style( 'wc-blocks-style' );
	}
}, 20 );

add_action( 'wp_head', function () {
	echo '<link rel="preload" href="' . esc_url( NZT_URI . '/assets/fonts/vazir-Bold.woff2' ) . '" as="font" type="font/woff2" crossorigin>' . "\n";
	echo '<meta name="theme-color" content="#0e1a38">' . "\n";
}, 1 );

// Remove emoji scripts (speed).
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );

/* ---------- WooCommerce layout ---------- */

/* Toolbar items are printed by the archive template itself. */
remove_action( 'woocommerce_before_shop_loop', 'woocommerce_result_count', 20 );
remove_action( 'woocommerce_before_shop_loop', 'woocommerce_catalog_ordering', 30 );
remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );
remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );

/* Persian digits in price filter / numbers typed by users. */
add_action( 'init', function () {
	foreach ( array( 'min_price', 'max_price' ) as $k ) {
		if ( function_exists( 'nz_en_digits' ) && isset( $_GET[ $k ] ) && is_string( $_GET[ $k ] ) ) { // phpcs:ignore
			$_GET[ $k ] = preg_replace( '/\D/', '', nz_en_digits( wp_unslash( $_GET[ $k ] ) ) ); // phpcs:ignore
			if ( '' === $_GET[ $k ] ) {
				unset( $_GET[ $k ] );
			}
		}
	}
}, 1 );

/* Persian digits in prices and counts. */
add_filter( 'formatted_woocommerce_price', function ( $p ) {
	return function_exists( 'nz_fa_digits' ) ? str_replace( ',', '٬', nz_fa_digits( $p ) ) : $p;
}, 20 );
add_filter( 'woocommerce_get_price_thousand_separator', function () {
	return ',';
} );

/* Shorter add-to-cart label on cards. */
add_filter( 'woocommerce_product_add_to_cart_text', function ( $t, $p ) {
	return $p->is_purchasable() && $p->is_in_stock() && $p->is_type( 'simple' ) ? 'افزودن به سبد' : $t;
}, 10, 2 );

add_action( 'woocommerce_before_main_content', function () {
	echo '<main id="main" class="nz-main"><div class="nz-wrap">';
}, 10 );
add_action( 'woocommerce_after_main_content', function () {
	echo '</div></main>';
}, 10 );

add_filter( 'woocommerce_breadcrumb_defaults', function ( $d ) {
	$d['delimiter']   = '<span class="sep">/</span>';
	$d['wrap_before'] = '<nav class="nz-crumbs" aria-label="مسیر">';
	$d['wrap_after']  = '</nav>';
	$d['home']        = 'خانه';
	return $d;
} );

add_filter( 'loop_shop_per_page', function () {
	return 24;
} );
add_filter( 'loop_shop_columns', function () {
	return 4;
} );

/* Single product: sale badge inside gallery, extras after the add-to-cart form. */
remove_action( 'woocommerce_before_single_product_summary', 'woocommerce_show_product_sale_flash', 10 );
remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_meta', 40 );
add_action( 'woocommerce_single_product_summary', 'nzt_single_badges', 3 );
add_action( 'woocommerce_single_product_summary', 'nzt_single_actions', 35 );
add_action( 'woocommerce_single_product_summary', 'nzt_single_trust', 45 );
add_action( 'woocommerce_after_add_to_cart_form', 'nzt_size_guide_link' );

function nzt_single_badges() {
	global $product;
	echo '<div class="nz-single-badges">';
	if ( $product->is_on_sale() ) {
		$pct = nzt_discount_pct( $product );
		echo '<span class="nz-badge nz-badge-sale">' . ( $pct ? esc_html( nz_fa_digits( $pct ) ) . '٪ تخفیف' : 'فروش ویژه' ) . '</span>';
	}
	if ( $product->is_featured() ) {
		echo '<span class="nz-badge nz-badge-lux">منتخب لوکس</span>';
	}
	if ( ! $product->is_in_stock() ) {
		echo '<span class="nz-badge nz-badge-out">ناموجود</span>';
	}
	if ( $product->get_sku() ) {
		echo '<span class="nz-badge nz-badge-sku">کد: <b dir="ltr">' . esc_html( $product->get_sku() ) . '</b></span>';
	}
	echo '</div>';
}

function nzt_discount_pct( $product ) {
	if ( $product->is_type( 'variable' ) ) {
		$r = (float) $product->get_variation_regular_price( 'max' );
		$s = (float) $product->get_variation_sale_price( 'max' );
	} else {
		$r = (float) $product->get_regular_price();
		$s = (float) $product->get_sale_price();
	}
	return ( $r > 0 && $s > 0 && $s < $r ) ? (int) round( ( 1 - $s / $r ) * 100 ) : 0;
}

function nzt_single_actions() {
	global $product;
	$id = $product->get_id();
	echo '<div class="nz-single-actions">';
	echo '<button type="button" class="nz-act" data-nz-list="wishlist" data-id="' . esc_attr( $id ) . '">' . nzt_icon( 'heart' ) . '<span>علاقه‌مندی</span></button>';
	echo '<button type="button" class="nz-act" data-nz-list="compare" data-id="' . esc_attr( $id ) . '">' . nzt_icon( 'compare' ) . '<span>مقایسه</span></button>';
	echo '<button type="button" class="nz-act" data-nz-share="' . esc_url( get_permalink( $id ) ) . '" data-title="' . esc_attr( $product->get_name() ) . '">' . nzt_icon( 'share' ) . '<span>اشتراک‌گذاری</span></button>';
	echo '</div>';
	// "Notify me" for out-of-stock or not-on-sale products.
	$kind = $product->is_in_stock() ? ( $product->is_on_sale() ? '' : 'sale' ) : 'stock';
	if ( $kind ) {
		$label = 'stock' === $kind ? 'موجود شد خبرم کن' : 'تخفیف خورد خبرم کن';
		echo '<details class="nz-alert"><summary>' . nzt_icon( 'bell' ) . esc_html( $label ) . '</summary><form class="nz-alert-form" data-product="' . esc_attr( $id ) . '" data-kind="' . esc_attr( $kind ) . '"><input name="mobile" inputmode="tel" dir="ltr" placeholder="09xxxxxxxxx" required aria-label="موبایل"><button class="nz-btn nz-btn-sm">ثبت</button><p class="nz-alert-msg" role="status"></p></form></details>';
	}
}

function nzt_single_trust() {
	echo '<ul class="nz-trust-mini"><li>' . nzt_icon( 'shield' ) . 'ضمانت اصالت نقره ۹۲۵</li><li>' . nzt_icon( 'truck' ) . 'ارسال به سراسر ایران با کد رهگیری</li><li>' . nzt_icon( 'gift' ) . 'بسته‌بندی کادویی رایگان</li><li>' . nzt_icon( 'return' ) . '۷ روز ضمانت بازگشت</li></ul>';
}

function nzt_size_guide_link() {
	global $product;
	if ( $product && $product->is_type( 'variable' ) && array_key_exists( 'pa_size', $product->get_variation_attributes() ) ) {
		echo '<button type="button" class="nz-size-link" data-nz-modal="nz-size-modal">' . nzt_icon( 'ruler' ) . 'راهنمای سایز انگشتر</button>';
		echo '<dialog id="nz-size-modal" class="nz-modal"><form method="dialog"><button class="nz-modal-x" aria-label="بستن">×</button></form><h3>راهنمای سایز انگشتر (اروپایی)</h3>' . do_shortcode( '[nz_size_guide]' ) . '</dialog>';
	}
}

// Related products: 4 items.
add_filter( 'woocommerce_output_related_products_args', function ( $a ) {
	$a['posts_per_page'] = 4;
	$a['columns']        = 4;
	return $a;
} );

// Product tabs: rename and add care + shipping tab.
add_filter( 'woocommerce_product_tabs', function ( $tabs ) {
	if ( isset( $tabs['description'] ) ) {
		$tabs['description']['title'] = 'توضیحات';
	}
	if ( isset( $tabs['additional_information'] ) ) {
		$tabs['additional_information']['title'] = 'مشخصات';
	}
	$tabs['nz_ship'] = array(
		'title'    => 'ارسال و نگهداری',
		'priority' => 25,
		'callback' => function () {
			echo '<h2>ارسال</h2><p>سفارش‌ها معمولاً ظرف ۱ تا ۲ روز کاری با پست پیشتاز ارسال می‌شوند و کد رهگیری پیامک می‌شود. هزینه ارسال پیش از پرداخت نمایش داده می‌شود.</p><h2>نگهداری از نقره</h2><p>دور از عطر، آب و مواد شوینده نگه دارید و بعد از استفاده در کیسه یا جعبه دربسته بگذارید. برای براق کردن از دستمال مخصوص نقره استفاده کنید.</p>';
		},
	);
	return $tabs;
} );

// Empty description: show a sensible default instead of hiding the tab.
add_filter( 'woocommerce_product_tabs', function ( $tabs ) {
	global $product;
	if ( $product && ! $product->get_description() && ! isset( $tabs['description'] ) ) {
		$tabs['description'] = array(
			'title'    => 'توضیحات',
			'priority' => 10,
			'callback' => function () {
				global $product;
				echo '<p>' . esc_html( $product->get_name() ) . '، ساخته‌شده از نقره عیار ۹۲۵. ' . esc_html( wp_strip_all_tags( $product->get_short_description() ) ) . '</p>';
			},
		);
	}
	return $tabs;
}, 20 );

/* Cart count + mini cart fragments for the header. */
add_filter( 'woocommerce_add_to_cart_fragments', function ( $f ) {
	$n                       = WC()->cart ? WC()->cart->get_cart_contents_count() : 0;
	$f['span.nz-cart-count'] = '<span class="nz-cart-count" data-n="' . esc_attr( $n ) . '">' . esc_html( nz_fa_digits( $n ) ) . '</span>';
	ob_start();
	echo '<div class="nz-mini-cart">';
	woocommerce_mini_cart();
	echo '</div>';
	$f['div.nz-mini-cart'] = ob_get_clean();
	return $f;
} );

/* Shop filters: in-stock and on-sale switches (price & size filters are native WooCommerce query vars). */
add_action( 'woocommerce_product_query', function ( $q ) {
	if ( ! empty( $_GET['stock'] ) ) { // phpcs:ignore
		$mq   = (array) $q->get( 'meta_query' );
		$mq[] = array( 'key' => '_stock_status', 'value' => 'instock' );
		$q->set( 'meta_query', $mq );
	}
	if ( ! empty( $_GET['sale'] ) ) { // phpcs:ignore
		$ids = wc_get_product_ids_on_sale();
		$in  = $q->get( 'post__in' );
		$ids = $in ? array_intersect( $in, $ids ) : $ids;
		$q->set( 'post__in', $ids ? $ids : array( 0 ) );
	}
} );

/** Inline SVG icons. */
function nzt_icon( $name ) {
	$p = array(
		'search'  => '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
		'user'    => '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/>',
		'heart'   => '<path d="M12 20s-7-4.4-9-9.2C1.7 7.6 3.9 4 7.4 4c2 0 3.4 1.1 4.6 2.6C13.2 5.1 14.6 4 16.6 4 20.1 4 22.3 7.6 21 10.8 19 15.6 12 20 12 20z"/>',
		'bag'     => '<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
		'compare' => '<path d="M7 4v16M17 4v16M3 8l4-4 4 4M13 16l4 4 4-4"/>',
		'share'   => '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
		'bell'    => '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"/>',
		'shield'  => '<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
		'truck'   => '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
		'gift'    => '<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7S10.5 3 8 3.6 7.6 7 12 7zm0 0s1.5-4 4-3.4.4 3.4-4 3.4z"/>',
		'return'  => '<path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/>',
		'ruler'   => '<path d="m3 17 14-14 4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
		'menu'    => '<path d="M4 7h16M4 12h16M4 17h16"/>',
		'close'   => '<path d="M6 6l12 12M18 6 6 18"/>',
		'home'    => '<path d="m3 11 9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
		'grid'    => '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
		'filter'  => '<path d="M4 6h16M7 12h10M10 18h4"/>',
		'phone'   => '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
		'chev'    => '<path d="m15 6-6 6 6 6"/>',
		'insta'   => '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
		'tg'      => '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/><path d="m9 13 8-6"/>',
		'wa'      => '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z"/>',
	);
	return '<svg class="nz-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' . ( isset( $p[ $name ] ) ? $p[ $name ] : '' ) . '</svg>';
}

/** Image of a category: its own thumbnail, else the first product's image. */
function nzt_cat_image( $term, $size = 'nz-cat' ) {
	$tid = (int) get_term_meta( $term->term_id, 'thumbnail_id', true );
	if ( ! $tid ) {
		$ids = wc_get_products( array( 'category' => array( $term->slug ), 'limit' => 1, 'return' => 'ids', 'orderby' => 'menu_order', 'order' => 'ASC', 'status' => 'publish' ) );
		$tid = $ids ? (int) get_post_thumbnail_id( $ids[0] ) : 0;
	}
	return $tid ? wp_get_attachment_image( $tid, $size, false, array( 'loading' => 'lazy', 'alt' => $term->name ) ) : '';
}

/** Render a product carousel/grid section. */
function nzt_products_section( $title, $sub, $args, $link = '', $id = '' ) {
	$args = wp_parse_args( $args, array( 'limit' => 8, 'status' => 'publish', 'visibility' => 'catalog' ) );
	$ps   = wc_get_products( $args );
	if ( ! $ps ) {
		return;
	}
	echo '<section class="nz-sec nz-reveal"' . ( $id ? ' id="' . esc_attr( $id ) . '"' : '' ) . '><div class="nz-wrap"><div class="nz-sec-h"><div><h2>' . esc_html( $title ) . '</h2>' . ( $sub ? '<p>' . esc_html( $sub ) . '</p>' : '' ) . '</div>';
	if ( $link ) {
		echo '<a class="nz-more" href="' . esc_url( $link ) . '">مشاهده همه' . nzt_icon( 'chev' ) . '</a>';
	}
	echo '</div><ul class="products nz-rail">';
	foreach ( $ps as $p ) {
		$GLOBALS['product'] = $p;
		$post_object        = get_post( $p->get_id() );
		setup_postdata( $GLOBALS['post'] = $post_object ); // phpcs:ignore
		wc_get_template_part( 'content', 'product' );
	}
	wp_reset_postdata();
	echo '</ul></div></section>';
}

require NZT_DIR . '/inc/template-tags.php';
