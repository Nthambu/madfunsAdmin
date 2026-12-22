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
import {
  CommonModule,
  NgIf,
  init_common
} from "./chunk-KQ552OZN.js";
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

// angular:jit:template:src\app\components\login\login.html
var login_default;
var init_login = __esm({
  "angular:jit:template:src\\app\\components\\login\\login.html"() {
    login_default = '<div\r\n  class="login-screen d-flex align-items-center justify-content-center"\r\n  style="background: #f8fafc"\r\n>\r\n  <div\r\n    style="\r\n      background-color: #ffffff;\r\n      width: 360px;\r\n      height: auto;\r\n      border-radius: 16px;\r\n      border: 1px solid #e2e8f0;\r\n      box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);\r\n      padding: 32px;\r\n    "\r\n  >\r\n    <div style="text-align: center">\r\n      <img alt="lock" src="/lock.png" style="width: 60px; height: 60px; object-fit: contain" />\r\n    </div>\r\n    <div style="margin-bottom: 24px; text-align: center">\r\n      <div class="" style="font-size: 17px; font-weight: 500; margin-bottom: 4px">Admin login</div>\r\n      <div style="font-family: 13px; color: #64748b">EventHub dashboard</div>\r\n    </div>\r\n    <form [formGroup]="signInForm">\r\n      <div class="form-group" style="margin-bottom: 16px; padding: 0 10px">\r\n        <label for="email" class="form-label" style="font-size: 12px; color: #64748b"\r\n          >Email</label\r\n        >\r\n        <input\r\n          type="text"\r\n          formControlName="email"\r\n          class="form-control"\r\n          placeholder="Enter your admin email"\r\n          id="email"\r\n        />\r\n      </div>\r\n      <!-- @if(!isOtpRequired){ -->\r\n      <div *ngIf="!isOtpRequired && !forgotPassword" class="form-group" style="margin-bottom: 16px; padding: 0 10px">\r\n        <label for="password" class="form-label" style="font-size: 12px; color: #64748b"\r\n          >Password</label\r\n        >\r\n        <input\r\n          type="password"\r\n          formControlName="password"\r\n          class="form-control"\r\n          placeholder="Enter your admin password"\r\n          id="password"\r\n        />\r\n      </div>\r\n      <!-- only shown when updating a new password -->\r\n         <div *ngIf="forgotPassword && !isOtpRequired" class="form-group" style="margin-bottom: 16px; padding: 0 10px">\r\n        <label for="newPassword" class="form-label" style="font-size: 12px; color: #64748b"\r\n          >New Password</label\r\n        >\r\n        <input\r\n          type="password"\r\n          formControlName="newPassword"\r\n          class="form-control"\r\n          placeholder="create a new password"\r\n          id="newPassword"\r\n        />\r\n      </div>\r\n      <!-- only shown when updating a new password -->\r\n         <div *ngIf="forgotPassword && !isOtpRequired" class="form-group" style="margin-bottom: 16px; padding: 0 10px">\r\n        <label for="confirmPassword" class="form-label" style="font-size: 12px; color: #64748b"\r\n          >Confirm Password</label\r\n        >\r\n        <input\r\n          type="password"\r\n          formControlName="confirmPassword"\r\n          class="form-control"\r\n          placeholder="confirm your new password"\r\n          id="confirmPassword"\r\n        />\r\n      </div>\r\n      <div class="form-group" style="margin-bottom: 16px; padding: 0 10px; text-align: right;position: relative;top: -10px">\r\n        <button type="button" class="btn btn-link" style="font-size: 12px; color: #1a56db" (click)="onForgotPassword()">\r\n          Forgot password?\r\n        </button>\r\n      </div>\r\n    <!-- } -->\r\n      <!-- @if(isOtpRequired){ -->\r\n  <div *ngIf="isOtpRequired || forgotPassword" class="form-group" style="margin-bottom: 16px; padding: 0 10px">\r\n        <label for="otp" class="form-label" style="font-size: 12px; color: #64748b"\r\n          >Otp Code</label\r\n        >\r\n        <input\r\n          type="text"\r\n          formControlName="otp"\r\n          class="form-control"\r\n          placeholder="One time password"\r\n          id="otp"\r\n        />\r\n      </div>\r\n    <!-- } -->\r\n      <div class="form-group" style="margin-bottom: 16px; padding: 0 10px">\r\n      <button\r\n        type="submit"\r\n        class="btn btn-primary justify-content-center align-items-center"\r\n        style="\r\n          background: #1a56db;\r\n          padding: 10px;\r\n          width: 100%;\r\n          height: 32px;\r\n          font-size: 13px;\r\n          font-weight: 500;\r\n          align-items: center;\r\n          transition: all 0.15s;\r\n          gap: 6px;\r\n          display: inline-flex;\r\n          position: relative;\r\n        "\r\n        (click)="onLogin()"\r\n      >\r\n        Submit<i class="bi bi-arrow-right pt-1"></i>\r\n      </button>\r\n      </div>\r\n    </form>\r\n     <app-react-footer>\r\n  </app-react-footer>\r\n  </div>\r\n</div>\r\n';
  }
});

