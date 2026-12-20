<?php
defined( 'ABSPATH' ) || exit;

/* ---------- Staff role: order support (orders & customers only) ---------- */
add_action( 'init', function () {
	if ( get_role( 'nz_support' ) ) {
		return;
	}
	add_role( 'nz_support', 'پشتیبان سفارش‌ها', array(
		'read'                   => true,
		'edit_shop_orders'       => true,
		'edit_others_shop_orders' => true,
		'read_shop_order'        => true,
		'edit_shop_order'        => true,
		'publish_shop_orders'    => true,
		'read_private_shop_orders' => true,
		'edit_private_shop_orders' => true,
		'edit_published_shop_orders' => true,
		'list_users'             => true,
		'view_admin_dashboard'   => true,
		'moderate_comments'      => true,
	) );
} );

/** Pages the store needs: key => [title, slug, content]. */
function nz_setup_pages() {
	return array(
		'about'    => array( 'درباره ما', 'about', '<!-- wp:paragraph --><p>نیک‌زر فروشگاه اینترنتی زیورآلات نقره است: انگشتر، گردنبند، سرویس، دستبند، گوشواره و ساعت نقره عیار ۹۲۵ با آبکاری رادیوم و طلا.</p><!-- /wp:paragraph --><!-- wp:paragraph --><p>همه محصولات پیش از ارسال بررسی و در جعبه کادویی بسته‌بندی می‌شوند. هدف ما این است که خرید یک هدیه یا یک تکه خاص برای خودتان، از انتخاب تا تحویل، ساده و مطمئن باشد.</p><!-- /wp:paragraph --><!-- wp:heading --><h2>چرا نیک‌زر؟</h2><!-- /wp:heading --><!-- wp:list --><ul><li>نقره اصل با ضمانت اصالت کالا</li><li>ارسال به سراسر ایران با کد رهگیری</li><li>بسته‌بندی کادویی</li><li>پاسخگویی در واتساپ، تلگرام و اینستاگرام</li></ul><!-- /wp:list -->' ),
		'contact'  => array( 'تماس با ما', 'contact', '<!-- wp:shortcode -->[nz_contact_info]<!-- /wp:shortcode --><!-- wp:shortcode -->[nz_contact]<!-- /wp:shortcode -->' ),
		'faq'      => array( 'سوالات متداول', 'faq', nz_faq_content() ),
		'terms'    => array( 'قوانین و مقررات', 'terms', nz_terms_content() ),
		'privacy'  => array( 'حریم خصوصی', 'privacy', nz_privacy_content() ),
		'track'    => array( 'پیگیری سفارش', 'track', '<!-- wp:paragraph --><p>شماره سفارش و موبایلی را که هنگام خرید وارد کرده‌اید بنویسید.</p><!-- /wp:paragraph --><!-- wp:shortcode -->[nz_track]<!-- /wp:shortcode -->' ),
		'wishlist' => array( 'علاقه‌مندی‌ها', 'wishlist', '<!-- wp:shortcode -->[nz_wishlist]<!-- /wp:shortcode -->' ),
		'compare'  => array( 'مقایسه محصولات', 'compare', '<!-- wp:shortcode -->[nz_compare]<!-- /wp:shortcode -->' ),
		'size'     => array( 'راهنمای سایز انگشتر', 'ring-size', '<!-- wp:shortcode -->[nz_size_guide]<!-- /wp:shortcode -->' ),
	);
}

function nz_faq_item( $q, $a ) {
	return '<!-- wp:details --><details class="wp-block-details"><summary>' . $q . '</summary><!-- wp:paragraph --><p>' . $a . '</p><!-- /wp:paragraph --></details><!-- /wp:details -->';
}

