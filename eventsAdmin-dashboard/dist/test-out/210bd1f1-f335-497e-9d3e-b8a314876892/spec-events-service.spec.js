import {
  EventsService,
  init_events_service
} from "./chunk-C6U2FFPX.js";
import {
  init_testing as init_testing2,
  provideHttpClientTesting
} from "./chunk-VQBOPKRJ.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-BSF35KMR.js";
import {
  TestBed,
  init_core,
  init_testing,
  provideZonelessChangeDetection
} from "./chunk-VHSKRX2E.js";

// src/app/services/events-service.spec.ts
init_core();
init_testing();
init_http();
init_testing2();
init_events_service();
describe("EventsService", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(EventsService);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-events-service.spec.js.map