// angular:jit:style:src\app\components\login\login.css
var login_default2;
var init_login2 = __esm({
  "angular:jit:style:src\\app\\components\\login\\login.css"() {
    login_default2 = "/* src/app/components/login/login.css */\n.login-screen {\n  background: #f8fafc;\n}\n@media screen and (min-width: 768px) {\n  .login-screen {\n    min-height: 100vh;\n  }\n}\n/*# sourceMappingURL=login.css.map */\n";
  }
});

// src/app/components/login/login.ts
var Login;
var init_login3 = __esm({
  "src/app/components/login/login.ts"() {
    "use strict";
    init_tslib_es6();
    init_login();
    init_login2();
    init_core();
    init_forms();
    init_ngx_toastr();
    init_auth();
    init_router();
    init_common();
    init_react_div_wrapper_component();
    Login = class Login2 {
      fb;
      toastService;
      authService;
      router;
      signInForm;
      isOtpRequired = false;
      forgotPassword = false;
      forgotPasswordForm;
      isEmailRequired = false;
      constructor(fb, toastService, authService, router) {
        this.fb = fb;
        this.toastService = toastService;
        this.authService = authService;
        this.router = router;
      }
      ngOnInit() {
        this.initializeForm();
      }
      initializeForm() {
        this.signInForm = this.fb.group({
          email: ["", Validators.required],
          password: ["", Validators.required],
          otp: [""],
          newPassword: [""],
          confirmPassword: [""]
        });
        this.forgotPasswordForm = this.fb.group({
          email: ["", Validators.required],
          password: ["", Validators.required],
          otp: [""],
          newPassword: [""],
          confirmPassword: [""]
        });
      }
      onLogin() {
        if (this.isOtpRequired === false) {
          this.login();
        } else {
          this.verifyandRedirect();
        }
      }
      login() {
        if (this.signInForm.invalid) {
          this.toastService.error("Please fill out all required fields!");
        }
        const formValues = this.signInForm.value;
        const payload = {
          email: formValues.email,
          password: formValues.password
        };
        this.authService.login(payload).subscribe({
          next: (res) => {
            this.toastService.success(res?.message || "please enter the Otp sent to your email!");
            this.isOtpRequired = true;
            this.signInForm.get("otp")?.setValidators(Validators.required);
            this.signInForm.get("otp")?.updateValueAndValidity();
          },
          error: (err) => {
            this.toastService.error(err.error.message);
            this.isOtpRequired = false;
          }
        });
      }
      verifyandRedirect() {
        const formValues = this.signInForm.value;
        const payload = {
          email: formValues.email,
          otp: formValues.otp
        };
        this.authService.verifyOtp(payload).subscribe({
          next: (res) => {
            this.authService.setToken(res?.accessToken);
            this.toastService.success("Success!", "redirecting to homepage");
            this.isOtpRequired = false;
            this.signInForm.get("otp")?.clearValidators();
            this.signInForm.get("otp")?.updateValueAndValidity();
            this.router.navigate(["/dashboard"]);
          },
          error: (err) => {
            this.toastService.error(err.error?.message);
            this.isOtpRequired = true;
          }
        });
      }
      onForgotPassword() {
        this.router.navigate(["/forgot-password"]);
      }
      static ctorParameters = () => [
        { type: FormBuilder },
        { type: ToastrService },
        { type: Auth },
        { type: Router }
      ];
    };
    Login = __decorate([
      Component({
        selector: "app-login",
        imports: [ReactiveFormsModule, CommonModule, NgIf, ReactFooterWrapperComponent],
        template: login_default,
        styles: [login_default2]
      })
    ], Login);
  }
});

// src/app/components/login/login.spec.ts
var require_login_spec = __commonJS({
  "src/app/components/login/login.spec.ts"(exports) {
    init_core();
    init_testing();
    init_http();
    init_testing2();
    init_router();
    init_ngx_toastr();
    init_animations();
    init_login3();
    describe("Login", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [Login],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideRouter([]),
            provideAnimations(),
            provideToastr()
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(Login);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_login_spec();
//# sourceMappingURL=spec-login.spec.js.map