function nz_faq_content() {
	return implode( '', array(
		nz_faq_item( 'محصولات نقره اصل هستند؟', 'بله. محصولات نقره عیار ۹۲۵ هستند و در توضیح هر محصول نوع آبکاری (رادیوم یا طلا) آمده است.' ),
		nz_faq_item( 'سایز انگشترم را چطور پیدا کنم؟', 'از <a href="/ring-size/">راهنمای سایز انگشتر</a> استفاده کنید. سایزها بر اساس استاندارد اروپایی (EU) هستند. اگر بین دو سایز بودید، سایز بزرگ‌تر را انتخاب کنید.' ),
		nz_faq_item( 'هزینه و زمان ارسال چقدر است؟', 'هزینه ارسال هنگام پرداخت و بر اساس شهر شما محاسبه و نمایش داده می‌شود. سفارش‌ها معمولاً ظرف ۱ تا ۲ روز کاری تحویل پست می‌شوند و کد رهگیری پیامک می‌شود.' ),
		nz_faq_item( 'چطور سفارشم را پیگیری کنم؟', 'از صفحه <a href="/track/">پیگیری سفارش</a> با شماره سفارش و موبایل، یا از بخش «سفارش‌ها» در حساب کاربری.' ),
		nz_faq_item( 'پرداخت چطور انجام می‌شود؟', 'پرداخت آنلاین از طریق درگاه امن بانکی (شاپرک) با همه کارت‌های عضو شتاب انجام می‌شود.' ),
		nz_faq_item( 'امکان تعویض یا مرجوعی هست؟', 'بله، طبق <a href="/terms/">قوانین و مقررات</a>، تا ۷ روز پس از تحویل در صورت سالم بودن محصول و بسته‌بندی.' ),
		nz_faq_item( 'باشگاه مشتریان چیست؟', 'با هر خرید امتیاز می‌گیرید و در خریدهای بعدی از امتیازتان به‌عنوان تخفیف استفاده می‌کنید. موجودی امتیاز در حساب کاربری، بخش «باشگاه مشتریان» است.' ),
		nz_faq_item( 'از نقره چطور نگهداری کنم؟', 'محصول را دور از عطر، مواد شوینده و آب نگه دارید و بعد از استفاده در کیسه یا جعبه دربسته بگذارید. برای تمیز کردن از دستمال مخصوص نقره استفاده کنید.' ),
	) );
}

function nz_terms_content() {
	$h = function ( $t ) { return '<!-- wp:heading --><h2>' . $t . '</h2><!-- /wp:heading -->'; };
	$p = function ( $t ) { return '<!-- wp:paragraph --><p>' . $t . '</p><!-- /wp:paragraph -->'; };
	return $p( 'استفاده از سایت و ثبت سفارش به معنی پذیرش این قوانین است. این قوانین ممکن است به‌روزرسانی شوند و نسخه جاری همیشه در همین صفحه است.' )
		. $h( 'ثبت سفارش' ) . $p( 'سفارش پس از پرداخت موفق ثبت می‌شود. قیمت‌ها به تومان و شامل همه هزینه‌ها به‌جز هزینه ارسال است که پیش از پرداخت نمایش داده می‌شود. در صورت ناموجود شدن کالا پس از پرداخت، مبلغ ظرف ۷۲ ساعت کاری به حساب خریدار بازگردانده می‌شود.' )
		. $h( 'ارسال' ) . $p( 'سفارش‌ها پس از آماده‌سازی تحویل پست می‌شوند و کد رهگیری برای مشتری پیامک می‌شود. مسئولیت درستی آدرس و کد پستی با خریدار است.' )
		. $h( 'بازگشت و تعویض کالا' ) . $p( 'خریدار تا ۷ روز پس از تحویل می‌تواند درخواست مرجوعی یا تعویض ثبت کند؛ به شرط آنکه کالا استفاده نشده و بسته‌بندی آن سالم باشد. در صورت مغایرت یا ایراد کالا، هزینه ارسال برگشت با فروشگاه است. محصولات سفارشی (حکاکی یا تغییر سایز) قابل مرجوعی نیستند.' )
		. $h( 'حریم خصوصی' ) . $p( 'اطلاعات خریداران طبق <a href="/privacy/">سیاست حریم خصوصی</a> نگهداری می‌شود.' )
		. $h( 'حل اختلاف' ) . $p( 'در صورت بروز مشکل، از طریق صفحه <a href="/contact/">تماس با ما</a> پیگیری کنید. این قوانین تابع قوانین تجارت الکترونیک جمهوری اسلامی ایران است.' );
}

