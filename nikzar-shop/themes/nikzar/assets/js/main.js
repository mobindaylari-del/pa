/* Nikzar theme script (jQuery is loaded by WooCommerce). */
(function ($) {
	'use strict';
	var NZ = window.NZ || {};
	var fa = function (s) { return String(s).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };
	var en = function (s) { return String(s || '').replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); };
	var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
	var api = function (path, opt) {
		opt = opt || {};
		return fetch(NZ.rest + path, {
			method: opt.method || 'GET',
			credentials: 'same-origin',
			headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': NZ.nonce },
			body: opt.body ? JSON.stringify(opt.body) : undefined
		}).then(function (r) {
			return r.json().catch(function () { return {}; }).then(function (j) {
				if (!r.ok) { var e = new Error(j.message || 'خطا در ارتباط؛ دوباره تلاش کنید.'); e.data = j; throw e; }
				return j;
			});
		});
	};

	/* Toast */
	var $toast = $('.nz-toast'), toastT;
	function toast(msg, link) {
		$toast.html(esc(msg) + (link ? ' <a href="' + esc(link.url) + '">' + esc(link.text) + '</a>' : '')).addClass('show');
		clearTimeout(toastT);
		toastT = setTimeout(function () { $toast.removeClass('show'); }, 3200);
	}
	window.nzToast = toast;

	/* Drawers */
	var $scrim = $('.nz-scrim'), lastFocus;
	function openDrawer(id) {
		var $d = $('#' + id);
		if (!$d.length) { return; }
		closeDrawers();
		lastFocus = document.activeElement;
		$d.prop('hidden', false);
		$scrim.prop('hidden', false);
		requestAnimationFrame(function () { $d.addClass('open'); $scrim.addClass('open'); });
		$('body').addClass('nz-lock');
		setTimeout(function () { $d.find('button,a').first().trigger('focus'); }, 50);
	}
	function closeDrawers() {
		var $o = $('.nz-drawer.open, .nz-filters.open');
		if (!$o.length) { return; }
		$o.removeClass('open');
		$scrim.removeClass('open');
		$('body').removeClass('nz-lock');
		setTimeout(function () { $('.nz-drawer').not('.open').prop('hidden', true); if (!$('.open').length) { $scrim.prop('hidden', true); } }, 300);
		if (lastFocus) { lastFocus.focus(); }
	}
	$(document).on('click', '[data-nz-open]', function (e) { e.preventDefault(); openDrawer($(this).data('nz-open')); });
	$(document).on('click', '[data-nz-close]', closeDrawers);
	$(document).on('keydown', function (e) { if (e.key === 'Escape') { closeDrawers(); $('.nz-search-pop').prop('hidden', true); } });
	$(document).on('click', '[data-nz-filters]', function () {
		var $f = $('#nz-filters');
		if ($f.hasClass('open')) { closeDrawers(); return; }
		lastFocus = this;
		$f.addClass('open'); $scrim.prop('hidden', false); requestAnimationFrame(function () { $scrim.addClass('open'); }); $('body').addClass('nz-lock');
	});

	/* Open mini cart after AJAX add to cart */
	$(document.body).on('added_to_cart', function (e, frag, hash, $btn) {
		if ($btn && $btn.length) { $btn.addClass('added'); }
		openDrawer('nz-drawer-cart');
	});

	/* Sticky header shadow */
	var $hdr = $('#nz-header');
	$(window).on('scroll', function () { $hdr.toggleClass('stuck', window.scrollY > 10); }).trigger('scroll');

	/* Mobile search toggle */
	$('[data-nz-search]').on('click', function () {
		$hdr.toggleClass('search-on');
		if ($hdr.hasClass('search-on')) { $('#nz-s').trigger('focus'); }
	});

	/* Live search */
	var $s = $('#nz-s'), $pop = $('#nz-search-pop'), sT, sCtl, sIdx = -1;
	function hl(text, q) {
		var t = esc(text), w = esc(q).trim();
		if (!w) { return t; }
		var i = t.indexOf(w);
		return i < 0 ? t : t.slice(0, i) + '<mark>' + t.slice(i, i + w.length) + '</mark>' + t.slice(i + w.length);
	}
	$s.on('input', function () {
		var q = $s.val().trim();
		clearTimeout(sT);
		if (q.length < 2) { $pop.prop('hidden', true).empty(); return; }
		sT = setTimeout(function () {
			if (sCtl) { sCtl.abort(); }
			sCtl = 'AbortController' in window ? new AbortController() : null;
			fetch(NZ.rest + 'search?q=' + encodeURIComponent(q), { signal: sCtl ? sCtl.signal : undefined, credentials: 'same-origin' })
				.then(function (r) { return r.json(); })
				.then(function (d) {
					var h = '';
					if (d.cats && d.cats.length) {
						h += '<div class="nz-sp-cats">' + d.cats.map(function (c) { return '<a class="nz-chip" href="' + esc(c.url) + '">' + esc(c.name) + '</a>'; }).join('') + '</div>';
					}
					(d.products || []).forEach(function (p) {
						h += '<a class="nz-sp-item" role="option" href="' + esc(p.url) + '">' + (p.img ? '<img src="' + esc(p.img) + '" alt="" loading="lazy">' : '') + '<span><b>' + hl(p.name, q) + '</b><small>' + (p.stock ? esc(p.price) : 'ناموجود') + '</small></span></a>';
					});
					if (!h) { h = '<div class="nz-sp-empty">نتیجه‌ای برای «' + esc(q) + '» پیدا نشد.</div>'; }
					else if (d.all) { h += '<a class="nz-sp-all" href="' + esc(d.all) + '">نمایش همه نتایج</a>'; }
					sIdx = -1;
					$pop.html(h).prop('hidden', false);
				}).catch(function () {});
		}, 220);
	}).on('keydown', function (e) {
		var $it = $pop.find('.nz-sp-item');
		if (!$it.length || $pop.prop('hidden')) { return; }
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			sIdx = (sIdx + (e.key === 'ArrowDown' ? 1 : -1) + $it.length) % $it.length;
			$it.removeClass('on').eq(sIdx).addClass('on');
		} else if (e.key === 'Enter' && sIdx > -1) {
			e.preventDefault();
			location.href = $it.eq(sIdx).attr('href');
		}
	});
	$(document).on('click', function (e) { if (!$(e.target).closest('.nz-search').length) { $pop.prop('hidden', true); } });
	$s.on('focus', function () { if ($pop.children().length) { $pop.prop('hidden', false); } });

	/* Wishlist / compare */
	var lists = { wishlist: (NZ.wishlist || []).map(Number), compare: (NZ.compare || []).map(Number) };
	function paintLists() {
		$('[data-nz-list]').each(function () {
			var $b = $(this), on = lists[$b.data('nz-list')].indexOf(Number($b.data('id'))) > -1;
			$b.toggleClass('on', on).attr('aria-pressed', on ? 'true' : 'false');
		});
		$.each(lists, function (k, v) { $('[data-nz-count="' + k + '"]').text(v.length ? fa(v.length) : '').attr('data-n', v.length); });
	}
	paintLists();
	$(document).on('click', '[data-nz-list]', function (e) {
		e.preventDefault();
		var $b = $(this), type = $b.data('nz-list');
		if ($b.data('busy')) { return; }
		$b.data('busy', 1);
		api('list/' + type, { method: 'POST', body: { id: $b.data('id') } }).then(function (r) {
			lists[type] = (r.ids || []).map(Number);
			paintLists();
			if ($b.hasClass('nz-cmp-remove')) { location.reload(); return; }
			toast(r.message || '', r.active ? { url: r.url, text: type === 'compare' ? 'مقایسه' : 'مشاهده' } : null);
		}).catch(function (err) { toast(err.message); }).then(function () { $b.data('busy', 0); });
	});

	/* Share */
	$(document).on('click', '[data-nz-share]', function () {
		var url = $(this).data('nz-share'), title = $(this).data('title');
		if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
		if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { toast('لینک محصول کپی شد'); }); }
	});

	/* Notify me (stock / sale) */
	$(document).on('submit', '.nz-alert-form', function (e) {
		e.preventDefault();
		var $f = $(this), $m = $f.find('.nz-alert-msg').removeClass('err');
		api('alert', { method: 'POST', body: { product: $f.data('product'), kind: $f.data('kind'), mobile: en($f.find('[name=mobile]').val()) } })
			.then(function (r) { $m.text(r.message); $f.find('input,button').prop('disabled', true); })
			.catch(function (err) { $m.addClass('err').text(err.message); });
	});

	/* Modals */
	$(document).on('click', '[data-nz-modal]', function () {
		var d = document.getElementById($(this).data('nz-modal'));
		if (d && d.showModal) { d.showModal(); }
	});
	$(document).on('click', 'dialog.nz-modal', function (e) { if (e.target === this) { this.close(); } });

	/* Quantity +/- */
	function qtyButtons(ctx) {
		$('.quantity', ctx).each(function () {
			var $q = $(this), $in = $q.find('.qty');
			if ($q.data('nz') || !$in.length || $in.attr('type') === 'hidden') { return; }
			$q.data('nz', 1);
			$q.prepend('<button type="button" class="nz-qty-btn" data-d="1" aria-label="افزایش">+</button>').append('<button type="button" class="nz-qty-btn" data-d="-1" aria-label="کاهش">−</button>');
		});
	}
	qtyButtons(document);
	$(document.body).on('updated_cart_totals updated_wc_div', function () { qtyButtons(document); });
	$(document).on('click', '.nz-qty-btn', function () {
		var $in = $(this).siblings('.qty'), v = parseFloat($in.val()) || 0, step = parseFloat($in.attr('step')) || 1,
			min = parseFloat($in.attr('min')) || 0, max = parseFloat($in.attr('max')) || Infinity;
		v = Math.min(max, Math.max(min, v + step * $(this).data('d')));
		$in.val(v).trigger('change');
		$('[name=update_cart]').prop('disabled', false);
	});

	/* Variation swatches (size buttons replacing the select) */
	function swatches($form) {
		$form.find('.variations select').each(function () {
			var $sel = $(this), $w = $sel.siblings('.nz-swatches');
			if (!$w.length) { $w = $('<div class="nz-swatches" role="radiogroup"></div>').insertBefore($sel); }
			var h = '';
			$sel.find('option').each(function () {
				if (!this.value) { return; }
				h += '<button type="button" role="radio" data-v="' + esc(this.value) + '" class="' + (this.value === $sel.val() ? 'on' : '') + '" aria-checked="' + (this.value === $sel.val()) + '"' + ($(this).is(':disabled') ? ' disabled' : '') + '>' + esc(fa($(this).text())) + '</button>';
			});
			$w.html(h);
		});
	}
	$('.variations_form').each(function () {
		var $f = $(this);
		swatches($f);
		$f.on('woocommerce_update_variation_values reset_data', function () { setTimeout(function () { swatches($f); }, 0); });
		$f.on('click', '.nz-swatches button', function () {
			var $sel = $(this).parent().siblings('select');
			$sel.val($sel.val() === String($(this).data('v')) ? '' : $(this).data('v')).trigger('change');
			swatches($f);
		});
	});

	/* Mobile sticky buy bar: shown while the add-to-cart form is off screen (no layout change). */
	var cartForm = document.querySelector('.single-product .summary form.cart');
	if (cartForm && 'IntersectionObserver' in window) {
		var $bar = $('<div class="nz-buybar" aria-hidden="true"><span class="nz-buybar-p"></span><button type="button" class="nz-btn nz-btn-gold" tabindex="-1">' + ($(cartForm).hasClass('variations_form') ? 'انتخاب سایز و خرید' : 'افزودن به سبد') + '</button></div>').appendTo('body');
		$bar.find('.nz-buybar-p').html($('.summary > .price').first().html() || '');
		$bar.on('click', 'button', function () { cartForm.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
		new IntersectionObserver(function (es) {
			$bar.toggleClass('show', !es[0].isIntersecting && es[0].boundingClientRect.top < 0);
		}).observe(cartForm);
	}

	/* Product tabs / review link scroll */
	$('.woocommerce-review-link').on('click', function () { setTimeout(function () { var t = document.getElementById('tab-reviews'); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 50); });

	/* Shop filters */
	$('.nz-price-quick button').on('click', function () {
		var $f = $(this).closest('form');
		$f.find('[name=min_price]').val($(this).data('min'));
		$f.find('[name=max_price]').val($(this).data('max'));
		$f.trigger('submit');
	});
	$('.nz-size-pills button').on('click', function () {
		$(this).toggleClass('on').attr('aria-pressed', $(this).hasClass('on'));
		var $f = $(this).closest('form'), v = $f.find('.nz-size-pills .on').map(function () { return $(this).data('size'); }).get();
		$f.find('[name=filter_size]').val(v.join(','));
	});
	$('.nz-filter-form').on('submit', function () {
		$(this).find('[data-nz-money]').each(function () { this.value = en(this.value).replace(/\D/g, ''); });
		$(this).find('input').each(function () { if (!this.value && this.type !== 'checkbox') { this.disabled = true; } });
	});
	$('[data-nz-money]').on('input', function () {
		var v = en(this.value).replace(/\D/g, '');
		this.value = v ? fa(Number(v).toLocaleString('en-US')).replace(/,/g, '٬') : '';
	}).trigger('input');

	/* Club points toggle (cart / checkout) */
	$(document).on('change', '#nz-use-points', function () {
		var $c = $(this);
		$c.prop('disabled', true);
		$.post(NZ.ajax, { action: 'nz_points_toggle', nonce: $c.data('nonce'), use: $c.is(':checked') ? 1 : 0 }).always(function () {
			if ($('form.checkout').length) { $(document.body).trigger('update_checkout'); }
			else { $('[name=update_cart]').prop('disabled', false).trigger('click'); }
		});
	});

	/* Mobile numbers: accept Persian digits */
	$(document).on('blur', 'input[type=tel], #billing_phone', function () { this.value = en(this.value).replace(/[^\d+]/g, ''); });

	/* Login tabs */
	$('[data-nz-tab]').on('click', function () {
		var id = $(this).data('nz-tab');
		$('[data-nz-tab]').removeClass('on').attr('aria-selected', 'false');
		$(this).addClass('on').attr('aria-selected', 'true');
		$('#nz-otp, #nz-pass').prop('hidden', true);
		$('#' + id).prop('hidden', false).find('input:visible').first().trigger('focus');
	});

	/* OTP login */
	var $otp = $('#nz-otp');
	if ($otp.length) {
		var step = 1, mobile = '', timer, $msg = $otp.find('.nz-form-msg'), $resend = $otp.find('.nz-otp-resend');
		var countdown = function (sec) {
			clearInterval(timer);
			$resend.prop('disabled', true);
			var tick = function () {
				$resend.find('span').text(sec > 0 ? '(' + fa(Math.floor(sec / 60)) + ':' + fa(('0' + sec % 60).slice(-2)) + ')' : '');
				if (sec-- <= 0) { clearInterval(timer); $resend.prop('disabled', false); }
			};
			tick();
			timer = setInterval(tick, 1000);
		};
		var show = function (n) {
			step = n;
			$otp.find('[data-step]').prop('hidden', true).filter('[data-step=' + n + ']').prop('hidden', false);
			$otp.find('[data-step=' + n + '] input').first().trigger('focus');
		};
		var busy = function (on) { $otp.find('button[type=submit]').prop('disabled', on).toggleClass('loading', on); };
		var send = function () {
			$msg.removeClass('ok').text('');
			busy(true);
			return api('otp/send', { method: 'POST', body: { mobile: mobile } }).then(function (r) {
				$otp.find('.nz-otp-to').text(mobile);
				show(2);
				countdown(r.wait || 90);
			}).catch(function (err) { $msg.text(err.message); }).then(function () { busy(false); });
		};
		$otp.on('submit', function (e) {
			e.preventDefault();
			if (step === 1) {
				mobile = en($otp.find('[name=mobile]').val()).replace(/\D/g, '');
				if (/^9\d{9}$/.test(mobile)) { mobile = '0' + mobile; }
				if (/^989\d{9}$/.test(mobile)) { mobile = '0' + mobile.slice(2); }
				if (!/^09\d{9}$/.test(mobile)) { $msg.text('شماره موبایل را درست وارد کنید (مثل ۰۹۱۲۱۲۳۴۵۶۷).'); return; }
				send();
			} else {
				var code = en($otp.find('[name=code]').val()).replace(/\D/g, '');
				if (code.length !== 5) { $msg.text('کد ۵ رقمی را وارد کنید.'); return; }
				busy(true);
				api('otp/verify', { method: 'POST', body: { mobile: mobile, code: code, optin: $otp.find('[name=optin]').is(':checked') ? 1 : 0, redirect: $otp.data('redirect') || '' } })
					.then(function (r) { $msg.addClass('ok').text(r.new ? 'حساب شما ساخته شد؛ خوش آمدید!' : 'خوش آمدید!'); location.href = r.redirect || NZ.account; })
					.catch(function (err) { $msg.text(err.message); busy(false); });
			}
		});
		$otp.find('[name=code]').on('input', function () {
			this.value = en(this.value).replace(/\D/g, '').slice(0, 5);
			if (this.value.length === 5) { $otp.trigger('submit'); }
		});
		$resend.on('click', send);
		$otp.find('[data-nz-otp-edit]').on('click', function () { clearInterval(timer); show(1); });
	}

	/* Hero slider */
	var $slides = $('.nz-slide'), $dots = $('.nz-dots button'), cur = 0, sl;
	function go(i) {
		cur = (i + $slides.length) % $slides.length;
		$slides.removeClass('on').eq(cur).addClass('on');
		$dots.removeClass('on').eq(cur).addClass('on');
	}
	if ($slides.length > 1) {
		var play = function () { clearInterval(sl); sl = setInterval(function () { go(cur + 1); }, 6000); };
		$dots.each(function (i) { $(this).on('click', function () { go(i); play(); }); });
		$('.nz-slider').on('mouseenter', function () { clearInterval(sl); }).on('mouseleave', play);
		play();
	}

	/* Reveal on scroll */
	if ('IntersectionObserver' in window) {
		var io = new IntersectionObserver(function (es) {
			es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
		}, { rootMargin: '0px 0px -60px 0px' });
		document.querySelectorAll('.nz-reveal').forEach(function (el) { io.observe(el); });
	} else {
		$('.nz-reveal').addClass('in');
	}
})(jQuery);
