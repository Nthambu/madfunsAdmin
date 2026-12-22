import {
  Auth,
  init_auth
} from "./chunk-NHNLIFMW.js";
import {
  init_testing as init_testing2,
  provideHttpClientTesting
} from "./chunk-VQBOPKRJ.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-BSF35KMR.js";
import "./chunk-KQ552OZN.js";
import {
  TestBed,
  init_core,
  init_testing,
  provideZonelessChangeDetection
} from "./chunk-VHSKRX2E.js";

// src/app/services/auth.spec.ts
init_core();
init_testing();
init_http();
init_testing2();
init_auth();
describe("Auth", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(Auth);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-auth.spec.js.map