function nz_privacy_content() {
	$p = function ( $t ) { return '<!-- wp:paragraph --><p>' . $t . '</p><!-- /wp:paragraph -->'; };
	return $p( 'ما فقط اطلاعاتی را می‌گیریم که برای پردازش و ارسال سفارش لازم است: نام، موبایل، آدرس و کد پستی. ایمیل اختیاری است.' )
		. $p( 'اطلاعات پرداخت (شماره کارت و رمز) در درگاه بانکی وارد می‌شود و هیچ‌وقت به دست ما نمی‌رسد.' )
		. $p( 'شماره موبایل فقط برای ورود، اطلاع‌رسانی وضعیت سفارش و—در صورت رضایت شما—اطلاع از تخفیف‌ها استفاده می‌شود. برای لغو دریافت پیامک تبلیغاتی، کافی است از بخش جزئیات حساب یا از طریق پشتیبانی اقدام کنید.' )
		. $p( 'اطلاعات شما به هیچ شخص ثالثی فروخته یا واگذار نمی‌شود، به‌جز شرکت حمل‌ونقل برای تحویل سفارش و مراجع قانونی در صورت درخواست رسمی.' );
}

/** Contact details block used on the contact page. */
add_shortcode( 'nz_contact_info', function () {
	$rows = array(
		array( 'تلفن', nz_opt( 'store_phone', '' ), 'tel:' ),
		array( 'واتساپ', nz_opt( 'store_whatsapp', '' ), 'https://wa.me/98' ),
		array( 'ایمیل', nz_opt( 'store_email', '' ), 'mailto:' ),
		array( 'اینستاگرام', nz_opt( 'instagram', '' ), 'https://instagram.com/' ),
		array( 'تلگرام', nz_opt( 'telegram', '' ), 'https://t.me/' ),
	);
	$out = '<div class="nz-contact-info">';
	foreach ( $rows as $r ) {
		if ( '' === $r[1] ) {
			continue;
		}
		$href = 'https://wa.me/98' === $r[2] ? $r[2] . ltrim( nz_en_digits( $r[1] ), '0' ) : $r[2] . $r[1];
		$out .= '<a class="nz-ci" href="' . esc_url( $href ) . '" target="_blank" rel="noopener"><span>' . esc_html( $r[0] ) . '</span><b dir="ltr">' . esc_html( $r[1] ) . '</b></a>';
	}
	if ( nz_opt( 'store_address', '' ) ) {
		$out .= '<div class="nz-ci"><span>آدرس</span><b>' . esc_html( nz_opt( 'store_address' ) ) . '</b></div>';
	}
	if ( nz_opt( 'work_hours', '' ) ) {
		$out .= '<div class="nz-ci"><span>ساعات پاسخگویی</span><b>' . esc_html( nz_opt( 'work_hours' ) ) . '</b></div>';
	}
	return $out . '</div>';
} );

/** European ring-size table. */
add_shortcode( 'nz_size_guide', function () {
	$rows = array( 46 => 14.6, 48 => 15.3, 50 => 15.9, 52 => 16.5, 54 => 17.2, 56 => 17.8, 58 => 18.5, 60 => 19.1, 62 => 19.7, 64 => 20.4, 66 => 21.0, 68 => 21.6, 70 => 22.3 );
	$out  = '<div class="nz-size-guide"><ol class="nz-steps"><li>یک نخ یا نوار کاغذی باریک را دور انگشت (پایین بند دوم) بپیچید؛ نه سفت، نه شل.</li><li>محل رسیدن دو سر را علامت بزنید و طول را با خط‌کش به میلی‌متر بخوانید. این عدد «محیط» انگشت است.</li><li>سایز اروپایی شما همان محیط به میلی‌متر است؛ از جدول نزدیک‌ترین سایز را بردارید. بین دو سایز، بزرگ‌تر را انتخاب کنید.</li></ol>';
	$out .= '<p>راه دوم: قطر داخلی انگشتری که اندازه‌تان است را با خط‌کش اندازه بگیرید و در ستون «قطر» پیدا کنید.</p>';
	$out .= '<table class="nz-size-table"><thead><tr><th>سایز اروپایی (EU)</th><th>محیط (میلی‌متر)</th><th>قطر داخلی (میلی‌متر)</th></tr></thead><tbody>';
	foreach ( $rows as $eu => $d ) {
		$out .= '<tr><td><b>' . nz_fa_digits( $eu ) . '</b></td><td>' . nz_fa_digits( $eu ) . '</td><td>' . nz_fa_digits( number_format( $d, 1, '٫', '' ) ) . '</td></tr>';
	}
	return $out . '</tbody></table><p class="nz-muted">معمولاً سایز خانم‌ها ۵۰ تا ۵۶ و آقایان ۵۸ تا ۶۶ است.</p></div>';
} );

