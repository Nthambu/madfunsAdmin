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
  Component,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  init_core,
  init_testing,
  init_tslib_es6,
  provideZonelessChangeDetection
} from "./chunk-VHSKRX2E.js";

// angular:jit:template:src\app\components\forgot-password\forgot-password.html
var forgot_password_default;
var init_forgot_password = __esm({
  "angular:jit:template:src\\app\\components\\forgot-password\\forgot-password.html"() {
    forgot_password_default = `<div class="login-screen d-flex align-items-center justify-content-center" style="background: #f8fafc">\r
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
      <!-- Back to login link -->\r
      <div class="d-flex justify-content-end" style="padding: 0 10px; margin-bottom: 16px">\r
        <button type="button" class="btn btn-link text-danger text-decoration-none" style="font-size: 12px;" (click)="routeToLogin()">\r
          Remembered your password?\r
        </button>\r
      </div>\r
       <div style="padding: 0 10px; margin-bottom: 16px">\r
          <button\r
            type="button"\r
            class="btn btn-primary d-inline-flex justify-content-center align-items-center"\r
            style="background: #1a56db; width: 100%; height: 32px; font-size: 13px; font-weight: 500; gap: 6px;"\r
            (click)="updatePassword()"\r
          >\r
           Send OTP <i class="bi bi-arrow-right pt-1"></i>\r
          </button>\r
        </div>\r
    </form>\r
\r
    <app-react-footer></app-react-footer>\r
  </div>\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\components\forgot-password\forgot-password.css
var forgot_password_default2;
var init_forgot_password2 = __esm({
  "angular:jit:style:src\\app\\components\\forgot-password\\forgot-password.css"() {
    forgot_password_default2 = "/* src/app/components/forgot-password/forgot-password.css */\n/*# sourceMappingURL=forgot-password.css.map */\n";
  }
});

// src/app/components/forgot-password/forgot-password.ts
var ForgotPassword;
var init_forgot_password3 = __esm({
  "src/app/components/forgot-password/forgot-password.ts"() {
    "use strict";
    init_tslib_es6();
    init_forgot_password();
    init_forgot_password2();
    init_core();
    init_react_div_wrapper_component();
    init_forms();
    init_ngx_toastr();
    init_auth();
    init_router();
    ForgotPassword = class ForgotPassword2 {
      fb;
      toastService;
      router;
      authService;
      emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      otpSent = false;
      forgotPasswordForm;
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
          email: ["", [Validators.required, Validators.pattern(this.emailPattern)]]
        });
      }
      verifyEmailAndsendOtp() {
        const formValues = this.forgotPasswordForm.value;
        const email = formValues.email;
        const payload = { email };
        this.authService.verifyEmail(payload).subscribe({
          next: (res) => __async(this, null, function* () {
            this.otpSent = true;
            this.toastService.success(res?.message ?? "OTP has been sent successfully!");
            yield this.router.navigate(["/reset-password"]);
            this.authService.activeEmail.set(email);
          }),
          error: (err) => {
            this.otpSent = false;
            this.toastService.error(err.error?.message ?? "Failed to verify email. Try again later!");
          }
        });
      }
      routeToLogin() {
        this.router.navigate(["/login"]);
      }
      updatePassword() {
        this.forgotPasswordForm.markAllAsTouched();
        if (this.forgotPasswordForm.invalid) {
          this.toastService.error("Please fill all required fields correctly!");
          return;
        }
        this.verifyEmailAndsendOtp();
      }
      static ctorParameters = () => [
        { type: FormBuilder },
        { type: ToastrService },
        { type: Router },
        { type: Auth }
      ];
    };
    ForgotPassword = __decorate([
      Component({
        selector: "app-forgot-password",
        imports: [ReactFooterWrapperComponent, ReactiveFormsModule],
        template: forgot_password_default,
        styles: [forgot_password_default2]
      })
    ], ForgotPassword);
  }
});

// src/app/components/forgot-password/forgot-password.spec.ts
var require_forgot_password_spec = __commonJS({
  "src/app/components/forgot-password/forgot-password.spec.ts"(exports) {
    init_core();
    init_testing();
    init_http();
    init_testing2();
    init_router();
    init_ngx_toastr();
    init_animations();
    init_forgot_password3();
    describe("ForgotPassword", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [ForgotPassword],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideRouter([]),
            provideAnimations(),
            provideToastr()
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(ForgotPassword);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_forgot_password_spec();
//# sourceMappingURL=spec-forgot-password.spec.js.map
