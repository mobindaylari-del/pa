<?php
/**
 * Login: mobile + SMS code (primary) or mobile/email + password.
 *
 * @package nikzar
 * @version 9.9.0
 */
defined( 'ABSPATH' ) || exit;
$nz_otp = function_exists( 'nz_otp_enabled' ) && nz_otp_enabled();
do_action( 'woocommerce_before_customer_login_form' );
?>
<div class="nz-auth" id="customer_login">
	<div class="nz-auth-card">
		<h1>ورود یا ثبت‌نام</h1>
		<p class="nz-muted">با شماره موبایل وارد شوید؛ اگر حساب ندارید، خودکار ساخته می‌شود.</p>

		<?php if ( $nz_otp ) : ?>
			<div class="nz-tabs" role="tablist">
				<button type="button" role="tab" class="on" aria-selected="true" data-nz-tab="nz-otp">ورود با کد پیامکی</button>
				<button type="button" role="tab" aria-selected="false" data-nz-tab="nz-pass">ورود با رمز عبور</button>
			</div>

			<form class="nz-otp" id="nz-otp" data-redirect="<?php echo esc_attr( isset( $_GET['redirect_to'] ) ? esc_url_raw( wp_unslash( $_GET['redirect_to'] ) ) : '' ); // phpcs:ignore ?>" novalidate>
				<div class="nz-otp-step" data-step="1">
					<label for="nz-mobile">شماره موبایل</label>
					<input id="nz-mobile" name="mobile" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="09xxxxxxxxx" required>
					<label class="nz-check"><input type="checkbox" name="optin" value="1" checked> اطلاع از تخفیف‌ها با پیامک</label>
					<button class="nz-btn nz-btn-block" type="submit">دریافت کد ورود</button>
				</div>
				<div class="nz-otp-step" data-step="2" hidden>
					<p class="nz-otp-sent">کد ۵ رقمی به <b dir="ltr" class="nz-otp-to"></b> پیامک شد. <button type="button" class="nz-link" data-nz-otp-edit>ویرایش شماره</button></p>
					<label for="nz-code">کد تأیید</label>
					<input id="nz-code" name="code" type="text" inputmode="numeric" dir="ltr" autocomplete="one-time-code" maxlength="5" pattern="[0-9۰-۹]{5}" class="nz-code-input" required>
					<button class="nz-btn nz-btn-block" type="submit">تأیید و ورود</button>
					<button type="button" class="nz-link nz-otp-resend" disabled>ارسال دوباره کد <span></span></button>
				</div>
				<p class="nz-form-msg" role="alert"></p>
			</form>
		<?php endif; ?>

		<form class="woocommerce-form woocommerce-form-login login nz-pass" id="nz-pass" method="post" <?php echo $nz_otp ? 'hidden' : ''; ?>>
			<?php do_action( 'woocommerce_login_form_start' ); ?>
			<p class="form-row">
				<label for="username">موبایل یا ایمیل <span class="required">*</span></label>
				<input type="text" class="input-text" name="username" id="username" dir="ltr" autocomplete="username" value="<?php echo ( ! empty( $_POST['username'] ) && is_string( $_POST['username'] ) ) ? esc_attr( wp_unslash( $_POST['username'] ) ) : ''; // phpcs:ignore ?>" required>
			</p>
			<p class="form-row">
				<label for="password">رمز عبور <span class="required">*</span></label>
				<input class="input-text" type="password" name="password" id="password" dir="ltr" autocomplete="current-password" required>
			</p>
			<?php do_action( 'woocommerce_login_form' ); ?>
			<p class="form-row nz-pass-row">
				<label class="nz-check"><input name="rememberme" type="checkbox" id="rememberme" value="forever" checked> مرا به خاطر بسپار</label>
				<a href="<?php echo esc_url( wp_lostpassword_url() ); ?>">فراموشی رمز</a>
			</p>
			<?php wp_nonce_field( 'woocommerce-login', 'woocommerce-login-nonce' ); ?>
			<button type="submit" class="nz-btn nz-btn-block" name="login" value="ورود">ورود</button>
			<?php do_action( 'woocommerce_login_form_end' ); ?>
		</form>

		<?php if ( ! $nz_otp && 'yes' === get_option( 'woocommerce_enable_myaccount_registration' ) ) : ?>
			<details class="nz-register">
				<summary>حساب ندارید؟ ثبت‌نام</summary>
				<form method="post" class="woocommerce-form woocommerce-form-register register" <?php do_action( 'woocommerce_register_form_tag' ); ?>>
					<?php do_action( 'woocommerce_register_form_start' ); ?>
					<p class="form-row">
						<label for="reg_email">ایمیل <span class="required">*</span></label>
						<input type="email" class="input-text" name="email" id="reg_email" dir="ltr" autocomplete="email" required>
					</p>
					<?php if ( 'no' === get_option( 'woocommerce_registration_generate_password' ) ) : ?>
						<p class="form-row">
							<label for="reg_password">رمز عبور <span class="required">*</span></label>
							<input type="password" class="input-text" name="password" id="reg_password" dir="ltr" autocomplete="new-password" required>
						</p>
					<?php else : ?>
						<p class="nz-muted">لینک ساخت رمز عبور به ایمیل شما فرستاده می‌شود.</p>
					<?php endif; ?>
					<?php do_action( 'woocommerce_register_form' ); ?>
					<?php wp_nonce_field( 'woocommerce-register', 'woocommerce-register-nonce' ); ?>
					<button type="submit" class="nz-btn nz-btn-block" name="register" value="ثبت‌نام">ثبت‌نام</button>
					<?php do_action( 'woocommerce_register_form_end' ); ?>
				</form>
			</details>
		<?php endif; ?>
	</div>
	<ul class="nz-auth-perks">
		<li><?php echo nzt_icon( 'gift' ); // phpcs:ignore ?><span><b>امتیاز هدیه عضویت</b>و امتیاز از هر خرید در باشگاه مشتریان</span></li>
		<li><?php echo nzt_icon( 'truck' ); // phpcs:ignore ?><span><b>پیگیری سفارش‌ها</b>وضعیت و کد رهگیری پستی همه سفارش‌ها</span></li>
		<li><?php echo nzt_icon( 'heart' ); // phpcs:ignore ?><span><b>علاقه‌مندی‌ها</b>روی همه دستگاه‌هایتان</span></li>
	</ul>
</div>
<?php do_action( 'woocommerce_after_customer_login_form' ); ?>