/** Create pages, WooCommerce options, shipping and menus. Idempotent. */
function nz_run_setup() {
	$ids = get_option( 'nz_pages', array() );
	foreach ( nz_setup_pages() as $key => $p ) {
		if ( ! empty( $ids[ $key ] ) && get_post( $ids[ $key ] ) ) {
			continue;
		}
		$existing = get_page_by_path( $p[1] );
		$ids[ $key ] = $existing ? $existing->ID : wp_insert_post( array(
			'post_type'    => 'page',
			'post_status'  => 'publish',
			'post_title'   => $p[0],
			'post_name'    => $p[1],
			'post_content' => $p[2],
		) );
	}
	update_option( 'nz_pages', $ids );
	update_option( 'wp_page_for_privacy_policy', $ids['privacy'] );
	update_option( 'woocommerce_terms_page_id', $ids['terms'] );

	// Front page = theme home template.
	$home = get_page_by_path( 'home' );
	$hid  = $home ? $home->ID : wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'خانه', 'post_name' => 'home' ) );
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $hid );

	// Store basics.
	$opts = array(
		'woocommerce_default_country'         => 'IR:THR',
		'woocommerce_currency'                => 'IRT',
		'woocommerce_price_num_decimals'      => '0',
		'woocommerce_price_thousand_sep'      => ',',
		'woocommerce_currency_pos'            => 'right_space',
		'woocommerce_allowed_countries'       => 'specific',
		'woocommerce_specific_allowed_countries' => array( 'IR' ),
		'woocommerce_ship_to_countries'       => 'specific',
		'woocommerce_specific_ship_to_countries' => array( 'IR' ),
		'woocommerce_calc_taxes'              => 'no',
		'woocommerce_enable_coupons'          => 'yes',
		'woocommerce_enable_reviews'          => 'yes',
		'woocommerce_enable_review_rating'    => 'yes',
		'woocommerce_review_rating_required'  => 'yes',
		'woocommerce_review_rating_verification_label' => 'yes',
		'woocommerce_enable_ajax_add_to_cart' => 'yes',
		'woocommerce_cart_redirect_after_add' => 'no',
		'woocommerce_enable_guest_checkout'   => 'yes',
		'woocommerce_enable_checkout_login_reminder' => 'yes',
		'woocommerce_enable_signup_and_login_from_checkout' => 'yes',
		'woocommerce_enable_myaccount_registration' => 'yes',
		'woocommerce_registration_generate_username' => 'yes',
		'woocommerce_registration_generate_password' => 'yes',
		'woocommerce_manage_stock'            => 'yes',
		'woocommerce_hide_out_of_stock_items' => 'no',
		'woocommerce_weight_unit'             => 'g',
		'woocommerce_dimension_unit'          => 'mm',
		'woocommerce_catalog_columns'         => 4,
		'woocommerce_catalog_rows'            => 6,
		'woocommerce_checkout_phone_field'    => 'required',
		'woocommerce_checkout_company_field'  => 'hidden',
		'woocommerce_checkout_address_2_field' => 'hidden',
		'woocommerce_coming_soon'             => 'no',
	);
	foreach ( $opts as $k => $v ) {
		update_option( $k, $v );
	}

	// Classic (shortcode) cart & checkout pages: work with all Iranian gateways and city fields.
	foreach ( array( 'cart' => '[woocommerce_cart]', 'checkout' => '[woocommerce_checkout]', 'myaccount' => '[woocommerce_my_account]' ) as $k => $sc ) {
		$pid = wc_get_page_id( $k );
		if ( $pid > 0 ) {
			wp_update_post( array( 'ID' => $pid, 'post_content' => '<!-- wp:shortcode -->' . $sc . '<!-- /wp:shortcode -->' ) );
		}
	}
	// Remove WordPress/WooCommerce sample content that would be indexed.
	foreach ( array( 'sample-page', 'refund_returns', 'hello-world' ) as $slug ) {
		$p = get_page_by_path( $slug, OBJECT, array( 'page', 'post' ) );
		if ( $p && in_array( $p->post_title, array( 'Sample Page', 'برگه نمونه', 'Refund and Returns Policy', 'Hello world!', 'سلام دنیا!' ), true ) ) {
			wp_trash_post( $p->ID );
		}
	}
	// Persian titles for the WooCommerce pages (they are created in English on some installs).
	$titles = array( 'shop' => array( 'فروشگاه', 'shop' ), 'cart' => array( 'سبد خرید', 'cart' ), 'checkout' => array( 'تسویه حساب', 'checkout' ), 'myaccount' => array( 'حساب کاربری', 'my-account' ) );
	foreach ( $titles as $k => $t ) {
		$pid = wc_get_page_id( $k );
		if ( $pid > 0 ) {
			wp_update_post( array( 'ID' => $pid, 'post_title' => $t[0], 'post_name' => $t[1] ) );
		}
	}

	// Iran shipping zone: پست پیشتاز + free shipping over a threshold (edit in ووکامرس ← تنظیمات ← حمل و نقل).
	if ( ! get_option( 'nz_shipping_done' ) ) {
		$zone = new WC_Shipping_Zone();
		$zone->set_zone_name( 'سراسر ایران' );
		$zone->add_location( 'IR', 'country' );
		$zone->save();
		$fid = $zone->add_shipping_method( 'free_shipping' );
		$rid = $zone->add_shipping_method( 'flat_rate' );
		update_option( 'woocommerce_free_shipping_' . $fid . '_settings', array( 'title' => 'ارسال رایگان', 'requires' => 'min_amount', 'min_amount' => '10000000', 'ignore_discounts' => 'no' ) );
		update_option( 'woocommerce_flat_rate_' . $rid . '_settings', array( 'title' => 'پست پیشتاز', 'tax_status' => 'none', 'cost' => '120000' ) );
		update_option( 'nz_shipping_done', 1 );
	}

	// Ring-size attribute.
	if ( ! wc_attribute_taxonomy_id_by_name( 'size' ) ) {
		wc_create_attribute( array( 'name' => 'سایز', 'slug' => 'size', 'type' => 'select', 'order_by' => 'menu_order', 'has_archives' => false ) );
	}

	update_option( 'permalink_structure', '/%postname%/' );
	update_option( 'woocommerce_permalinks', array( 'product_base' => '/product/', 'category_base' => 'product-category', 'tag_base' => 'product-tag', 'attribute_base' => '', 'use_verbose_page_rules' => false ) );
	flush_rewrite_rules();
	return $ids;
}

