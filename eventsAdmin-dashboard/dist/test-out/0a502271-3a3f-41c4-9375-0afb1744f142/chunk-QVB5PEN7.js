import {
  environment,
  init_environment
} from "./chunk-LEHGL6LJ.js";
import {
  HttpClient,
  init_http
} from "./chunk-JYOC4WSL.js";
import {
  init_common,
  isPlatformBrowser
} from "./chunk-DAQRYCPG.js";
import {
  Injectable,
  PLATFORM_ID,
  __decorate,
  __esm,
  init_core,
  init_tslib_es6,
  inject,
  signal
} from "./chunk-32HRXKOX.js";

// src/app/services/auth.ts
var Auth;
var init_auth = __esm({
  "src/app/services/auth.ts"() {
    "use strict";
    init_tslib_es6();
    init_http();
    init_core();
    init_common();
    init_environment();
    Auth = class Auth2 {
      http;
      baseUrl = environment.baseUrl;
      platformId = inject(PLATFORM_ID);
      activeEmail = signal("");
      constructor(http) {
        this.http = http;
      }
      login(payload) {
        return this.http.post(`${this.baseUrl}/user/login`, payload);
      }
      verifyOtp(payload) {
        return this.http.post(`${this.baseUrl}/user/verify`, payload);
      }
      setToken(token) {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem("accessToken", token);
        }
      }
      getToken() {
        if (isPlatformBrowser(this.platformId)) {
          return localStorage.getItem("accessToken");
        }
        return null;
      }
      logout() {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.removeItem("accessToken");
        }
      }
      verifyEmail(payload) {
        return this.http.post(`${this.baseUrl}/user/verify/email`, payload);
      }
      updatePassword(payload) {
        return this.http.post(`${this.baseUrl}/user/update-password`, payload);
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    Auth = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], Auth);
  }
});

export {
  Auth,
  init_auth
};
//# sourceMappingURL=chunk-QVB5PEN7.js.map
