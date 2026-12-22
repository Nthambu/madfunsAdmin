import {
  environment,
  init_environment
} from "./chunk-VEELAE4V.js";
import {
  HttpClient,
  init_http
} from "./chunk-BSF35KMR.js";
import {
  Injectable,
  __decorate,
  __esm,
  init_core,
  init_tslib_es6
} from "./chunk-VHSKRX2E.js";

// src/app/services/events-service.ts
var EventsService;
var init_events_service = __esm({
  "src/app/services/events-service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_environment();
    EventsService = class EventsService2 {
      http;
      baseUrl = environment.production ? "https://madfunsbackend-production.up.railway.app" : "http://localhost:3000";
      // private readonly baseUrl = environment.baseUrl;
      constructor(http) {
        this.http = http;
      }
      getEvents() {
        return this.http.get(`${this.baseUrl}/events`);
      }
      createEvent(payload) {
        return this.http.post(`${this.baseUrl}/events`, payload);
      }
      updateEvent(id, payload) {
        return this.http.patch(`${this.baseUrl}/events/${id}`, payload);
      }
      deleteEvent(id) {
        return this.http.delete(`${this.baseUrl}/events/${id}`);
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    EventsService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], EventsService);
  }
});

export {
  EventsService,
  init_events_service
};
//# sourceMappingURL=chunk-DUFGKMDP.js.map