/** Build the primary/footer menus from categories and pages. */
function nz_setup_menus() {
	$ids = get_option( 'nz_pages', array() );
	$mk  = function ( $name, $loc ) {
		$m = wp_get_nav_menu_object( $name );
		$id = $m ? $m->term_id : wp_create_nav_menu( $name );
		foreach ( wp_get_nav_menu_items( $id ) ?: array() as $it ) {
			wp_delete_post( $it->ID, true );
		}
		$locs         = get_theme_mod( 'nav_menu_locations', array() );
		$locs[ $loc ] = $id;
		set_theme_mod( 'nav_menu_locations', $locs );
		return $id;
	};
	$main = $mk( 'منوی اصلی', 'primary' );
	$top  = get_terms( array( 'taxonomy' => 'product_cat', 'parent' => 0, 'hide_empty' => false, 'orderby' => 'term_order', 'exclude' => array( get_option( 'default_product_cat' ) ) ) );
	foreach ( $top as $t ) {
		$pid = wp_update_nav_menu_item( $main, 0, array( 'menu-item-title' => $t->name, 'menu-item-object' => 'product_cat', 'menu-item-object-id' => $t->term_id, 'menu-item-type' => 'taxonomy', 'menu-item-status' => 'publish' ) );
		foreach ( get_terms( array( 'taxonomy' => 'product_cat', 'parent' => $t->term_id, 'hide_empty' => false ) ) as $c ) {
			wp_update_nav_menu_item( $main, 0, array( 'menu-item-title' => $c->name, 'menu-item-object' => 'product_cat', 'menu-item-object-id' => $c->term_id, 'menu-item-type' => 'taxonomy', 'menu-item-parent-id' => $pid, 'menu-item-status' => 'publish' ) );
		}
	}
	$foot = $mk( 'منوی پاورقی', 'footer' );
	foreach ( array( 'about', 'contact', 'faq', 'track', 'size', 'terms', 'privacy' ) as $k ) {
		if ( ! empty( $ids[ $k ] ) ) {
			wp_update_nav_menu_item( $foot, 0, array( 'menu-item-object' => 'page', 'menu-item-object-id' => $ids[ $k ], 'menu-item-type' => 'post_type', 'menu-item-status' => 'publish' ) );
		}
	}
}

