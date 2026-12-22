import {
  ReactFooterWrapperComponent,
  init_react_div_wrapper_component
} from "./chunk-EYS75VDB.js";
import {
  Auth,
  init_auth
} from "./chunk-NHNLIFMW.js";
import {
  FormBuilder,
  ReactiveFormsModule,
  ToastrService,
  Validators,
  init_animations2 as init_animations,
  init_forms,
  init_ngx_toastr,
  provideAnimations,
  provideToastr
} from "./chunk-JXUN3BBF.js";
import {
  Router,
  init_router,
  provideRouter
} from "./chunk-5SXFX53F.js";
import {
  init_testing as init_testing2,
  provideHttpClientTesting
} from "./chunk-VQBOPKRJ.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-BSF35KMR.js";
import "./chunk-UCBKKL57.js";
import "./chunk-KQ552OZN.js";
import {
  ChangeDetectionStrategy,
  Component,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  init_core,
  init_testing,
  init_tslib_es6,
  provideZonelessChangeDetection,
  signal
} from "./chunk-VHSKRX2E.js";

// angular:jit:template:src\app\components\reset-password\reset-password.html
var reset_password_default;
var init_reset_password = __esm({
  "angular:jit:template:src\\app\\components\\reset-password\\reset-password.html"() {
    reset_password_default = `<div class="login-screen d-flex align-items-center justify-content-center" style="background: #f8fafc">\r
  <div style="background-color: #ffffff; width: 360px; height: auto; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 4px 24px rgba(0,0,0,0.06); padding: 32px;">\r
\r
    <!-- Header -->\r
    <div style="text-align: center">\r
      <img alt="lock" src="/lock.png" style="width: 60px; height: 60px; object-fit: contain" />\r
    </div>\r
    <div style="margin-bottom: 24px; text-align: center">\r
      <div style="font-size: 17px; font-weight: 500; margin-bottom: 4px">Reset Password</div>\r
      <div style="font-size: 13px; color: #64748b">Madfuns Dashboard</div>\r
    </div>\r
\r
    <form [formGroup]="forgotPasswordForm">\r
\r
      <!-- Email field \u2014 always visible -->\r
      <div class="form-group" style="margin-bottom: 8px; padding: 0 10px">\r
        <label for="email" class="form-label" style="font-size: 12px; color: #64748b">Email</label>\r
        <input\r
          type="email"\r
          formControlName="email"\r
          class="form-control"\r
          placeholder="Enter your admin email"\r
          id="email"\r
        />\r
        @if (forgotPasswordForm.get('email')?.invalid && forgotPasswordForm.get('email')?.touched) {\r
          <div class="text-danger" style="font-size: 11px; margin-top: 4px">Enter a valid email address</div>\r
        }\r
      </div>\r
\r
        <div class="form-group" style="margin-bottom: 16px; padding: 0 10px">\r
          <label for="newPassword" class="form-label" style="font-size: 12px; color: #64748b">New Password</label>\r
          <input\r
            type="password"\r
            formControlName="newPassword"\r
            class="form-control input-style"\r
            placeholder="Create a new password"\r
            id="newPassword"\r
          />\r
        </div>\r
\r
        <div class="form-group" style="margin-bottom: 16px; padding: 0 10px">\r
          <label for="confirmPassword" class="form-label" style="font-size: 12px; color: #64748b">Confirm Password</label>\r
          <input\r
            type="password"\r
            formControlName="confirmPassword"\r
            class="form-control"\r
            placeholder="Confirm your new password"\r
            id="confirmPassword"\r
          />\r
        </div>\r
\r
        <div class="form-group" style="margin-bottom: 16px; padding: 0 10px">\r
          <label for="otp" class="form-label" style="font-size: 12px; color: #64748b">OTP Code</label>\r
          <input\r
            type="text"\r
            formControlName="otp"\r
            class="form-control"\r
            placeholder="One time password"\r
            id="otp"\r
          />\r
        </div>\r
\r
        <div style="padding: 0 10px; margin-bottom: 16px">\r
          <button\r
            type="button"\r
            class="btn btn-primary d-inline-flex justify-content-center align-items-center"\r
            style="background: #1a56db; width: 100%; height: 32px; font-size: 13px; font-weight: 500; gap: 6px;"\r
            (click)="updatePassword()"\r
          >Reset Password <i class="bi bi-arrow-right pt-1"></i>\r
          </button>\r
        </div>\r
\r
    </form>\r
\r
    <app-react-footer></app-react-footer>\r
  </div>\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\components\reset-password\reset-password.css
var reset_password_default2;
var init_reset_password2 = __esm({
  "angular:jit:style:src\\app\\components\\reset-password\\reset-password.css"() {
    reset_password_default2 = "/* src/app/components/reset-password/reset-password.css */\n.input-style {\n  color: red;\n}\n/*# sourceMappingURL=reset-password.css.map */\n";
  }
});

// src/app/components/reset-password/reset-password.ts
var ResetPassword;
var init_reset_password3 = __esm({
  "src/app/components/reset-password/reset-password.ts"() {
    "use strict";
    init_tslib_es6();
    init_reset_password();
    init_reset_password2();
    init_core();
    init_forms();
    init_react_div_wrapper_component();
    init_ngx_toastr();
    init_router();
    init_auth();
    ResetPassword = class ResetPassword2 {
      fb;
      toastService;
      router;
      authService;
      forgotPasswordForm;
      otpSent = signal(false);
      emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      constructor(fb, toastService, router, authService) {
        this.fb = fb;
        this.toastService = toastService;
        this.router = router;
        this.authService = authService;
      }
      ngOnInit() {
        this.initializeForm();
      }
      initializeForm() {
        this.forgotPasswordForm = this.fb.group({
          email: [this.authService.activeEmail(), [Validators.required, Validators.pattern(this.emailPattern)]],
          newPassword: ["", Validators.required],
          confirmPassword: ["", Validators.required],
          otp: ["", Validators.required]
        });
      }
      verifyEmailAndsendOtp() {
        this.forgotPasswordForm.markAllAsTouched();
        const email = this.forgotPasswordForm.get("email");
        if (email?.invalid) {
          this.toastService.error("Invalid Email!");
          return;
        }
        const payload = { email: email?.value };
        this.authService.verifyEmail(payload).subscribe({
          next: (res) => {
            this.toastService.success(res?.message ?? "OTP has been sent successfully!");
            this.otpSent.set(true);
          },
          error: (err) => {
            this.otpSent.set(false);
            this.toastService.error(err.error?.message ?? "Failed to verify email. Try again later!");
          }
        });
      }
      updatePassword() {
        this.forgotPasswordForm.markAllAsTouched();
        if (this.forgotPasswordForm.invalid) {
          this.toastService.error("", "Please fill the required fields");
        }
        const formValues = this.forgotPasswordForm.value;
        if (formValues.newPassword !== formValues.confirmPassword) {
          this.toastService.error("the passwords does not match!");
          return;
        }
        const payload = {
          email: formValues.email,
          password: formValues.newPassword,
          otp: formValues.otp
        };
        this.authService.updatePassword(payload).subscribe({
          next: (res) => {
            this.toastService.success(res?.message ?? "password updated successfully");
            this.routeToLogin();
          },
          error: (err) => {
            this.toastService.error(err.error.message || "failed to update password");
          }
        });
      }
      routeToLogin() {
        this.router.navigate(["/login"]);
      }
      static ctorParameters = () => [
        { type: FormBuilder },
        { type: ToastrService },
        { type: Router },
        { type: Auth }
      ];
    };
    ResetPassword = __decorate([
      Component({
        selector: "app-reset-password",
        imports: [ReactiveFormsModule, ReactFooterWrapperComponent],
        template: reset_password_default,
        changeDetection: ChangeDetectionStrategy.OnPush,
        styles: [reset_password_default2]
      })
    ], ResetPassword);
  }
});

// src/app/components/reset-password/reset-password.spec.ts
var require_reset_password_spec = __commonJS({
  "src/app/components/reset-password/reset-password.spec.ts"(exports) {
    init_core();
    init_testing();
    init_http();
    init_testing2();
    init_router();
    init_ngx_toastr();
    init_animations();
    init_reset_password3();
    describe("ResetPassword", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [ResetPassword],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideRouter([]),
            provideAnimations(),
            provideToastr()
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(ResetPassword);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_reset_password_spec();
//# sourceMappingURL=spec-reset-password.spec.js.map