/** Import products from the Nikzar catalogue JSON (code, name, cat, price, lux, imgs). */
function nz_import_catalog( $json_file, $img_dir, $limit = 0 ) {
	require_once ABSPATH . 'wp-admin/includes/image.php';
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';
	$items  = json_decode( file_get_contents( $json_file ), true ); // phpcs:ignore
	$groups = array(
		'ring'  => array( 'انگشتر', 'ring', array( 'women' => array( 'انگشتر زنانه', 'women-rings' ), 'men' => array( 'انگشتر مردانه', 'men-rings' ), 'set' => array( 'حلقه ست', 'couple-rings' ), 'band' => array( 'حلقه و رینگ', 'bands' ), 'gold' => array( 'انگشتر طلایی‌رنگ', 'gold-rings' ) ) ),
		'neck'  => array( 'گردنبند و پلاک', 'necklaces', array() ),
		'jset'  => array( 'سرویس و نیم‌ست', 'sets', array() ),
		'brace' => array( 'دستبند و پابند', 'bracelets', array() ),
		'ear'   => array( 'گوشواره', 'earrings', array() ),
		'chain' => array( 'زنجیر مردانه', 'chains', array() ),
		'watch' => array( 'ساعت نقره', 'watches', array() ),
	);
	$term = function ( $name, $slug, $parent = 0, $order = 0 ) {
		$t = get_term_by( 'slug', $slug, 'product_cat' );
		if ( ! $t ) {
			$r = wp_insert_term( $name, 'product_cat', array( 'slug' => $slug, 'parent' => $parent ) );
			$id = $r['term_id'];
		} else {
			$id = $t->term_id;
		}
		update_term_meta( $id, 'order', $order );
		return $id;
	};
	$cat_ids = array();
	$o       = 0;
	foreach ( $groups as $g => $def ) {
		$gid = $term( $def[0], $def[1], 0, $o++ );
		$cat_ids[ $g ] = $gid;
		foreach ( $def[2] as $ck => $cd ) {
			$cat_ids[ $ck ] = $term( $cd[0], $cd[1], $gid, $o++ );
		}
	}
	$map_cat = function ( $c ) use ( $cat_ids ) {
		return isset( $cat_ids[ $c ] ) ? $cat_ids[ $c ] : $cat_ids['neck'];
	};
	$sizes    = array( '48', '50', '52', '54', '56', '58', '60', '62', '64', '66' );
	$size_ids = array();
	foreach ( $sizes as $i => $s ) {
		$t = term_exists( $s, 'pa_size' );
		if ( ! $t ) {
			$t = wp_insert_term( $s, 'pa_size', array( 'slug' => $s ) );
		}
		$size_ids[] = (int) $t['term_id'];
		wp_update_term( (int) $t['term_id'], 'pa_size', array() );
		update_term_meta( (int) $t['term_id'], 'order', $i );
	}
	$done = 0;
	foreach ( $items as $n => $it ) {
		$existing = wc_get_product_id_by_sku( $it['code'] );
		if ( $existing ) {
			continue;
		}
		if ( $limit && $done >= $limit ) {
			break;
		}
		$is_ring = in_array( $it['cat'], array( 'women', 'men', 'set', 'band', 'gold' ), true );
		$p       = $is_ring ? new WC_Product_Variable() : new WC_Product_Simple();
		$p->set_name( $it['name'] );
		$p->set_sku( $it['code'] );
		$p->set_status( 'publish' );
		$p->set_catalog_visibility( 'visible' );
		$p->set_category_ids( array( $map_cat( $it['cat'] ) ) );
		$p->set_featured( ! empty( $it['lux'] ) );
		$p->set_short_description( 'نقره عیار ۹۲۵ — بسته‌بندی کادویی — ارسال به سراسر ایران' );
		$p->set_menu_order( $n );
		$p->set_reviews_allowed( true );
		if ( ! $is_ring ) {
			$p->set_regular_price( (string) $it['price'] );
			$p->set_stock_status( 'instock' );
		}
		$img_ids = array();
		foreach ( $it['imgs'] as $rel ) {
			$src = trailingslashit( $img_dir ) . basename( $rel );
			if ( ! file_exists( $src ) ) {
				continue;
			}
			$tmp = wp_tempnam( basename( $src ) );
			copy( $src, $tmp );
			$aid = media_handle_sideload( array( 'name' => strtolower( $it['code'] ) . '-' . count( $img_ids ) . '.jpg', 'tmp_name' => $tmp ), 0, $it['name'] );
			if ( ! is_wp_error( $aid ) ) {
				update_post_meta( $aid, '_wp_attachment_image_alt', $it['name'] );
				$img_ids[] = $aid;
			}
		}
		if ( $img_ids ) {
			$p->set_image_id( array_shift( $img_ids ) );
			$p->set_gallery_image_ids( $img_ids );
		}
		if ( $is_ring ) {
			$a = new WC_Product_Attribute();
			$a->set_id( wc_attribute_taxonomy_id_by_name( 'size' ) );
			$a->set_name( 'pa_size' );
			$a->set_options( $size_ids );
			$a->set_visible( true );
			$a->set_variation( true );
			$p->set_attributes( array( $a ) );
		}
		$pid = $p->save();
		if ( $is_ring ) {
			foreach ( $sizes as $s ) {
				$v = new WC_Product_Variation();
				$v->set_parent_id( $pid );
				$v->set_attributes( array( 'pa_size' => $s ) );
				$v->set_regular_price( (string) $it['price'] );
				$v->set_stock_status( 'instock' );
				$v->save();
			}
			WC_Product_Variable::sync( $pid );
		}
		$done++;
	}
	return $done;
}

if ( defined( 'WP_CLI' ) && WP_CLI ) {
	WP_CLI::add_command( 'nz setup', function () {
		nz_run_setup();
		WP_CLI::success( 'Pages, store settings and shipping are ready.' );
	} );
	WP_CLI::add_command( 'nz menus', function () {
		nz_setup_menus();
		WP_CLI::success( 'Menus built.' );
	} );
	WP_CLI::add_command( 'nz import', function ( $args ) {
		list( $json, $dir ) = $args;
		WP_CLI::success( nz_import_catalog( $json, $dir ) . ' products imported.' );
	} );
}

/** Products in the catalog JSON that are not imported yet. */
function nz_import_remaining( $json_file ) {
	$items = json_decode( (string) file_get_contents( $json_file ), true ); // phpcs:ignore
	$left  = 0;
	foreach ( (array) $items as $it ) {
		if ( ! wc_get_product_id_by_sku( $it['code'] ) ) {
			$left++;
		}
	}
	return $left;
}

/** One-click setup and catalog import from the dashboard for non-technical owners. */
add_action( 'admin_menu', function () {
	add_submenu_page( 'nikzar', 'راه‌اندازی', 'راه‌اندازی', 'manage_options', 'nz-setup', 'nz_setup_page' );
}, 30 );

function nz_setup_page() {
	$up   = wp_upload_dir();
	$dir  = trailingslashit( $up['basedir'] ) . 'nz-import';
	$json = $dir . '/catalog.json';
	echo '<div class="wrap"><h1>راه‌اندازی فروشگاه</h1>';

	if ( isset( $_POST['nz_setup'] ) && check_admin_referer( 'nz_setup' ) ) {
		nz_run_setup();
		nz_setup_menus();
		echo '<div class="notice notice-success"><p>صفحه‌ها، تنظیمات فروشگاه، حمل‌ونقل و منوها ساخته شد.</p></div>';
	}

	// Upload the catalog package (zip with catalog.json and img/).
	if ( isset( $_POST['nz_catalog_upload'] ) && check_admin_referer( 'nz_catalog' ) && ! empty( $_FILES['nz_zip']['tmp_name'] ) ) {
		WP_Filesystem();
		$name = sanitize_file_name( wp_unslash( $_FILES['nz_zip']['name'] ?? '' ) ); // phpcs:ignore
		if ( '.zip' !== strtolower( substr( $name, -4 ) ) ) {
			echo '<div class="notice notice-error"><p>فقط فایل zip قبول است.</p></div>';
		} else {
			global $wp_filesystem;
			$wp_filesystem->delete( $dir, true );
			wp_mkdir_p( $dir );
			$r = unzip_file( $_FILES['nz_zip']['tmp_name'], $dir ); // phpcs:ignore
			// Accept packages that wrap everything in one top folder.
			if ( ! is_wp_error( $r ) && ! file_exists( $json ) ) {
				$found = glob( $dir . '/*/catalog.json' );
				if ( $found ) {
					$json = $found[0];
					rename( dirname( $found[0] ), $dir . '/pkg' );
					$json = $dir . '/pkg/catalog.json';
				}
			}
			if ( is_wp_error( $r ) || ! file_exists( $json ) ) {
				echo '<div class="notice notice-error"><p>بسته معتبر نیست؛ باید catalog.json و پوشه img داخلش باشد.</p></div>';
			} else {
				update_option( 'nz_import_json', $json, false );
				echo '<div class="notice notice-success"><p>بسته بارگذاری شد. ورود محصولات شروع می‌شود…</p></div>';
				$nz_run = true;
			}
		}
	}

	// Batch import: a few products per request so it never hits the host's time limit.
	$json = get_option( 'nz_import_json', $json );
	if ( ! isset( $nz_run ) ) {
		$nz_run = ! empty( $_GET['nz_run'] ) && isset( $_GET['_wpnonce'] ) && wp_verify_nonce( sanitize_key( $_GET['_wpnonce'] ), 'nz_run' );
	}
	if ( $nz_run && file_exists( $json ) && current_user_can( 'manage_options' ) ) {
		if ( function_exists( 'set_time_limit' ) ) {
			set_time_limit( 120 );
		}
		nz_import_catalog( $json, dirname( $json ) . '/img', 6 );
		$left = nz_import_remaining( $json );
		if ( $left ) {
			$next = add_query_arg( array( 'page' => 'nz-setup', 'nz_run' => 1, '_wpnonce' => wp_create_nonce( 'nz_run' ) ), admin_url( 'admin.php' ) );
			echo '<div class="notice notice-info"><p>در حال ورود محصولات… ' . esc_html( nz_fa_digits( $left ) ) . ' محصول باقی مانده. این صفحه را نبندید.</p></div>';
			echo '<script>setTimeout(function(){location.href=' . wp_json_encode( $next ) . ';},300);</script>';
		} else {
			nz_setup_menus();
			delete_option( 'nz_import_json' );
			WP_Filesystem();
			global $wp_filesystem;
			if ( $wp_filesystem ) {
				$wp_filesystem->delete( $dir, true ); // Package files are no longer needed.
			}
			echo '<div class="notice notice-success"><p>همه محصولات وارد شدند و منوها به‌روز شد.</p></div>';
		}
	}

	echo '<h2>۱. ساخت صفحه‌ها و تنظیمات</h2><p>صفحه‌های ضروری (درباره ما، تماس، سوالات متداول، قوانین، حریم خصوصی، پیگیری سفارش، علاقه‌مندی‌ها، مقایسه و راهنمای سایز)، ارز تومان، حمل‌ونقل ایران و منوها را می‌سازد. اجرای دوباره چیزی را تکراری نمی‌سازد.</p><form method="post">';
	wp_nonce_field( 'nz_setup' );
	submit_button( 'اجرای راه‌اندازی', 'primary', 'nz_setup', false );
	echo '</form><hr><h2>۲. ورود محصولات از بسته کاتالوگ</h2><p>فایل nikzar-catalog.zip را انتخاب کنید. محصولاتی که کدشان قبلاً ثبت شده دوباره ساخته نمی‌شوند.</p>';
	echo '<form method="post" enctype="multipart/form-data">';
	wp_nonce_field( 'nz_catalog' );
	echo '<input type="file" name="nz_zip" accept=".zip" required> ';
	submit_button( 'بارگذاری و ورود محصولات', 'secondary', 'nz_catalog_upload', false );
	echo '<p class="description">حداکثر حجم آپلود هاست شما: ' . esc_html( size_format( wp_max_upload_size() ) ) . '</p></form></div>';
}
