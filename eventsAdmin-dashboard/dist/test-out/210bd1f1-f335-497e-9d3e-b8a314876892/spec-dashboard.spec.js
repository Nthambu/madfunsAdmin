import {
  EventsService,
  init_events_service
} from "./chunk-C6U2FFPX.js";
import {
  FormsModule,
  ReactiveFormsModule,
  ToastrService,
  animate,
  animation,
  init_animations,
  init_animations2,
  init_forms,
  init_ngx_toastr,
  provideAnimations,
  provideToastr,
  style,
  transition,
  trigger,
  useAnimation
} from "./chunk-JXUN3BBF.js";
import {
  ActivatedRoute,
  init_router,
  provideRouter
} from "./chunk-5SXFX53F.js";
import {
  environment,
  init_environment,
  init_testing as init_testing2,
  provideHttpClientTesting
} from "./chunk-VQBOPKRJ.js";
import {
  HttpClient,
  init_http,
  provideHttpClient
} from "./chunk-BSF35KMR.js";
import "./chunk-UCBKKL57.js";
import {
  CommonModule,
  DatePipe,
  NgClass,
  NgIf,
  NgStyle,
  NgTemplateOutlet,
  init_common,
  isPlatformBrowser,
  isPlatformServer
} from "./chunk-KQ552OZN.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  DOCUMENT,
  Directive,
  ElementRef,
  EventEmitter,
  FactoryTarget,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Output,
  PLATFORM_ID,
  Renderer2,
  Subject,
  TemplateRef,
  TestBed,
  ViewChild,
  ViewEncapsulation,
  __async,
  __commonJS,
  __decorate,
  __esm,
  __objRest,
  __spreadProps,
  __spreadValues,
  booleanAttribute,
  computed,
  contentChild,
  core_exports,
  effect,
  forwardRef,
  init_core,
  init_esm,
  init_testing,
  init_tslib_es6,
  inject,
  input,
  map,
  numberAttribute,
  provideZonelessChangeDetection,
  signal,
  untracked,
  ɵɵngDeclareClassMetadata,
  ɵɵngDeclareComponent,
  ɵɵngDeclareDirective,
  ɵɵngDeclareFactory,
  ɵɵngDeclareInjectable,
  ɵɵngDeclareInjector,
  ɵɵngDeclareNgModule
} from "./chunk-VHSKRX2E.js";

// angular:jit:template:src\app\components\dashboard\dashboard.html
var dashboard_default;
var init_dashboard = __esm({
  "angular:jit:template:src\\app\\components\\dashboard\\dashboard.html"() {
    dashboard_default = `<!-- ===== NAV ===== -->\r
<div *ngIf="!showExpiredMessage" class="nav">\r
  <div style="display: flex; align-items: center; gap: 12px">\r
    <button class="mobile-menu-toggle" (click)="toggleMobileMenu()" aria-label="Toggle menu">\r
      <i class="pi pi-bars"></i>\r
    </button>\r
    <div class="nav-logo">&#x1F39F;&#xFE0F; <span>EventHub</span></div>\r
  </div>\r
  <div style="display: flex; gap: 12px; align-items: center">\r
    <a href="" class="nav-link">View site<i class="bi bi-arrow-up-right ps-2" style="font-size: 10px"></i></a>\r
    <div class="avatar-circle">JD</div>\r
  </div>\r
</div>\r
\r
<div class="admin-layout">\r
  <!-- Mobile overlay -->\r
  <div class="sidebar-overlay" [class.show]="isMobileMenuOpen" (click)="closeMobileMenu()"></div>\r
\r
  <!-- ===== SIDEBAR ===== -->\r
  <div class="sidebar" [class.show]="isMobileMenuOpen">\r
    <div class="sidebar-header" style="display:flex;justify-content:space-between;align-items:center;padding:16px;border-bottom:1px solid rgba(255,255,255,0.1);margin-bottom:8px">\r
      <div class="sidebar-title" style="padding:0;margin:0">Admin Panel</div>\r
      <button class="close-mobile-menu" (click)="closeMobileMenu()" style="display:none;background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer;padding:4px">\r
        <i class="bi bi-times"></i>\r
      </button>\r
    </div>\r
    <div>\r
      <button class="slink" [ngClass]="activateDashboard ? 'active' : ''" (click)="goTo('dashboard')">\r
        <i class="pi pi-th-large"></i> Dashboard\r
      </button>\r
      <button class="slink" [ngClass]="activeEvents ? 'active' : ''" (click)="goTo('events')">\r
        <i class="pi pi-calendar"></i> Events\r
      </button>\r
      <button class="slink" [ngClass]="activateOrders ? 'active' : ''" (click)="goTo('orders')">\r
        <i class="pi pi-shopping-cart"></i> Orders\r
      </button>\r
    </div>\r
    <div class="logout-btn">\r
      <button class="slink logout" [ngClass]="activateLogout ? 'active' : ''" (click)="goTo('logout')">\r
        <i class="bi bi-box-arrow-in-left"></i> Logout\r
      </button>\r
    </div>\r
  </div>\r
\r
  <!-- ===== MAIN ===== -->\r
  <div class="main">\r
\r
    <!-- \u2500\u2500 DASHBOARD VIEW \u2500\u2500 -->\r
    @if (activateDashboard) {\r
      <div class="page-header">\r
        <div>\r
          <div class="page-title">Dashboard</div>\r
          <div style="font-size:12px;color:#64748b;margin-top:2px">Welcome back \u2014 here's what's happening</div>\r
        </div>\r
        <button type="button" class="btn btn-primary btn-sm" (click)="openCreateModal()">\r
          <i class="pi pi-plus"></i> New Event\r
        </button>\r
      </div>\r
\r
      <div class="cards">\r
        <div class="card stat-card">\r
          <div class="stat-icon" style="background-color:#eef3ff">&#x1F4B0;</div>\r
          <div class="stat-val">KES 4300</div>\r
          <div class="stat-lbl">Total revenue</div>\r
          <div class="stat-trend"><i class="bi bi-arrow-up"></i> 12% this month</div>\r
        </div>\r
        <div class="card stat-card">\r
          <div class="stat-icon" style="background-color:#dcfce7">&#x1F39F;&#xFE0F;</div>\r
          <div class="stat-val">128</div>\r
          <div class="stat-lbl">Tickets sold</div>\r
          <div class="stat-trend"><i class="bi bi-arrow-up"></i> 8 this week</div>\r
        </div>\r
        <div class="card stat-card">\r
          <div class="stat-icon" style="background-color:#f0fdf4">&#x2705;</div>\r
          <div class="stat-val">47</div>\r
          <div class="stat-lbl">Paid orders</div>\r
          <div class="stat-trend" style="color:#94a3b8">3 pending</div>\r
        </div>\r
        <div class="card stat-card">\r
          <div class="stat-icon" style="background-color:#fef9c3">&#x1F4C5;</div>\r
          <div class="stat-val">{{ events.length }}</div>\r
          <div class="stat-lbl">Total events</div>\r
          <div class="stat-trend" style="color:#94a3b8">{{ activeEventsCount }} active</div>\r
        </div>\r
      </div>\r
\r
      <div class="row g-3">\r
        <div class="col-12 col-lg-8">\r
          <div class="section-card h-100">\r
            <div class="section-head">\r
              <div class="section-head-title">Recent orders</div>\r
              <button type="button" class="btn btn-outline btn-sm" style="padding:5px 12px;font-size:12px;border-radius:6px" (click)="goTo('orders')">View all</button>\r
            </div>\r
            <div style="padding:24px;text-align:center;color:#94a3b8;font-size:13px">No orders yet</div>\r
          </div>\r
        </div>\r
        <div class="col-12 col-lg-4">\r
          <div class="section-card h-100">\r
            <div class="section-head">\r
              <div class="section-head-title">Your events</div>\r
              <button type="button" class="btn btn-outline btn-sm" style="padding:5px 12px;font-size:12px;border-radius:6px" (click)="goTo('events')">\r
                Manage<i class="pi pi-arrow-right ps-1"></i>\r
              </button>\r
            </div>\r
            <div class="event-list">\r
              @if (events.length) {\r
                @for (event of events; track event.id) {\r
                  <div class="event-item">\r
                    <div class="event-details">\r
                      <div class="event-name">{{ event.name }}</div>\r
                      <div class="event-date text-secondary">{{ event.event_date | date: 'mediumDate' }}</div>\r
                    </div>\r
                    <span class="tag-green" [class.tag-inactive]="!event.active">\r
                      {{ event.active ? 'Active' : 'Inactive' }}\r
                    </span>\r
                  </div>\r
                }\r
              } @else {\r
                <div class="empty-state">\r
                  <i class="pi pi-calendar"></i>\r
                  <p>No events available.</p>\r
                </div>\r
              }\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    }\r
\r
    <!-- \u2500\u2500 EVENTS VIEW \u2500\u2500 -->\r
    @if (activeEvents) {\r
      <div class="page-header">\r
        <div>\r
          <div class="page-title">Events</div>\r
          <div style="font-size:12px;color:#64748b;margin-top:2px">\r
            {{ events.length }} total &mdash; {{ activeEventsCount }} active\r
          </div>\r
        </div>\r
        <button type="button" class="btn btn-primary btn-sm" (click)="openCreateModal()">\r
          <i class="pi pi-plus"></i> New Event\r
        </button>\r
      </div>\r
\r
      <!-- Events table -->\r
      <div class="section-card">\r
        @if (loading) {\r
          <div style="padding:40px;text-align:center;color:#94a3b8">\r
            <i class="pi pi-spin pi-spinner" style="font-size:20px"></i>\r
          </div>\r
        } @else if (!events.length) {\r
          <div class="empty-state" style="padding:48px">\r
            <i class="pi pi-calendar" style="font-size:28px"></i>\r
            <p>No events yet. Create your first event.</p>\r
          </div>\r
        } @else {\r
          <div style="overflow-x:auto">\r
            <table class="events-table">\r
              <thead>\r
                <tr>\r
                  <th>Event</th>\r
                  <th>Date &amp; Time</th>\r
                  <th>Location</th>\r
                  <th>Ticket Types</th>\r
                  <th>Status</th>\r
                  <th>Actions</th>\r
                </tr>\r
              </thead>\r
              <tbody>\r
                @for (event of events; track event.id) {\r
                  <tr>\r
                    <!-- Event name + Facebook link -->\r
                    <td>\r
                      <div class="event-table-name">{{ event.name }}</div>\r
                      @if (event.facebook_url) {\r
                        <a [href]="event.facebook_url" target="_blank" class="event-table-fb">\r
                          <i class="bi bi-facebook"></i> facebook.com/events\r
                        </a>\r
                      } @else {\r
                        <span style="font-size:11px;color:#cbd5e1">No Facebook URL</span>\r
                      }\r
                    </td>\r
\r
                    <!-- Date -->\r
                    <td>\r
                      <div style="font-size:13px">{{ event.event_date | date: 'EEE, MMM d, y' }}</div>\r
                      <div style="font-size:12px;color:#64748b">{{ event.event_date | date: 'h:mm a' }}</div>\r
                    </td>\r
\r
                    <!-- Location -->\r
                    <td>\r
                      <div style="font-size:13px;font-weight:500">{{ event.venue }}</div>\r
                      <div style="font-size:12px;color:#64748b">{{ event.city }}, {{ event.state }}</div>\r
                    </td>\r
\r
                    <!-- Ticket types -->\r
                    <td>\r
                      @for (ticket of event.ticket_types; track $index) {\r
                        <div style="font-size:12px;white-space:nowrap">\r
                          {{ ticket.name }} \u2014 <strong>KES {{ ticket.price | number }}</strong>\r
                          <span style="color:#94a3b8"> ({{ ticket.available | number }})</span>\r
                        </div>\r
                      }\r
                    </td>\r
\r
                    <!-- Status badge -->\r
                    <td>\r
                      <span class="tag-green" [class.tag-inactive]="!event.active">\r
                        {{ event.active ? 'Active' : 'Inactive' }}\r
                      </span>\r
                    </td>\r
\r
                    <!-- Actions -->\r
                    <td>\r
                      <div style="display:flex;gap:6px;align-items:center">\r
                        <!-- Edit -->\r
                        <button class="action-btn action-edit" (click)="openEditModal(event)" title="Edit event">\r
                          <i class="pi pi-pencil" style="font-size:12px"></i> Edit\r
                        </button>\r
                        <!-- Toggle active / deactivate -->\r
                        @if (event.active) {\r
                          <button class="action-btn action-deactivate" (click)="toggleActive(event)" title="Deactivate">\r
                            <i class="pi pi-eye-slash" style="font-size:12px"></i>\r
                          </button>\r
                        } @else {\r
                          <button class="action-btn action-activate" (click)="toggleActive(event)" title="Activate">\r
                            Activate\r
                          </button>\r
                        }\r
                        <!-- Delete -->\r
                        <button class="action-btn action-delete" (click)="confirmDelete(event.id)" title="Delete event">\r
                          <i class="pi pi-trash" style="font-size:12px"></i>\r
                        </button>\r
                      </div>\r
                    </td>\r
                  </tr>\r
                }\r
              </tbody>\r
            </table>\r
          </div>\r
          <div style="padding:12px 16px;font-size:12px;color:#94a3b8;border-top:.5px solid #e2e8f0">\r
            {{ events.length }} event{{ events.length !== 1 ? 's' : '' }} &mdash; Showing all\r
          </div>\r
        }\r
      </div>\r
    }\r
\r
  </div><!-- /main -->\r
</div><!-- /admin-layout -->\r
\r
<!-- ===== SHARED EVENT FORM TEMPLATE ===== -->\r
<ng-template #eventFormBody>\r
  <div class="event-form-body">\r
    <div class="form-field-group">\r
      <label class="field-label">Event name *</label>\r
      <input type="text" class="field-input" placeholder="e.g. Summer Rooftop Party" [(ngModel)]="eventForm.name" />\r
    </div>\r
\r
    <div class="form-field-group">\r
      <label class="field-label">Description</label>\r
      <textarea class="field-textarea" rows="4" placeholder="Describe your event..." [(ngModel)]="eventForm.description"></textarea>\r
    </div>\r
\r
    <div class="field-grid-row">\r
      <div class="form-field-group">\r
        <label class="field-label">Date & Time *</label>\r
        <input type="datetime-local" class="field-input" [(ngModel)]="eventForm.event_date" />\r
      </div>\r
      <div class="form-field-group">\r
        <label class="field-label">Venue</label>\r
        <input type="text" class="field-input" placeholder="e.g. Skyline Lounge" [(ngModel)]="eventForm.venue" />\r
      </div>\r
    </div>\r
\r
    <div class="field-grid-row">\r
      <div class="form-field-group">\r
        <label class="field-label">City</label>\r
        <input type="text" class="field-input" placeholder="e.g. Nairobi" [(ngModel)]="eventForm.city" />\r
      </div>\r
      <div class="form-field-group">\r
        <label class="field-label">Country</label>\r
        <input type="text" class="field-input" placeholder="e.g. Kenya" [(ngModel)]="eventForm.state" />\r
      </div>\r
    </div>\r
 <div class="field-grid-row">\r
  <div class="form-field-group">\r
        <label for="shareUrl" class="field-label">Share_url</label>\r
        <input type="text" class="field-input" id="shareUrl" placeholder="https://madfuns/checkout" [(ngModel)]="eventForm.shareurl" />\r
      </div>\r
    <div class="form-field-group">\r
      <label for="facebookUrl"cclass="field-label">Facebook event Url</label>\r
      <input  id="facebookUrl" type="url" class="field-input" placeholder="https://facebook.com/events/..." [(ngModel)]="eventForm.facebook_url" />\r
    </div>\r
</div>\r
<div class="field-grid-row">\r
<div class="form-field-group">\r
        <label for="host" class="field-label">Host</label>\r
        <input type="text" class="field-input" id="host" placeholder="e.g. Flawless by Lydia" [(ngModel)]="eventForm.host" />\r
      </div>\r
    <div class="form-field-group">\r
      <label for="location" class="field-label">Location</label>\r
      <input id="location" type="text" class="field-input" placeholder="Nairobi city hall" [(ngModel)]="eventForm.location" />\r
    </div>\r
</div>\r
    <!-- Poster upload -->\r
    <div class="form-field-group">\r
      <label for="poster" class="field-label">Event Poster</label>\r
      <input id="poster" #posterInput type="file" accept="image/*" style="display:none" (change)="onPosterSelected($event)" />\r
\r
      @if (posterPreview) {\r
        <div style="position:relative;display:inline-block;width:100%">\r
          <img [src]="posterPreview" alt="Poster preview" style="width:100%;max-height:200px;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0" />\r
          @if (isUploading) {\r
            <div style="position:absolute;inset:0;background:rgba(255,255,255,0.75);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;color:#475569;gap:8px">\r
              <i class="pi pi-spin pi-spinner"></i> Uploading...\r
            </div>\r
          } @else {\r
            <button type="button" (click)="removePoster()" style="position:absolute;top:8px;right:8px;background:rgba(0,0,0,0.55);border:none;color:#fff;border-radius:6px;width:28px;height:28px;display:flex;align-items:center;justify-content:center;cursor:pointer">\r
              <i class="pi pi-times" style="font-size:12px"></i>\r
            </button>\r
          }\r
        </div>\r
      } @else {\r
        <div (click)="posterInput.click()" style="border:1.5px dashed #cbd5e1;border-radius:8px;padding:28px 16px;text-align:center;cursor:pointer"\r
          onmouseenter="this.style.borderColor='#2563eb';this.style.background='#f0f7ff'"\r
          onmouseleave="this.style.borderColor='#cbd5e1';this.style.background=''">\r
          <i class="pi pi-image" style="font-size:24px;color:#94a3b8;display:block;margin-bottom:8px"></i>\r
          <div style="font-size:13px;font-weight:500;color:#475569">Click to upload poster</div>\r
          <div style="font-size:12px;color:#94a3b8;margin-top:4px">PNG, JPG, WEBP up to 5MB</div>\r
        </div>\r
      }\r
    </div>\r
\r
    <!-- Ticket types -->\r
    <div class="tickets-section">\r
      <div class="tickets-header-row">\r
        <label class="field-label mb-0">Ticket Types *</label>\r
        <button type="button" class="btn-add-ticket" (click)="addTicketTier()">+ Add Type</button>\r
      </div>\r
      <p class="tickets-instruction">Add one or more ticket tiers with name, price in KES, and available quantity</p>\r
\r
      @for (tier of eventForm.ticket_types; track $index) {\r
        <div class="ticket-card-box">\r
          <div class="tier-field tier-name">\r
            <label class="tier-label">Name</label>\r
            <input type="text" class="field-input" placeholder="General Admission" [(ngModel)]="tier.name" />\r
          </div>\r
          <div class="tier-field tier-price">\r
            <label class="tier-label">Price (KES)</label>\r
            <input type="number" class="field-input" placeholder="2500" [(ngModel)]="tier.price" />\r
          </div>\r
          <div class="tier-field tier-available">\r
            <label class="tier-label">Available</label>\r
            <input type="number" class="field-input" placeholder="200" [(ngModel)]="tier.available" />\r
          </div>\r
          <div class="tier-field tier-available">\r
            <label class="tier-label">Description</label>\r
            <input type="text" class="field-input" placeholder="e.g. Standing zone" [(ngModel)]="tier.description" />\r
          </div>\r
          <div class="tier-action">\r
            <button type="button" class="btn-delete-tier" (click)="removeTicketTier($index)" [disabled]="eventForm.ticket_types.length === 1">\r
              <i class="pi pi-trash" style="font-size:13px"></i>\r
            </button>\r
          </div>\r
        </div>\r
      }\r
    </div>\r
  </div>\r
</ng-template>\r
\r
<!-- ===== CREATE MODAL ===== -->\r
<p-dialog\r
  [(visible)]="isCreateModalOpen"\r
  [modal]="true" [draggable]="false" [resizable]="false" [dismissableMask]="true"\r
  styleClass="create-event-dialog"\r
  [style]="{ width: '95vw', maxWidth: '672px' }"\r
  header="Create New Event"\r
>\r
  <ng-container *ngTemplateOutlet="eventFormBody"></ng-container>\r
\r
  <ng-template #footer>\r
    <div class="dialog-actions-footer">\r
      <button type="button" class="btn-dialog-cancel" (click)="closeCreateModal()">Cancel</button>\r
      <button type="button" class="btn-dialog-create" (click)="saveEvent()" [disabled]="isSaving || isUploading">\r
        <i *ngIf="isSaving" class="pi pi-spin pi-spinner" style="font-size:13px"></i>\r
        {{ isSaving ? 'Creating...' : 'Create Event' }}\r
      </button>\r
    </div>\r
  </ng-template>\r
</p-dialog>\r
\r
<!-- ===== EDIT MODAL ===== -->\r
<p-dialog\r
  [(visible)]="isEditModalOpen"\r
  [modal]="true" [draggable]="false" [resizable]="false" [dismissableMask]="true"\r
  styleClass="create-event-dialog"\r
  [style]="{ width: '95vw', maxWidth: '672px' }"\r
  header="Edit Event"\r
>\r
  <ng-container *ngTemplateOutlet="eventFormBody"></ng-container>\r
\r
  <ng-template #footer>\r
    <div class="dialog-actions-footer">\r
      <button type="button" class="btn-dialog-cancel" (click)="closeEditModal()">Cancel</button>\r
      <button type="button" class="btn-dialog-create" (click)="updateEvent()" [disabled]="isSaving || isUploading">\r
        <i *ngIf="isSaving" class="pi pi-spin pi-spinner" style="font-size:13px"></i>\r
        {{ isSaving ? 'Saving...' : 'Save Changes' }}\r
      </button>\r
    </div>\r
  </ng-template>\r
</p-dialog>\r
\r
<!-- ===== DELETE CONFIRM MODAL ===== -->\r
<p-dialog\r
  [(visible)]="isDeleteConfirmOpen"\r
  [modal]="true" [draggable]="false" [resizable]="false"\r
  [style]="{ width: '400px' }"\r
  header="Delete Event"\r
>\r
  <div style="padding:8px 0;font-size:14px;color:#334155">\r
    Are you sure you want to delete this event? This action cannot be undone.\r
  </div>\r
  <ng-template #footer>\r
    <div class="dialog-actions-footer">\r
      <button type="button" class="btn-dialog-cancel" (click)="cancelDelete()">Cancel</button>\r
      <button type="button" style="background:#ef4444;border:none;color:#fff;border-radius:8px;padding:8px 20px;font-size:14px;font-weight:500;cursor:pointer" (click)="deleteEvent()">\r
        Delete\r
      </button>\r
    </div>\r
  </ng-template>\r
</p-dialog>\r
\r
@if (showExpiredMessage) {\r
  <div class="alert alert-warning">\r
    Your session has expired. Please log in again using your credentials and OTP.\r
  </div>\r
}\r
`;
  }
});

// angular:jit:style:src\app\components\dashboard\dashboard.css
var dashboard_default2;
var init_dashboard2 = __esm({
  "angular:jit:style:src\\app\\components\\dashboard\\dashboard.css"() {
    dashboard_default2 = `/* src/app/components/dashboard/dashboard.css */
.nav {
  height: 56px;
  background: #1a56db;
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 16px;
  position: sticky;
  justify-content: space-between;
  top: 0;
  z-index: 1000;
  width: 100%;
  box-sizing: border-box;
}
.nav-logo {
  color: #fff;
  font-size: 15px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}
.nav-link {
  color: rgba(255, 255, 255, 0.8);
  font-size: 13px;
  cursor: pointer;
  text-decoration: none;
}
.avatar-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #ffffff;
  flex-shrink: 0;
}
.mobile-menu-toggle {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: background-color 0.2s;
}
.mobile-menu-toggle:hover {
  background: rgba(255, 255, 255, 0.1);
}
.admin-layout {
  display: flex;
  height: 98vh;
  margin-top: 0;
  position: relative;
}
.sidebar-overlay {
  display: flex !important;
  position: relative;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 998;
}
.sidebar-overlay.show {
  display: block;
}
.sidebar {
  width: 240px;
  background: #1e293b;
  padding: 16px 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-shrink: 0;
  transition: transform 0.3s ease;
  z-index: 999;
  height: 100%;
}
.sidebar-title {
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  padding: 12px 16px 16px;
  margin-bottom: 8px;
}
.slink {
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  color: #94a3b8;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  border: none;
  background: transparent;
  width: 100%;
  text-align: left;
  text-decoration: none;
  transition: all 0.2s;
  margin-bottom: 2px;
}
.slink:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}
.slink.active {
  background: rgba(59, 130, 246, 0.15);
  color: #60a5fa;
  border-left: 3px solid #60a5fa;
}
.main {
  flex: 1;
  padding: 24px;
  background: #f8fafc;
  overflow-y: auto;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
}
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}
.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}
.btn {
  font-weight: 500;
  gap: 8px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  white-space: nowrap;
}
.btn-sm {
  padding: 8px 16px;
  font-size: 13px;
  border-radius: 8px;
}
.btn-primary {
  background: #1a56db;
  color: #fff;
  border: none;
  cursor: pointer;
}
.btn-primary:hover {
  background: #1e40af;
}
.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
  width: 100%;
}
.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.2s;
}
.card:hover {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.stat-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  margin-bottom: 8px;
}
.stat-val {
  font-size: 24px;
  font-weight: 700;
  color: #0f172a;
}
.stat-lbl {
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
}
.stat-trend {
  font-size: 12px;
  color: #15803d;
  margin-top: 4px;
  font-weight: 500;
}
.slink i.pi {
  font-size: 16px;
  width: 20px;
}
.pi {
  font-family: "primeicons" !important;
}
@media screen and (min-width: 768px) {
  .logout-btn {
    margin-top: 270px;
  }
}
@media screen and (max-width: 768px) {
  .nav {
    height: 60px;
    padding: 0 12px;
  }
  .nav-logo {
    font-size: 14px;
  }
  .nav-logo img {
    width: 40px !important;
    height: 40px !important;
  }
  .mobile-menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    order: -1;
  }
  .admin-layout {
    min-height: calc(100vh - 92px);
  }
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    width: 280px;
    transform: translateX(-100%);
    box-shadow: 2px 0 10px rgba(0, 0, 0, 0.3);
    padding-top: 0;
  }
  .sidebar.show {
    transform: translateX(0);
  }
  .close-mobile-menu {
    display: block !important;
  }
  .sidebar-title {
    border-bottom: none !important;
    margin-bottom: 0 !important;
  }
  .logout-btn {
    margin-top: 500px;
  }
  .main {
    padding: 16px;
    width: 100%;
  }
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 20px;
  }
  .page-title {
    font-size: 24px;
  }
  .cards {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-bottom: 20px;
  }
  .stat-card {
    padding: 16px;
  }
  .stat-val {
    font-size: 20px;
  }
  .stat-icon {
    width: 40px;
    height: 40px;
  }
}
@media screen and (max-width: 480px) {
  .nav {
    height: 56px;
    padding: 0 8px;
  }
  .nav-logo {
    font-size: 13px;
  }
  .nav-logo img {
    width: 36px !important;
    height: 36px !important;
  }
  .nav-link {
    font-size: 12px;
  }
  .avatar-circle {
    width: 28px;
    height: 28px;
    font-size: 11px;
  }
  .sidebar {
    width: 260px;
  }
  .logout-btn {
    margin-top: 400px;
  }
  .close-mobile-menu {
    display: block !important;
  }
  .main {
    padding: 12px;
  }
  .page-title {
    font-size: 20px;
  }
  .stat-val {
    font-size: 18px;
  }
  .btn-sm {
    padding: 6px 12px;
    font-size: 12px;
  }
  .cards {
    gap: 12px;
  }
  .stat-card {
    padding: 14px;
  }
}
@media screen and (max-width: 360px) {
  .sidebar {
    width: 100vw;
  }
  .nav-logo span {
    display: none;
  }
  .main {
    padding: 8px;
  }
  .logout-btn {
    margin-top: 500px;
    margin-bottom: 20px;
  }
}
.logout {
  color: #f87171;
}
.section-card {
  background: #ffffff;
  border: .5px solid #e2e8f0;
  border-radius: 12px;
  margin-bottom: 16px;
}
.section-head {
  padding: 14px 16px;
  border-bottom: .5px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.section-head-title {
  font-size: 13px;
  font-weight: 500;
}
.btn-outline {
  background: transparent;
  border: .5px solid #cbd5e1;
  color: #0f172a;
}
.list-div:hover {
  background-color: #f8fafc;
}
.event-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 16px;
}
.event-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 5px;
  border-radius: 8px;
  transition: background 0.2s ease;
}
.event-item:hover {
  background: #e2e8f0;
}
.event-details {
  min-width: 0;
  flex: 1;
}
.event-name {
  font-size: 13px;
  font-weight: 500;
  overflow-wrap: anywhere;
}
.event-date {
  font-size: 11px;
  margin-top: 4px;
}
.tag-green {
  display: inline-block;
  flex-shrink: 0;
  padding: 3px 8px;
  border-radius: 4px;
  background: #dcfce7;
  color: #15803d;
  font-size: 11px;
  font-weight: 500;
}
.tag-green {
  background: #dcfce7;
  color: #15803d;
}
.tag-inactive {
  background: #f1f5f9;
  color: #64748b;
}
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 30px 16px;
  color: #64748b;
  text-align: center;
}
.empty-state i {
  font-size: 24px;
}
.empty-state p {
  margin: 0;
}
:host ::ng-deep .create-event-dialog {
  border-radius: 16px !important;
  overflow: hidden !important;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
  border: none !important;
}
:host ::ng-deep .create-event-dialog .p-dialog-header {
  padding: 20px 24px 16px 24px !important;
  background: #ffffff !important;
  border-bottom: none !important;
}
:host ::ng-deep .create-event-dialog .p-dialog-title {
  font-size: 18px !important;
  font-weight: 600 !important;
  color: #1e293b !important;
}
:host ::ng-deep .create-event-dialog .p-dialog-header-actions .p-dialog-close-button {
  color: #94a3b8 !important;
  border-radius: 6px !important;
  width: 32px !important;
  height: 32px !important;
  transition: all 0.15s ease;
}
:host ::ng-deep .create-event-dialog .p-dialog-header-actions .p-dialog-close-button:hover {
  background-color: #f1f5f9 !important;
  color: #475569 !important;
}
:host ::ng-deep .create-event-dialog .p-dialog-content {
  padding: 0 24px 20px 24px !important;
  background: #ffffff !important;
  max-height: 72vh !important;
  overflow-y: auto !important;
}
:host ::ng-deep .create-event-dialog .p-dialog-footer {
  padding: 14px 24px !important;
  background: #ffffff !important;
  border-top: 1px solid #f1f5f9 !important;
  margin: 0 !important;
}
:host ::ng-deep .create-event-dialog .p-dialog-content::-webkit-scrollbar {
  width: 6px;
}
:host ::ng-deep .create-event-dialog .p-dialog-content::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 9999px;
}
.event-form-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.form-field-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.field-grid-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  width: 100%;
}
@media (max-width: 576px) {
  .field-grid-row {
    grid-template-columns: 1fr;
  }
}
.field-label {
  font-size: 13px;
  font-weight: 500;
  color: #475569;
  margin: 0;
}
.field-input,
.field-textarea,
.field-select {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 14px;
  color: #1e293b;
  background-color: #ffffff;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.field-input::placeholder,
.field-textarea::placeholder {
  color: #94a3b8;
}
.field-input:focus,
.field-textarea:focus,
.field-select:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
}
.field-textarea {
  resize: vertical;
  min-height: 85px;
}
.select-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}
.field-select {
  appearance: none;
  cursor: pointer;
  padding-right: 32px;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 16px;
}
.tickets-section {
  display: flex;
  flex-direction: column;
  margin-top: 4px;
}
.tickets-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.tickets-instruction {
  font-size: 12.5px;
  color: #64748b;
  margin: 4px 0 12px 0;
}
.btn-add-ticket {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 5px 12px;
  font-size: 13px;
  font-weight: 500;
  color: #1e293b;
  cursor: pointer;
  transition: all 0.15s ease;
}
.btn-add-ticket:hover {
  background-color: #f8fafc;
  border-color: #94a3b8;
}
.ticket-card-box {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 10px;
}
.tier-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.tier-name {
  flex: 5;
}
.tier-price {
  flex: 3;
}
.tier-available {
  flex: 3;
}
.tier-label {
  font-size: 12px;
  font-weight: 500;
  color: #64748b;
}
.ticket-card-box .field-input {
  background-color: #ffffff;
  padding: 8px 10px;
}
.tier-action {
  display: flex;
  align-items: center;
}
.btn-delete-tier {
  background-color: #fee2e2;
  border: 1px solid transparent;
  color: #ef4444;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.btn-delete-tier:hover:not(:disabled) {
  background-color: #fecaca;
}
.btn-delete-tier:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.dialog-actions-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  width: 100%;
}
.btn-dialog-cancel {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 14px;
  font-weight: 500;
  color: #334155;
  cursor: pointer;
  transition: all 0.15s ease;
}
.btn-dialog-cancel:hover {
  background: #f8fafc;
  border-color: #94a3b8;
}
.btn-dialog-create {
  background: #1d4ed8;
  border: 1px solid #1d4ed8;
  border-radius: 8px;
  padding: 8px 20px;
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  cursor: pointer;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  transition: all 0.15s ease;
}
.btn-dialog-create:hover {
  background: #1e40af;
  border-color: #1e40af;
}
.events-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.events-table th {
  text-align: left;
  padding: 10px 16px;
  font-size: 11px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  border-bottom: 1px solid #e2e8f0;
  white-space: nowrap;
  background: #f8fafc;
}
.events-table td {
  padding: 14px 16px;
  border-bottom: 0.5px solid #f1f5f9;
  vertical-align: middle;
  color: #1e293b;
}
.events-table tr:last-child td {
  border-bottom: none;
}
.events-table tr:hover td {
  background: #f8fafc;
}
.event-table-name {
  font-size: 13px;
  font-weight: 500;
  color: #0f172a;
  margin-bottom: 3px;
}
.event-table-fb {
  font-size: 11px;
  color: #3b82f6;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 4px;
}
.event-table-fb:hover {
  text-decoration: underline;
}
.action-btn {
  border: none;
  border-radius: 6px;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: opacity 0.15s;
}
.action-btn:hover {
  opacity: 0.8;
}
.action-edit {
  background: #eff6ff;
  color: #2563eb;
}
.action-deactivate {
  background: #f1f5f9;
  color: #64748b;
}
.action-activate {
  background: #dcfce7;
  color: #15803d;
  padding: 5px 10px;
}
.action-delete {
  background: #fee2e2;
  color: #ef4444;
  padding: 5px 8px;
}
/*# sourceMappingURL=dashboard.css.map */
`;
  }
});

// node_modules/primeng/fesm2022/primeng-types-button.mjs
var init_primeng_types_button = __esm({
  "node_modules/primeng/fesm2022/primeng-types-button.mjs"() {
    "use strict";
  }
});

// node_modules/@primeuix/utils/dist/classnames/index.mjs
function f(...e) {
  if (e) {
    let t2 = [];
    for (let i3 = 0; i3 < e.length; i3++) {
      let n = e[i3];
      if (!n) continue;
      let s4 = typeof n;
      if (s4 === "string" || s4 === "number") t2.push(n);
      else if (s4 === "object") {
        let c4 = Array.isArray(n) ? [f(...n)] : Object.entries(n).map(([r, o]) => o ? r : void 0);
        t2 = c4.length ? t2.concat(c4.filter((r) => !!r)) : t2;
      }
    }
    return t2.join(" ").trim();
  }
}
var init_classnames = __esm({
  "node_modules/@primeuix/utils/dist/classnames/index.mjs"() {
    "use strict";
  }
});

// node_modules/@primeuix/utils/dist/dom/index.mjs
function R(t2, e) {
  return t2 ? t2.classList ? t2.classList.contains(e) : new RegExp("(^| )" + e + "( |$)", "gi").test(t2.className) : false;
}
function W(t2, e) {
  if (t2 && e) {
    let o = (n) => {
      R(t2, n) || (t2.classList ? t2.classList.add(n) : t2.className += " " + n);
    };
    [e].flat().filter(Boolean).forEach((n) => n.split(" ").forEach(o));
  }
}
function F() {
  return window.innerWidth - document.documentElement.offsetWidth;
}
function st(t2) {
  typeof t2 == "string" ? W(document.body, t2 || "p-overflow-hidden") : (t2 != null && t2.variableName && document.body.style.setProperty(t2.variableName, F() + "px"), W(document.body, (t2 == null ? void 0 : t2.className) || "p-overflow-hidden"));
}
function P(t2, e) {
  if (t2 && e) {
    let o = (n) => {
      t2.classList ? t2.classList.remove(n) : t2.className = t2.className.replace(new RegExp("(^|\\b)" + n.split(" ").join("|") + "(\\b|$)", "gi"), " ");
    };
    [e].flat().filter(Boolean).forEach((n) => n.split(" ").forEach(o));
  }
}
function dt(t2) {
  typeof t2 == "string" ? P(document.body, t2 || "p-overflow-hidden") : (t2 != null && t2.variableName && document.body.style.removeProperty(t2.variableName), P(document.body, (t2 == null ? void 0 : t2.className) || "p-overflow-hidden"));
}
function x(t2) {
  for (let e of document == null ? void 0 : document.styleSheets) try {
    for (let o of e == null ? void 0 : e.cssRules) for (let n of o == null ? void 0 : o.style) if (t2.test(n)) return { name: n, value: o.style.getPropertyValue(n).trim() };
  } catch (o) {
  }
  return null;
}
function h() {
  let t2 = window, e = document, o = e.documentElement, n = e.getElementsByTagName("body")[0], r = t2.innerWidth || o.clientWidth || n.clientWidth, i3 = t2.innerHeight || o.clientHeight || n.clientHeight;
  return { width: r, height: i3 };
}
function E(t2) {
  return t2 ? Math.abs(t2.scrollLeft) : 0;
}
function v(t2, e) {
  if (t2 instanceof HTMLElement) {
    let o = t2.offsetWidth;
    if (e) {
      let n = getComputedStyle(t2);
      o += parseFloat(n.marginLeft) + parseFloat(n.marginRight);
    }
    return o;
  }
  return 0;
}
function y(t2) {
  if (t2) {
    let e = t2.parentNode;
    return e && e instanceof ShadowRoot && e.host && (e = e.host), e;
  }
  return null;
}
function T(t2) {
  return !!(t2 !== null && typeof t2 != "undefined" && t2.nodeName && y(t2));
}
function c(t2) {
  return typeof Element != "undefined" ? t2 instanceof Element : t2 !== null && typeof t2 == "object" && t2.nodeType === 1 && typeof t2.nodeName == "string";
}
function H(t2) {
  let e = t2;
  return t2 && typeof t2 == "object" && (Object.hasOwn(t2, "current") ? e = t2.current : Object.hasOwn(t2, "el") && (Object.hasOwn(t2.el, "nativeElement") ? e = t2.el.nativeElement : e = t2.el)), c(e) ? e : void 0;
}
function j(t2, e) {
  var o, n, r;
  if (t2) switch (t2) {
    case "document":
      return document;
    case "window":
      return window;
    case "body":
      return document.body;
    case "@next":
      return e == null ? void 0 : e.nextElementSibling;
    case "@prev":
      return e == null ? void 0 : e.previousElementSibling;
    case "@first":
      return e == null ? void 0 : e.firstElementChild;
    case "@last":
      return e == null ? void 0 : e.lastElementChild;
    case "@child":
      return (o = e == null ? void 0 : e.children) == null ? void 0 : o[0];
    case "@parent":
      return e == null ? void 0 : e.parentElement;
    case "@grandparent":
      return (n = e == null ? void 0 : e.parentElement) == null ? void 0 : n.parentElement;
    default: {
      if (typeof t2 == "string") {
        let s4 = t2.match(/^@child\[(\d+)]/);
        return s4 ? ((r = e == null ? void 0 : e.children) == null ? void 0 : r[parseInt(s4[1], 10)]) || null : document.querySelector(t2) || null;
      }
      let l3 = ((s4) => typeof s4 == "function" && "call" in s4 && "apply" in s4)(t2) ? t2() : t2, d2 = H(l3);
      return T(d2) ? d2 : (l3 == null ? void 0 : l3.nodeType) === 9 ? l3 : void 0;
    }
  }
}
function ut(t2, e) {
  let o = j(t2, e);
  if (o) o.appendChild(e);
  else throw new Error("Cannot append " + e + " to " + t2);
}
function A(t2, e = {}) {
  if (c(t2)) {
    let o = (n, r) => {
      var l3, d2;
      let i3 = (l3 = t2 == null ? void 0 : t2.$attrs) != null && l3[n] ? [(d2 = t2 == null ? void 0 : t2.$attrs) == null ? void 0 : d2[n]] : [];
      return [r].flat().reduce((s4, a2) => {
        if (a2 != null) {
          let u2 = typeof a2;
          if (u2 === "string" || u2 === "number") s4.push(a2);
          else if (u2 === "object") {
            let p3 = Array.isArray(a2) ? o(n, a2) : Object.entries(a2).map(([f2, g3]) => n === "style" && (g3 || g3 === 0) ? `${f2.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}:${g3}` : g3 ? f2 : void 0);
            s4 = p3.length ? s4.concat(p3.filter((f2) => !!f2)) : s4;
          }
        }
        return s4;
      }, i3);
    };
    Object.entries(e).forEach(([n, r]) => {
      if (r != null) {
        let i3 = n.match(/^on(.+)/);
        i3 ? t2.addEventListener(i3[1].toLowerCase(), r) : n === "p-bind" || n === "pBind" ? A(t2, r) : (r = n === "class" ? [...new Set(o("class", r))].join(" ").trim() : n === "style" ? o("style", r).join(";").trim() : r, (t2.$attrs = t2.$attrs || {}) && (t2.$attrs[n] = r), t2.setAttribute(n, r));
      }
    });
  }
}
function U(t2, e = {}, ...o) {
  if (t2) {
    let n = document.createElement(t2);
    return A(n, e), n.append(...o), n;
  }
}
function Y(t2, e) {
  return c(t2) ? Array.from(t2.querySelectorAll(e)) : [];
}
function z(t2, e) {
  return c(t2) ? t2.matches(e) ? t2 : t2.querySelector(e) : null;
}
function bt(t2, e) {
  t2 && document.activeElement !== t2 && t2.focus(e);
}
function b(t2, e = "") {
  let o = Y(t2, `button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
            [href]:not([tabindex = "-1"]):not([style*="display:none"]):not([hidden])${e},
            input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
            select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
            textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
            [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
            [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e}`), n = [];
  for (let r of o) getComputedStyle(r).display != "none" && getComputedStyle(r).visibility != "hidden" && n.push(r);
  return n;
}
function vt(t2, e) {
  let o = b(t2, e);
  return o.length > 0 ? o[0] : null;
}
function Tt(t2) {
  if (t2) {
    let e = t2.offsetHeight, o = getComputedStyle(t2);
    return e -= parseFloat(o.paddingTop) + parseFloat(o.paddingBottom) + parseFloat(o.borderTopWidth) + parseFloat(o.borderBottomWidth), e;
  }
  return 0;
}
function Lt(t2, e) {
  let o = b(t2, e);
  return o.length > 0 ? o[o.length - 1] : null;
}
function K(t2) {
  if (t2) {
    let e = t2.getBoundingClientRect();
    return { top: e.top + (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0), left: e.left + (window.pageXOffset || E(document.documentElement) || E(document.body) || 0) };
  }
  return { top: "auto", left: "auto" };
}
function C(t2, e) {
  if (t2) {
    let o = t2.offsetHeight;
    if (e) {
      let n = getComputedStyle(t2);
      o += parseFloat(n.marginTop) + parseFloat(n.marginBottom);
    }
    return o;
  }
  return 0;
}
function Rt(t2) {
  if (t2) {
    let e = t2.offsetWidth, o = getComputedStyle(t2);
    return e -= parseFloat(o.paddingLeft) + parseFloat(o.paddingRight) + parseFloat(o.borderLeftWidth) + parseFloat(o.borderRightWidth), e;
  }
  return 0;
}
function Zt(t2) {
  var e;
  t2 && ("remove" in Element.prototype ? t2.remove() : (e = t2.parentNode) == null || e.removeChild(t2));
}
function _t(t2, e = "", o) {
  c(t2) && o !== null && o !== void 0 && t2.setAttribute(e, o);
}
var init_dom = __esm({
  "node_modules/@primeuix/utils/dist/dom/index.mjs"() {
    "use strict";
  }
});

// node_modules/@primeuix/utils/dist/eventbus/index.mjs
function s() {
  let r = /* @__PURE__ */ new Map();
  return { on(e, t2) {
    let n = r.get(e);
    return n ? n.push(t2) : n = [t2], r.set(e, n), this;
  }, off(e, t2) {
    let n = r.get(e);
    return n && n.splice(n.indexOf(t2) >>> 0, 1), this;
  }, emit(e, t2) {
    let n = r.get(e);
    n && n.forEach((i3) => {
      i3(t2);
    });
  }, clear() {
    r.clear();
  } };
}
var init_eventbus = __esm({
  "node_modules/@primeuix/utils/dist/eventbus/index.mjs"() {
    "use strict";
  }
});

// node_modules/@primeuix/utils/dist/mergeprops/index.mjs
function i(...t2) {
  if (t2) {
    let r = [];
    for (let e = 0; e < t2.length; e++) {
      let a2 = t2[e];
      if (!a2) continue;
      let o = typeof a2;
      if (o === "string" || o === "number") r.push(a2);
      else if (o === "object") {
        let f2 = Array.isArray(a2) ? [i(...a2)] : Object.entries(a2).map(([s4, n]) => n ? s4 : void 0);
        r = f2.length ? r.concat(f2.filter((s4) => !!s4)) : r;
      }
    }
    return r.join(" ").trim();
  }
}
function l(t2) {
  return typeof t2 == "function" && "call" in t2 && "apply" in t2;
}
function p({ skipUndefined: t2 = false }, ...r) {
  return r == null ? void 0 : r.reduce((e, a2 = {}) => {
    for (let o in a2) {
      let f2 = a2[o];
      if (!(t2 && f2 === void 0)) if (o === "style") e.style = u(u({}, e.style), a2.style);
      else if (o === "class" || o === "className") e[o] = i(e[o], a2[o]);
      else if (l(f2)) {
        let s4 = e[o];
        e[o] = s4 ? (...n) => {
          s4(...n), f2(...n);
        } : f2;
      } else e[o] = f2;
    }
    return e;
  }, {});
}
function w(...t2) {
  return p({ skipUndefined: false }, ...t2);
}
var x2, d, c2, y2, m, u;
var init_mergeprops = __esm({
  "node_modules/@primeuix/utils/dist/mergeprops/index.mjs"() {
    "use strict";
    x2 = Object.defineProperty;
    d = Object.getOwnPropertySymbols;
    c2 = Object.prototype.hasOwnProperty;
    y2 = Object.prototype.propertyIsEnumerable;
    m = (t2, r, e) => r in t2 ? x2(t2, r, { enumerable: true, configurable: true, writable: true, value: e }) : t2[r] = e;
    u = (t2, r) => {
      for (var e in r || (r = {})) c2.call(r, e) && m(t2, e, r[e]);
      if (d) for (var e of d(r)) y2.call(r, e) && m(t2, e, r[e]);
      return t2;
    };
  }
});

// node_modules/@primeuix/utils/dist/object/index.mjs
function l2(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0 || !(e instanceof Date) && typeof e == "object" && Object.keys(e).length === 0;
}
function b2(e, t2, n = /* @__PURE__ */ new WeakSet()) {
  if (e === t2) return true;
  if (!e || !t2 || typeof e != "object" || typeof t2 != "object" || n.has(e) || n.has(t2)) return false;
  n.add(e).add(t2);
  let o = Array.isArray(e), r = Array.isArray(t2), u2, f2, T2;
  if (o && r) {
    if (f2 = e.length, f2 != t2.length) return false;
    for (u2 = f2; u2-- !== 0; ) if (!b2(e[u2], t2[u2], n)) return false;
    return true;
  }
  if (o != r) return false;
  let S2 = e instanceof Date, A2 = t2 instanceof Date;
  if (S2 != A2) return false;
  if (S2 && A2) return e.getTime() == t2.getTime();
  let I = e instanceof RegExp, L = t2 instanceof RegExp;
  if (I != L) return false;
  if (I && L) return e.toString() == t2.toString();
  let R2 = Object.keys(e);
  if (f2 = R2.length, f2 !== Object.keys(t2).length) return false;
  for (u2 = f2; u2-- !== 0; ) if (!Object.prototype.hasOwnProperty.call(t2, R2[u2])) return false;
  for (u2 = f2; u2-- !== 0; ) if (T2 = R2[u2], !b2(e[T2], t2[T2], n)) return false;
  return true;
}
function y3(e, t2) {
  return b2(e, t2);
}
function c3(e) {
  return typeof e == "function" && "call" in e && "apply" in e;
}
function s2(e) {
  return !l2(e);
}
function p2(e, t2) {
  if (!e || !t2) return null;
  try {
    let n = e[t2];
    if (s2(n)) return n;
  } catch (n) {
  }
  if (Object.keys(e).length) {
    if (c3(t2)) return t2(e);
    if (t2.indexOf(".") === -1) return e[t2];
    {
      let n = t2.split("."), o = e;
      for (let r = 0, u2 = n.length; r < u2; ++r) {
        if (o == null) return null;
        o = o[n[r]];
      }
      return o;
    }
  }
  return null;
}
function k(e, t2, n) {
  return n ? p2(e, n) === p2(t2, n) : y3(e, t2);
}
function i2(e, t2 = true) {
  return e instanceof Object && e.constructor === Object && (t2 || Object.keys(e).length !== 0);
}
function m2(e, ...t2) {
  return c3(e) ? e(...t2) : e;
}
function a(e, t2 = true) {
  return typeof e == "string" && (t2 || e !== "");
}
function g(e) {
  return a(e) ? e.replace(/(-|_)/g, "").toLowerCase() : e;
}
function F2(e, t2 = "", n = {}) {
  let o = g(t2).split("."), r = o.shift();
  if (r) {
    if (i2(e)) {
      let u2 = Object.keys(e).find((f2) => g(f2) === r) || "";
      return F2(m2(e[u2], n), o.join("."), n);
    }
    return;
  }
  return m2(e, n);
}
function C2(e, t2 = true) {
  return Array.isArray(e) && (t2 || e.length !== 0);
}
function z2(e) {
  return s2(e) && !isNaN(e);
}
function G(e, t2) {
  if (t2) {
    let n = t2.test(e);
    return t2.lastIndex = 0, n;
  }
  return false;
}
function Y2(e) {
  return e && e.replace(/\/\*(?:(?!\*\/)[\s\S])*\*\/|[\r\n\t]+/g, "").replace(/ {2,}/g, " ").replace(/ ([{:}]) /g, "$1").replace(/([;,]) /g, "$1").replace(/ !/g, "!").replace(/: /g, ":").trim();
}
function X(e) {
  if (e && /[\xC0-\xFF\u0100-\u017E]/.test(e)) {
    let n = { A: /[\xC0-\xC5\u0100\u0102\u0104]/g, AE: /[\xC6]/g, C: /[\xC7\u0106\u0108\u010A\u010C]/g, D: /[\xD0\u010E\u0110]/g, E: /[\xC8-\xCB\u0112\u0114\u0116\u0118\u011A]/g, G: /[\u011C\u011E\u0120\u0122]/g, H: /[\u0124\u0126]/g, I: /[\xCC-\xCF\u0128\u012A\u012C\u012E\u0130]/g, IJ: /[\u0132]/g, J: /[\u0134]/g, K: /[\u0136]/g, L: /[\u0139\u013B\u013D\u013F\u0141]/g, N: /[\xD1\u0143\u0145\u0147\u014A]/g, O: /[\xD2-\xD6\xD8\u014C\u014E\u0150]/g, OE: /[\u0152]/g, R: /[\u0154\u0156\u0158]/g, S: /[\u015A\u015C\u015E\u0160]/g, T: /[\u0162\u0164\u0166]/g, U: /[\xD9-\xDC\u0168\u016A\u016C\u016E\u0170\u0172]/g, W: /[\u0174]/g, Y: /[\xDD\u0176\u0178]/g, Z: /[\u0179\u017B\u017D]/g, a: /[\xE0-\xE5\u0101\u0103\u0105]/g, ae: /[\xE6]/g, c: /[\xE7\u0107\u0109\u010B\u010D]/g, d: /[\u010F\u0111]/g, e: /[\xE8-\xEB\u0113\u0115\u0117\u0119\u011B]/g, g: /[\u011D\u011F\u0121\u0123]/g, i: /[\xEC-\xEF\u0129\u012B\u012D\u012F\u0131]/g, ij: /[\u0133]/g, j: /[\u0135]/g, k: /[\u0137,\u0138]/g, l: /[\u013A\u013C\u013E\u0140\u0142]/g, n: /[\xF1\u0144\u0146\u0148\u014B]/g, p: /[\xFE]/g, o: /[\xF2-\xF6\xF8\u014D\u014F\u0151]/g, oe: /[\u0153]/g, r: /[\u0155\u0157\u0159]/g, s: /[\u015B\u015D\u015F\u0161]/g, t: /[\u0163\u0165\u0167]/g, u: /[\xF9-\xFC\u0169\u016B\u016D\u016F\u0171\u0173]/g, w: /[\u0175]/g, y: /[\xFD\xFF\u0177]/g, z: /[\u017A\u017C\u017E]/g };
    for (let o in n) e = e.replace(n[o], o);
  }
  return e;
}
function re(e) {
  return a(e) ? e.replace(/(_)/g, "-").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase() : e;
}
var init_object = __esm({
  "node_modules/@primeuix/utils/dist/object/index.mjs"() {
    "use strict";
  }
});

// node_modules/@primeuix/utils/dist/uuid/index.mjs
function s3(n = "pui_id_") {
  return Object.hasOwn(t, n) || (t[n] = 0), t[n]++, `${n}${t[n]}`;
}
var t;
var init_uuid = __esm({
  "node_modules/@primeuix/utils/dist/uuid/index.mjs"() {
    "use strict";
    t = {};
  }
});

// node_modules/@primeuix/utils/dist/zindex/index.mjs
function g2() {
  let r = [], i3 = (e, n, t2 = 999) => {
    let s4 = u2(e, n, t2), o = s4.value + (s4.key === e ? 0 : t2) + 1;
    return r.push({ key: e, value: o }), o;
  }, d2 = (e) => {
    r = r.filter((n) => n.value !== e);
  }, a2 = (e, n) => u2(e, n).value, u2 = (e, n, t2 = 0) => [...r].reverse().find((s4) => n ? true : s4.key === e) || { key: e, value: t2 }, l3 = (e) => e && parseInt(e.style.zIndex, 10) || 0;
  return { get: l3, set: (e, n, t2) => {
    n && (n.style.zIndex = String(i3(e, true, t2)));
  }, clear: (e) => {
    e && (d2(l3(e)), e.style.zIndex = "");
  }, getCurrent: (e) => a2(e, true) };
}
var x3;
var init_zindex = __esm({
  "node_modules/@primeuix/utils/dist/zindex/index.mjs"() {
    "use strict";
    x3 = g2();
  }
});

// node_modules/@primeuix/utils/dist/index.mjs
var init_dist = __esm({
  "node_modules/@primeuix/utils/dist/index.mjs"() {
    "use strict";
    init_classnames();
    init_dom();
    init_eventbus();
    init_mergeprops();
    init_object();
    init_uuid();
    init_zindex();
  }
});

// node_modules/primeng/fesm2022/primeng-api.mjs
var ConfirmEventType, ConfirmationService, ContextMenuService, FilterMatchMode, FilterService, LicenseManagerImp, LicenseManager, MessageService, OverlayService, Header, Footer, PrimeTemplate, SharedModule, TranslationKeys, TreeDragDropService;
var init_primeng_api = __esm({
  "node_modules/primeng/fesm2022/primeng-api.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_esm();
    init_dist();
    init_common();
    (function(ConfirmEventType2) {
      ConfirmEventType2[ConfirmEventType2["ACCEPT"] = 0] = "ACCEPT";
      ConfirmEventType2[ConfirmEventType2["REJECT"] = 1] = "REJECT";
      ConfirmEventType2[ConfirmEventType2["CANCEL"] = 2] = "CANCEL";
    })(ConfirmEventType || (ConfirmEventType = {}));
    ConfirmationService = class _ConfirmationService {
      requireConfirmationSource = new Subject();
      acceptConfirmationSource = new Subject();
      requireConfirmation$ = this.requireConfirmationSource.asObservable();
      accept = this.acceptConfirmationSource.asObservable();
      /**
       * Callback to invoke on confirm.
       * @param {Confirmation} confirmation - Represents a confirmation dialog configuration.
       * @group Method
       */
      confirm(confirmation) {
        this.requireConfirmationSource.next(confirmation);
        return this;
      }
      /**
       * Closes the dialog.
       * @group Method
       */
      close() {
        this.requireConfirmationSource.next(null);
        return this;
      }
      /**
       * Accepts the dialog.
       * @group Method
       */
      onAccept() {
        this.acceptConfirmationSource.next(null);
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ConfirmationService, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ConfirmationService });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ConfirmationService, decorators: [{
      type: Injectable
    }] });
    ContextMenuService = class _ContextMenuService {
      activeItemKeyChange = new Subject();
      activeItemKeyChange$ = this.activeItemKeyChange.asObservable();
      activeItemKey;
      changeKey(key) {
        this.activeItemKey = key;
        this.activeItemKeyChange.next(this.activeItemKey);
      }
      reset() {
        this.activeItemKey = null;
        this.activeItemKeyChange.next(this.activeItemKey);
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ContextMenuService, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ContextMenuService });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ContextMenuService, decorators: [{
      type: Injectable
    }] });
    FilterMatchMode = class {
      static STARTS_WITH = "startsWith";
      static CONTAINS = "contains";
      static NOT_CONTAINS = "notContains";
      static ENDS_WITH = "endsWith";
      static EQUALS = "equals";
      static NOT_EQUALS = "notEquals";
      static IN = "in";
      static LESS_THAN = "lt";
      static LESS_THAN_OR_EQUAL_TO = "lte";
      static GREATER_THAN = "gt";
      static GREATER_THAN_OR_EQUAL_TO = "gte";
      static BETWEEN = "between";
      static IS = "is";
      static IS_NOT = "isNot";
      static BEFORE = "before";
      static AFTER = "after";
      static DATE_IS = "dateIs";
      static DATE_IS_NOT = "dateIsNot";
      static DATE_BEFORE = "dateBefore";
      static DATE_AFTER = "dateAfter";
    };
    FilterService = class _FilterService {
      filter(value, fields, filterValue, filterMatchMode, filterLocale) {
        let filteredItems = [];
        if (value) {
          for (let item of value) {
            for (let field of fields) {
              let fieldValue = p2(item, field);
              if (this.filters[filterMatchMode](fieldValue, filterValue, filterLocale)) {
                filteredItems.push(item);
                break;
              }
            }
          }
        }
        return filteredItems;
      }
      filters = {
        startsWith: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null || filter.trim() === "") {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          let filterValue = X(filter.toString()).toLocaleLowerCase(filterLocale);
          let stringValue = X(value.toString()).toLocaleLowerCase(filterLocale);
          return stringValue.slice(0, filterValue.length) === filterValue;
        },
        contains: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null || typeof filter === "string" && filter.trim() === "") {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          let filterValue = X(filter.toString()).toLocaleLowerCase(filterLocale);
          let stringValue = X(value.toString()).toLocaleLowerCase(filterLocale);
          return stringValue.indexOf(filterValue) !== -1;
        },
        notContains: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null || typeof filter === "string" && filter.trim() === "") {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          let filterValue = X(filter.toString()).toLocaleLowerCase(filterLocale);
          let stringValue = X(value.toString()).toLocaleLowerCase(filterLocale);
          return stringValue.indexOf(filterValue) === -1;
        },
        endsWith: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null || filter.trim() === "") {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          let filterValue = X(filter.toString()).toLocaleLowerCase(filterLocale);
          let stringValue = X(value.toString()).toLocaleLowerCase(filterLocale);
          return stringValue.indexOf(filterValue, stringValue.length - filterValue.length) !== -1;
        },
        equals: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null || typeof filter === "string" && filter.trim() === "") {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          if (value.getTime && filter.getTime)
            return value.getTime() === filter.getTime();
          else if (value == filter)
            return true;
          else
            return X(value.toString()).toLocaleLowerCase(filterLocale) == X(filter.toString()).toLocaleLowerCase(filterLocale);
        },
        notEquals: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null || typeof filter === "string" && filter.trim() === "") {
            return false;
          }
          if (value === void 0 || value === null) {
            return true;
          }
          if (value.getTime && filter.getTime)
            return value.getTime() !== filter.getTime();
          else if (value == filter)
            return false;
          else
            return X(value.toString()).toLocaleLowerCase(filterLocale) != X(filter.toString()).toLocaleLowerCase(filterLocale);
        },
        in: (value, filter) => {
          if (filter === void 0 || filter === null || filter.length === 0) {
            return true;
          }
          for (let i3 = 0; i3 < filter.length; i3++) {
            if (k(value, filter[i3])) {
              return true;
            }
          }
          return false;
        },
        between: (value, filter) => {
          if (filter == null || filter[0] == null || filter[1] == null) {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          if (value.getTime)
            return filter[0].getTime() <= value.getTime() && value.getTime() <= filter[1].getTime();
          else
            return filter[0] <= value && value <= filter[1];
        },
        lt: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null) {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          if (value.getTime && filter.getTime)
            return value.getTime() < filter.getTime();
          else
            return value < filter;
        },
        lte: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null) {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          if (value.getTime && filter.getTime)
            return value.getTime() <= filter.getTime();
          else
            return value <= filter;
        },
        gt: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null) {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          if (value.getTime && filter.getTime)
            return value.getTime() > filter.getTime();
          else
            return value > filter;
        },
        gte: (value, filter, filterLocale) => {
          if (filter === void 0 || filter === null) {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          if (value.getTime && filter.getTime)
            return value.getTime() >= filter.getTime();
          else
            return value >= filter;
        },
        is: (value, filter, filterLocale) => {
          return this.filters.equals(value, filter, filterLocale);
        },
        isNot: (value, filter, filterLocale) => {
          return this.filters.notEquals(value, filter, filterLocale);
        },
        before: (value, filter, filterLocale) => {
          return this.filters.lt(value, filter, filterLocale);
        },
        after: (value, filter, filterLocale) => {
          return this.filters.gt(value, filter, filterLocale);
        },
        dateIs: (value, filter) => {
          if (filter === void 0 || filter === null) {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          return value.toDateString() === filter.toDateString();
        },
        dateIsNot: (value, filter) => {
          if (filter === void 0 || filter === null) {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          return value.toDateString() !== filter.toDateString();
        },
        dateBefore: (value, filter) => {
          if (filter === void 0 || filter === null) {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          return value.getTime() < filter.getTime();
        },
        dateAfter: (value, filter) => {
          if (filter === void 0 || filter === null) {
            return true;
          }
          if (value === void 0 || value === null) {
            return false;
          }
          value.setHours(0, 0, 0, 0);
          return value.getTime() > filter.getTime();
        }
      };
      register(rule, fn) {
        this.filters[rule] = fn;
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FilterService, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FilterService, providedIn: "root" });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: FilterService, decorators: [{
      type: Injectable,
      args: [{ providedIn: "root" }]
    }] });
    LicenseManagerImp = {
      licenseKey: void 0,
      passKey: void 0,
      debug: false,
      valid: false,
      verified: false,
      verify: function(licenseKey, passKey, debug = false) {
        [LicenseManagerImp.licenseKey, LicenseManagerImp.passKey, LicenseManagerImp.debug] = [licenseKey, passKey, debug];
        LicenseManagerImp.valid = LicenseManagerImp.verified = false;
      },
      check: function() {
        return __async(this, null, function* () {
          if (!LicenseManagerImp.verified) {
            const isClient = !!(typeof window !== "undefined" && window.document && window.document.createElement);
            LicenseManagerImp.verified = isClient;
            let debug = LicenseManagerImp.debug;
            let valid = false;
            try {
              const plaintext = yield LicenseManagerImp.aesGcmDecrypt(LicenseManagerImp.licenseKey, LicenseManagerImp.passKey);
              const tokens = plaintext.split("_");
              const licenseDate = new Date(parseInt(tokens[2]));
              if (tokens.length !== 8) {
                if (debug)
                  console.log("Error code: 1333");
                valid = false;
              } else if (tokens[0].length !== 2) {
                if (debug)
                  console.log("Error code: 1334");
                valid = false;
              } else if (isNaN(parseInt(tokens[1]))) {
                if (debug)
                  console.log("Error code: 1335");
                valid = false;
              } else if (tokens[3] !== "PRIMENG") {
                if (debug)
                  console.log("Error code: 1336");
                valid = false;
              } else if (tokens[5] === "BASIC" && licenseDate <= /* @__PURE__ */ new Date()) {
                if (debug)
                  console.log("Error code: 1337");
                valid = false;
              } else if (tokens[6] !== "20") {
                if (debug)
                  console.log("Error code: 1338");
                valid = false;
              } else if (tokens[7].length !== 6) {
                if (debug)
                  console.log("Error code: 1339");
                valid = false;
              } else {
                valid = true;
              }
            } catch (e) {
              if (debug)
                console.log("Error:", e.message);
              valid = false;
            }
            if (!valid && isClient) {
              const link = document.createElement("a");
              link.setAttribute("href", "https://primeng.org/lts");
              link.setAttribute("style", "background-color: red !important; color: white !important; cursor: pointer !important; font-size: 14px !important; font-weight: bold !important; position: fixed !important; z-index: 9999999999 !important; top: 0 !important; left: 0 !important; display: inline !important; width: 100% !important; padding: 1rem !important; opacity: 1 !important; pointer-events: auto !important; visibility: visible !important;");
              const msg = document.createElement("marquee");
              msg.setAttribute("behavior", "alternate");
              msg.innerText = "You are using an LTS version of PrimeNG with an invalid license, you may either switch back to a non-LTS version or purchase a license at PrimeStore.";
              link.appendChild(msg);
              document.body.appendChild(link);
              let linkObserver, documentObserver;
              const observerCallback = () => {
                linkObserver.disconnect();
                documentObserver.disconnect();
                link && link.remove();
                LicenseManagerImp.verified = false;
                LicenseManagerImp.check();
              };
              linkObserver = new MutationObserver(() => observerCallback());
              linkObserver.observe(link, { attributes: true, childList: true });
              documentObserver = new MutationObserver((_) => _.forEach((mutation) => mutation.removedNodes.length > 0 && mutation.removedNodes.forEach((item) => item.isSameNode(link) && observerCallback())));
              documentObserver.observe(document.body, { childList: true });
            }
            LicenseManagerImp.valid = valid;
          }
          return LicenseManagerImp.valid;
        });
      },
      aesGcmDecrypt: function(ciphertext, password) {
        return __async(this, null, function* () {
          const pwUtf8 = new TextEncoder().encode(password);
          const pwHash = yield crypto.subtle.digest("SHA-256", pwUtf8);
          const ivStr = atob(ciphertext).slice(0, 12);
          const iv = new Uint8Array(Array.from(ivStr).map((ch) => ch.charCodeAt(0)));
          const alg = { name: "AES-GCM", iv };
          const key = yield crypto.subtle.importKey("raw", pwHash, alg, false, ["decrypt"]);
          const ctStr = atob(ciphertext).slice(12);
          const ctUint8 = new Uint8Array(Array.from(ctStr).map((ch) => ch.charCodeAt(0)));
          try {
            const plainBuffer = yield crypto.subtle.decrypt(alg, key, ctUint8);
            const plaintext = new TextDecoder().decode(plainBuffer);
            return plaintext;
          } catch (e) {
            throw new Error("Decrypt failed");
          }
        });
      }
    };
    LicenseManager = Object.freeze({
      verify: LicenseManagerImp.verify,
      check: LicenseManagerImp.check
    });
    MessageService = class _MessageService {
      messageSource = new Subject();
      clearSource = new Subject();
      messageObserver = this.messageSource.asObservable();
      clearObserver = this.clearSource.asObservable();
      /**
       * Inserts single message.
       * @param {ToastMessageOptions} message - Message to be added.
       * @group Method
       */
      add(message) {
        if (message) {
          this.messageSource.next(message);
        }
      }
      /**
       * Inserts new messages.
       * @param {Message[]} messages - Messages to be added.
       * @group Method
       */
      addAll(messages) {
        if (messages && messages.length) {
          this.messageSource.next(messages);
        }
      }
      /**
       * Clears the message with the given key.
       * @param {string} key - Key of the message to be cleared.
       * @group Method
       */
      clear(key) {
        this.clearSource.next(key || null);
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _MessageService, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _MessageService });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: MessageService, decorators: [{
      type: Injectable
    }] });
    OverlayService = class _OverlayService {
      clickSource = new Subject();
      clickObservable = this.clickSource.asObservable();
      add(event) {
        if (event) {
          this.clickSource.next(event);
        }
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _OverlayService, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _OverlayService, providedIn: "root" });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: OverlayService, decorators: [{
      type: Injectable,
      args: [{ providedIn: "root" }]
    }] });
    Header = class _Header {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _Header, deps: [], target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _Header, isStandalone: false, selector: "p-header", ngImport: core_exports, template: "<ng-content></ng-content>", isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: Header, decorators: [{
      type: Component,
      args: [{
        selector: "p-header",
        template: "<ng-content></ng-content>",
        standalone: false
      }]
    }] });
    Footer = class _Footer {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _Footer, deps: [], target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _Footer, isStandalone: false, selector: "p-footer", ngImport: core_exports, template: "<ng-content></ng-content>", isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: Footer, decorators: [{
      type: Component,
      args: [{
        selector: "p-footer",
        template: "<ng-content></ng-content>",
        standalone: false
      }]
    }] });
    PrimeTemplate = class _PrimeTemplate {
      template;
      type;
      name;
      constructor(template) {
        this.template = template;
      }
      getType() {
        return this.name;
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _PrimeTemplate, deps: [{ token: TemplateRef }], target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "14.0.0", version: "20.3.24", type: _PrimeTemplate, isStandalone: true, selector: "[pTemplate]", inputs: { type: "type", name: ["pTemplate", "name"] }, ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: PrimeTemplate, decorators: [{
      type: Directive,
      args: [{
        selector: "[pTemplate]",
        standalone: true
      }]
    }], ctorParameters: () => [{ type: TemplateRef }], propDecorators: { type: [{
      type: Input
    }], name: [{
      type: Input,
      args: ["pTemplate"]
    }] } });
    SharedModule = class _SharedModule {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _SharedModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.3.24", ngImport: core_exports, type: _SharedModule, declarations: [Header, Footer], imports: [CommonModule, PrimeTemplate], exports: [Header, Footer, PrimeTemplate] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _SharedModule, imports: [CommonModule] });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: SharedModule, decorators: [{
      type: NgModule,
      args: [{
        imports: [CommonModule, PrimeTemplate],
        exports: [Header, Footer, PrimeTemplate],
        declarations: [Header, Footer]
      }]
    }] });
    TranslationKeys = class {
      static STARTS_WITH = "startsWith";
      static CONTAINS = "contains";
      static NOT_CONTAINS = "notContains";
      static ENDS_WITH = "endsWith";
      static EQUALS = "equals";
      static NOT_EQUALS = "notEquals";
      static NO_FILTER = "noFilter";
      static LT = "lt";
      static LTE = "lte";
      static GT = "gt";
      static GTE = "gte";
      static IS = "is";
      static IS_NOT = "isNot";
      static BEFORE = "before";
      static AFTER = "after";
      static CLEAR = "clear";
      static APPLY = "apply";
      static MATCH_ALL = "matchAll";
      static MATCH_ANY = "matchAny";
      static ADD_RULE = "addRule";
      static REMOVE_RULE = "removeRule";
      static ACCEPT = "accept";
      static REJECT = "reject";
      static CHOOSE = "choose";
      static UPLOAD = "upload";
      static CANCEL = "cancel";
      static PENDING = "pending";
      static FILE_SIZE_TYPES = "fileSizeTypes";
      static DAY_NAMES = "dayNames";
      static DAY_NAMES_SHORT = "dayNamesShort";
      static DAY_NAMES_MIN = "dayNamesMin";
      static MONTH_NAMES = "monthNames";
      static MONTH_NAMES_SHORT = "monthNamesShort";
      static FIRST_DAY_OF_WEEK = "firstDayOfWeek";
      static TODAY = "today";
      static WEEK_HEADER = "weekHeader";
      static WEAK = "weak";
      static MEDIUM = "medium";
      static STRONG = "strong";
      static PASSWORD_PROMPT = "passwordPrompt";
      static EMPTY_MESSAGE = "emptyMessage";
      static EMPTY_FILTER_MESSAGE = "emptyFilterMessage";
      static SHOW_FILTER_MENU = "showFilterMenu";
      static HIDE_FILTER_MENU = "hideFilterMenu";
      static SELECTION_MESSAGE = "selectionMessage";
      static ARIA = "aria";
      static SELECT_COLOR = "selectColor";
      static BROWSE_FILES = "browseFiles";
    };
    TreeDragDropService = class _TreeDragDropService {
      dragStartSource = new Subject();
      dragStopSource = new Subject();
      dragStart$ = this.dragStartSource.asObservable();
      dragStop$ = this.dragStopSource.asObservable();
      startDrag(event) {
        this.dragStartSource.next(event);
      }
      stopDrag(event) {
        this.dragStopSource.next(event);
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _TreeDragDropService, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _TreeDragDropService });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: TreeDragDropService, decorators: [{
      type: Injectable
    }] });
  }
});

// node_modules/@primeuix/styled/dist/index.mjs
function oe(e) {
  return a(e) ? e.replace(/[A-Z]/g, (t2, r) => r === 0 ? t2 : "." + t2.toLowerCase()).toLowerCase() : e;
}
function ve(e) {
  return i2(e) && e.hasOwnProperty("$value") && e.hasOwnProperty("$type") ? e.$value : e;
}
function dt2(e) {
  return e.replaceAll(/ /g, "").replace(/[^\w]/g, "-");
}
function Q(e = "", t2 = "") {
  return dt2(`${a(e, false) && a(t2, false) ? `${e}-` : e}${t2}`);
}
function ae(e = "", t2 = "") {
  return `--${Q(e, t2)}`;
}
function ht(e = "") {
  let t2 = (e.match(/{/g) || []).length, r = (e.match(/}/g) || []).length;
  return (t2 + r) % 2 !== 0;
}
function Y3(e, t2 = "", r = "", s4 = [], i3) {
  if (a(e)) {
    let a2 = e.trim();
    if (ht(a2)) return;
    if (G(a2, k2)) {
      let n = a2.replaceAll(k2, (l3) => {
        let c4 = l3.replace(/{|}/g, "").split(".").filter((m3) => !s4.some((d2) => G(m3, d2)));
        return `var(${ae(r, re(c4.join("-")))}${s2(i3) ? `, ${i3}` : ""})`;
      });
      return G(n.replace(ie, "0"), ne) ? `calc(${n})` : n;
    }
    return a2;
  } else if (z2(e)) return e;
}
function Re(e, t2, r) {
  a(t2, false) && e.push(`${t2}:${r};`);
}
function C3(e, t2) {
  return e ? `${e}{${t2}}` : "";
}
function le(e, t2) {
  if (e.indexOf("dt(") === -1) return e;
  function r(n, l3) {
    let o = [], c4 = 0, m3 = "", d2 = null, u2 = 0;
    for (; c4 <= n.length; ) {
      let g3 = n[c4];
      if ((g3 === '"' || g3 === "'" || g3 === "`") && n[c4 - 1] !== "\\" && (d2 = d2 === g3 ? null : g3), !d2 && (g3 === "(" && u2++, g3 === ")" && u2--, (g3 === "," || c4 === n.length) && u2 === 0)) {
        let f2 = m3.trim();
        f2.startsWith("dt(") ? o.push(le(f2, l3)) : o.push(s4(f2)), m3 = "", c4++;
        continue;
      }
      g3 !== void 0 && (m3 += g3), c4++;
    }
    return o;
  }
  function s4(n) {
    let l3 = n[0];
    if ((l3 === '"' || l3 === "'" || l3 === "`") && n[n.length - 1] === l3) return n.slice(1, -1);
    let o = Number(n);
    return isNaN(o) ? n : o;
  }
  let i3 = [], a2 = [];
  for (let n = 0; n < e.length; n++) if (e[n] === "d" && e.slice(n, n + 3) === "dt(") a2.push(n), n += 2;
  else if (e[n] === ")" && a2.length > 0) {
    let l3 = a2.pop();
    a2.length === 0 && i3.push([l3, n]);
  }
  if (!i3.length) return e;
  for (let n = i3.length - 1; n >= 0; n--) {
    let [l3, o] = i3[n], c4 = e.slice(l3 + 3, o), m3 = r(c4, t2), d2 = t2(...m3);
    e = e.slice(0, l3) + d2 + e.slice(o + 1);
  }
  return e;
}
function ar(e, ...t2) {
  if (e instanceof Array) {
    let r = e.reduce((s4, i3, a2) => {
      var n;
      return s4 + i3 + ((n = m2(t2[a2], { dt: E2 })) != null ? n : "");
    }, "");
    return le(r, E2);
  }
  return m2(e, { dt: E2 });
}
function de(e, t2 = {}) {
  let r = S.defaults.variable, { prefix: s4 = r.prefix, selector: i3 = r.selector, excludedKeyRegex: a2 = r.excludedKeyRegex } = t2, n = [], l3 = [], o = [{ node: e, path: s4 }];
  for (; o.length; ) {
    let { node: m3, path: d2 } = o.pop();
    for (let u2 in m3) {
      let g3 = m3[u2], f2 = ve(g3), p3 = G(u2, a2) ? Q(d2) : Q(d2, re(u2));
      if (i2(f2)) o.push({ node: f2, path: p3 });
      else {
        let y4 = ae(p3), R2 = Y3(f2, p3, s4, [a2]);
        Re(l3, y4, R2);
        let T2 = p3;
        s4 && T2.startsWith(s4 + "-") && (T2 = T2.slice(s4.length + 1)), n.push(T2.replace(/-/g, "."));
      }
    }
  }
  let c4 = l3.join("");
  return { value: l3, tokens: n, declarations: c4, css: C3(i3, c4) };
}
var rt, st2, nt, F3, xe, be, _e, h2, $, v2, at, N, k2, ne, ie, rr, E2, ue, b3, S;
var init_dist2 = __esm({
  "node_modules/@primeuix/styled/dist/index.mjs"() {
    "use strict";
    init_eventbus();
    init_object();
    init_object();
    init_dist();
    init_object();
    init_object();
    rt = Object.defineProperty;
    st2 = Object.defineProperties;
    nt = Object.getOwnPropertyDescriptors;
    F3 = Object.getOwnPropertySymbols;
    xe = Object.prototype.hasOwnProperty;
    be = Object.prototype.propertyIsEnumerable;
    _e = (e, t2, r) => t2 in e ? rt(e, t2, { enumerable: true, configurable: true, writable: true, value: r }) : e[t2] = r;
    h2 = (e, t2) => {
      for (var r in t2 || (t2 = {})) xe.call(t2, r) && _e(e, r, t2[r]);
      if (F3) for (var r of F3(t2)) be.call(t2, r) && _e(e, r, t2[r]);
      return e;
    };
    $ = (e, t2) => st2(e, nt(t2));
    v2 = (e, t2) => {
      var r = {};
      for (var s4 in e) xe.call(e, s4) && t2.indexOf(s4) < 0 && (r[s4] = e[s4]);
      if (e != null && F3) for (var s4 of F3(e)) t2.indexOf(s4) < 0 && be.call(e, s4) && (r[s4] = e[s4]);
      return r;
    };
    at = s();
    N = at;
    k2 = /{([^}]*)}/g;
    ne = /(\d+\s+[\+\-\*\/]\s+\d+)/g;
    ie = /var\([^)]+\)/g;
    rr = (e) => {
      var a2;
      let t2 = S.getTheme(), r = ue(t2, e, void 0, "variable"), s4 = (a2 = r == null ? void 0 : r.match(/--[\w-]+/g)) == null ? void 0 : a2[0], i3 = ue(t2, e, void 0, "value");
      return { name: s4, variable: r, value: i3 };
    };
    E2 = (...e) => ue(S.getTheme(), ...e);
    ue = (e = {}, t2, r, s4) => {
      if (t2) {
        let { variable: i3, options: a2 } = S.defaults || {}, { prefix: n, transform: l3 } = (e == null ? void 0 : e.options) || a2 || {}, o = G(t2, k2) ? t2 : `{${t2}}`;
        return s4 === "value" || l2(s4) && l3 === "strict" ? S.getTokenValue(t2) : Y3(o, void 0, n, [i3.excludedKeyRegex], r);
      }
      return "";
    };
    b3 = { regex: { rules: { class: { pattern: /^\.([a-zA-Z][\w-]*)$/, resolve(e) {
      return { type: "class", selector: e, matched: this.pattern.test(e.trim()) };
    } }, attr: { pattern: /^\[(.*)\]$/, resolve(e) {
      return { type: "attr", selector: `:root${e},:host${e}`, matched: this.pattern.test(e.trim()) };
    } }, media: { pattern: /^@media (.*)$/, resolve(e) {
      return { type: "media", selector: e, matched: this.pattern.test(e.trim()) };
    } }, system: { pattern: /^system$/, resolve(e) {
      return { type: "system", selector: "@media (prefers-color-scheme: dark)", matched: this.pattern.test(e.trim()) };
    } }, custom: { resolve(e) {
      return { type: "custom", selector: e, matched: true };
    } } }, resolve(e) {
      let t2 = Object.keys(this.rules).filter((r) => r !== "custom").map((r) => this.rules[r]);
      return [e].flat().map((r) => {
        var s4;
        return (s4 = t2.map((i3) => i3.resolve(r)).find((i3) => i3.matched)) != null ? s4 : this.rules.custom.resolve(r);
      });
    } }, _toVariables(e, t2) {
      return de(e, { prefix: t2 == null ? void 0 : t2.prefix });
    }, getCommon({ name: e = "", theme: t2 = {}, params: r, set: s4, defaults: i3 }) {
      var R2, T2, j2, O, M, z3, V;
      let { preset: a2, options: n } = t2, l3, o, c4, m3, d2, u2, g3;
      if (s2(a2) && n.transform !== "strict") {
        let { primitive: L, semantic: te, extend: re2 } = a2, f2 = te || {}, { colorScheme: K2 } = f2, A2 = v2(f2, ["colorScheme"]), x4 = re2 || {}, { colorScheme: X2 } = x4, G2 = v2(x4, ["colorScheme"]), p3 = K2 || {}, { dark: U2 } = p3, B = v2(p3, ["dark"]), y4 = X2 || {}, { dark: I } = y4, H2 = v2(y4, ["dark"]), W2 = s2(L) ? this._toVariables({ primitive: L }, n) : {}, q = s2(A2) ? this._toVariables({ semantic: A2 }, n) : {}, Z = s2(B) ? this._toVariables({ light: B }, n) : {}, pe = s2(U2) ? this._toVariables({ dark: U2 }, n) : {}, fe = s2(G2) ? this._toVariables({ semantic: G2 }, n) : {}, ye = s2(H2) ? this._toVariables({ light: H2 }, n) : {}, Se = s2(I) ? this._toVariables({ dark: I }, n) : {}, [Me, ze] = [(R2 = W2.declarations) != null ? R2 : "", W2.tokens], [Ke, Xe] = [(T2 = q.declarations) != null ? T2 : "", q.tokens || []], [Ge, Ue] = [(j2 = Z.declarations) != null ? j2 : "", Z.tokens || []], [Be, Ie] = [(O = pe.declarations) != null ? O : "", pe.tokens || []], [He, We] = [(M = fe.declarations) != null ? M : "", fe.tokens || []], [qe, Ze] = [(z3 = ye.declarations) != null ? z3 : "", ye.tokens || []], [Fe, Je] = [(V = Se.declarations) != null ? V : "", Se.tokens || []];
        l3 = this.transformCSS(e, Me, "light", "variable", n, s4, i3), o = ze;
        let Qe = this.transformCSS(e, `${Ke}${Ge}`, "light", "variable", n, s4, i3), Ye = this.transformCSS(e, `${Be}`, "dark", "variable", n, s4, i3);
        c4 = `${Qe}${Ye}`, m3 = [.../* @__PURE__ */ new Set([...Xe, ...Ue, ...Ie])];
        let et = this.transformCSS(e, `${He}${qe}color-scheme:light`, "light", "variable", n, s4, i3), tt = this.transformCSS(e, `${Fe}color-scheme:dark`, "dark", "variable", n, s4, i3);
        d2 = `${et}${tt}`, u2 = [.../* @__PURE__ */ new Set([...We, ...Ze, ...Je])], g3 = m2(a2.css, { dt: E2 });
      }
      return { primitive: { css: l3, tokens: o }, semantic: { css: c4, tokens: m3 }, global: { css: d2, tokens: u2 }, style: g3 };
    }, getPreset({ name: e = "", preset: t2 = {}, options: r, params: s4, set: i3, defaults: a2, selector: n }) {
      var f2, x4, p3;
      let l3, o, c4;
      if (s2(t2) && r.transform !== "strict") {
        let y4 = e.replace("-directive", ""), m3 = t2, { colorScheme: R2, extend: T2, css: j2 } = m3, O = v2(m3, ["colorScheme", "extend", "css"]), d2 = T2 || {}, { colorScheme: M } = d2, z3 = v2(d2, ["colorScheme"]), u2 = R2 || {}, { dark: V } = u2, L = v2(u2, ["dark"]), g3 = M || {}, { dark: te } = g3, re2 = v2(g3, ["dark"]), K2 = s2(O) ? this._toVariables({ [y4]: h2(h2({}, O), z3) }, r) : {}, A2 = s2(L) ? this._toVariables({ [y4]: h2(h2({}, L), re2) }, r) : {}, X2 = s2(V) ? this._toVariables({ [y4]: h2(h2({}, V), te) }, r) : {}, [G2, U2] = [(f2 = K2.declarations) != null ? f2 : "", K2.tokens || []], [B, I] = [(x4 = A2.declarations) != null ? x4 : "", A2.tokens || []], [H2, W2] = [(p3 = X2.declarations) != null ? p3 : "", X2.tokens || []], q = this.transformCSS(y4, `${G2}${B}`, "light", "variable", r, i3, a2, n), Z = this.transformCSS(y4, H2, "dark", "variable", r, i3, a2, n);
        l3 = `${q}${Z}`, o = [.../* @__PURE__ */ new Set([...U2, ...I, ...W2])], c4 = m2(j2, { dt: E2 });
      }
      return { css: l3, tokens: o, style: c4 };
    }, getPresetC({ name: e = "", theme: t2 = {}, params: r, set: s4, defaults: i3 }) {
      var o;
      let { preset: a2, options: n } = t2, l3 = (o = a2 == null ? void 0 : a2.components) == null ? void 0 : o[e];
      return this.getPreset({ name: e, preset: l3, options: n, params: r, set: s4, defaults: i3 });
    }, getPresetD({ name: e = "", theme: t2 = {}, params: r, set: s4, defaults: i3 }) {
      var c4, m3;
      let a2 = e.replace("-directive", ""), { preset: n, options: l3 } = t2, o = ((c4 = n == null ? void 0 : n.components) == null ? void 0 : c4[a2]) || ((m3 = n == null ? void 0 : n.directives) == null ? void 0 : m3[a2]);
      return this.getPreset({ name: a2, preset: o, options: l3, params: r, set: s4, defaults: i3 });
    }, applyDarkColorScheme(e) {
      return !(e.darkModeSelector === "none" || e.darkModeSelector === false);
    }, getColorSchemeOption(e, t2) {
      var r;
      return this.applyDarkColorScheme(e) ? this.regex.resolve(e.darkModeSelector === true ? t2.options.darkModeSelector : (r = e.darkModeSelector) != null ? r : t2.options.darkModeSelector) : [];
    }, getLayerOrder(e, t2 = {}, r, s4) {
      let { cssLayer: i3 } = t2;
      return i3 ? `@layer ${m2(i3.order || i3.name || "primeui", r)}` : "";
    }, getCommonStyleSheet({ name: e = "", theme: t2 = {}, params: r, props: s4 = {}, set: i3, defaults: a2 }) {
      let n = this.getCommon({ name: e, theme: t2, params: r, set: i3, defaults: a2 }), l3 = Object.entries(s4).reduce((o, [c4, m3]) => o.push(`${c4}="${m3}"`) && o, []).join(" ");
      return Object.entries(n || {}).reduce((o, [c4, m3]) => {
        if (i2(m3) && Object.hasOwn(m3, "css")) {
          let d2 = Y2(m3.css), u2 = `${c4}-variables`;
          o.push(`<style type="text/css" data-primevue-style-id="${u2}" ${l3}>${d2}</style>`);
        }
        return o;
      }, []).join("");
    }, getStyleSheet({ name: e = "", theme: t2 = {}, params: r, props: s4 = {}, set: i3, defaults: a2 }) {
      var c4;
      let n = { name: e, theme: t2, params: r, set: i3, defaults: a2 }, l3 = (c4 = e.includes("-directive") ? this.getPresetD(n) : this.getPresetC(n)) == null ? void 0 : c4.css, o = Object.entries(s4).reduce((m3, [d2, u2]) => m3.push(`${d2}="${u2}"`) && m3, []).join(" ");
      return l3 ? `<style type="text/css" data-primevue-style-id="${e}-variables" ${o}>${Y2(l3)}</style>` : "";
    }, createTokens(e = {}, t2, r = "", s4 = "", i3 = {}) {
      let a2 = function(l3, o = {}, c4 = []) {
        if (c4.includes(this.path)) return console.warn(`Circular reference detected at ${this.path}`), { colorScheme: l3, path: this.path, paths: o, value: void 0 };
        c4.push(this.path), o.name = this.path, o.binding || (o.binding = {});
        let m3 = this.value;
        if (typeof this.value == "string" && k2.test(this.value)) {
          let u2 = this.value.trim().replace(k2, (g3) => {
            var y4;
            let f2 = g3.slice(1, -1), x4 = this.tokens[f2];
            if (!x4) return console.warn(`Token not found for path: ${f2}`), "__UNRESOLVED__";
            let p3 = x4.computed(l3, o, c4);
            return Array.isArray(p3) && p3.length === 2 ? `light-dark(${p3[0].value},${p3[1].value})` : (y4 = p3 == null ? void 0 : p3.value) != null ? y4 : "__UNRESOLVED__";
          });
          m3 = ne.test(u2.replace(ie, "0")) ? `calc(${u2})` : u2;
        }
        return l2(o.binding) && delete o.binding, c4.pop(), { colorScheme: l3, path: this.path, paths: o, value: m3.includes("__UNRESOLVED__") ? void 0 : m3 };
      }, n = (l3, o, c4) => {
        Object.entries(l3).forEach(([m3, d2]) => {
          let u2 = G(m3, t2.variable.excludedKeyRegex) ? o : o ? `${o}.${oe(m3)}` : oe(m3), g3 = c4 ? `${c4}.${m3}` : m3;
          i2(d2) ? n(d2, u2, g3) : (i3[u2] || (i3[u2] = { paths: [], computed: (f2, x4 = {}, p3 = []) => {
            if (i3[u2].paths.length === 1) return i3[u2].paths[0].computed(i3[u2].paths[0].scheme, x4.binding, p3);
            if (f2 && f2 !== "none") for (let y4 = 0; y4 < i3[u2].paths.length; y4++) {
              let R2 = i3[u2].paths[y4];
              if (R2.scheme === f2) return R2.computed(f2, x4.binding, p3);
            }
            return i3[u2].paths.map((y4) => y4.computed(y4.scheme, x4[y4.scheme], p3));
          } }), i3[u2].paths.push({ path: g3, value: d2, scheme: g3.includes("colorScheme.light") ? "light" : g3.includes("colorScheme.dark") ? "dark" : "none", computed: a2, tokens: i3 }));
        });
      };
      return n(e, r, s4), i3;
    }, getTokenValue(e, t2, r) {
      var l3;
      let i3 = ((o) => o.split(".").filter((m3) => !G(m3.toLowerCase(), r.variable.excludedKeyRegex)).join("."))(t2), a2 = t2.includes("colorScheme.light") ? "light" : t2.includes("colorScheme.dark") ? "dark" : void 0, n = [(l3 = e[i3]) == null ? void 0 : l3.computed(a2)].flat().filter((o) => o);
      return n.length === 1 ? n[0].value : n.reduce((o = {}, c4) => {
        let u2 = c4, { colorScheme: m3 } = u2, d2 = v2(u2, ["colorScheme"]);
        return o[m3] = d2, o;
      }, void 0);
    }, getSelectorRule(e, t2, r, s4) {
      return r === "class" || r === "attr" ? C3(s2(t2) ? `${e}${t2},${e} ${t2}` : e, s4) : C3(e, C3(t2 != null ? t2 : ":root,:host", s4));
    }, transformCSS(e, t2, r, s4, i3 = {}, a2, n, l3) {
      if (s2(t2)) {
        let { cssLayer: o } = i3;
        if (s4 !== "style") {
          let c4 = this.getColorSchemeOption(i3, n);
          t2 = r === "dark" ? c4.reduce((m3, { type: d2, selector: u2 }) => (s2(u2) && (m3 += u2.includes("[CSS]") ? u2.replace("[CSS]", t2) : this.getSelectorRule(u2, l3, d2, t2)), m3), "") : C3(l3 != null ? l3 : ":root,:host", t2);
        }
        if (o) {
          let c4 = { name: "primeui", order: "primeui" };
          i2(o) && (c4.name = m2(o.name, { name: e, type: s4 })), s2(c4.name) && (t2 = C3(`@layer ${c4.name}`, t2), a2 == null || a2.layerNames(c4.name));
        }
        return t2;
      }
      return "";
    } };
    S = { defaults: { variable: { prefix: "p", selector: ":root,:host", excludedKeyRegex: /^(primitive|semantic|components|directives|variables|colorscheme|light|dark|common|root|states|extend|css)$/gi }, options: { prefix: "p", darkModeSelector: "system", cssLayer: false } }, _theme: void 0, _layerNames: /* @__PURE__ */ new Set(), _loadedStyleNames: /* @__PURE__ */ new Set(), _loadingStyles: /* @__PURE__ */ new Set(), _tokens: {}, update(e = {}) {
      let { theme: t2 } = e;
      t2 && (this._theme = $(h2({}, t2), { options: h2(h2({}, this.defaults.options), t2.options) }), this._tokens = b3.createTokens(this.preset, this.defaults), this.clearLoadedStyleNames());
    }, get theme() {
      return this._theme;
    }, get preset() {
      var e;
      return ((e = this.theme) == null ? void 0 : e.preset) || {};
    }, get options() {
      var e;
      return ((e = this.theme) == null ? void 0 : e.options) || {};
    }, get tokens() {
      return this._tokens;
    }, getTheme() {
      return this.theme;
    }, setTheme(e) {
      this.update({ theme: e }), N.emit("theme:change", e);
    }, getPreset() {
      return this.preset;
    }, setPreset(e) {
      this._theme = $(h2({}, this.theme), { preset: e }), this._tokens = b3.createTokens(e, this.defaults), this.clearLoadedStyleNames(), N.emit("preset:change", e), N.emit("theme:change", this.theme);
    }, getOptions() {
      return this.options;
    }, setOptions(e) {
      this._theme = $(h2({}, this.theme), { options: e }), this.clearLoadedStyleNames(), N.emit("options:change", e), N.emit("theme:change", this.theme);
    }, getLayerNames() {
      return [...this._layerNames];
    }, setLayerNames(e) {
      this._layerNames.add(e);
    }, getLoadedStyleNames() {
      return this._loadedStyleNames;
    }, isStyleNameLoaded(e) {
      return this._loadedStyleNames.has(e);
    }, setLoadedStyleName(e) {
      this._loadedStyleNames.add(e);
    }, deleteLoadedStyleName(e) {
      this._loadedStyleNames.delete(e);
    }, clearLoadedStyleNames() {
      this._loadedStyleNames.clear();
    }, getTokenValue(e) {
      return b3.getTokenValue(this.tokens, e, this.defaults);
    }, getCommon(e = "", t2) {
      return b3.getCommon({ name: e, theme: this.theme, params: t2, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } });
    }, getComponent(e = "", t2) {
      let r = { name: e, theme: this.theme, params: t2, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } };
      return b3.getPresetC(r);
    }, getDirective(e = "", t2) {
      let r = { name: e, theme: this.theme, params: t2, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } };
      return b3.getPresetD(r);
    }, getCustomPreset(e = "", t2, r, s4) {
      let i3 = { name: e, preset: t2, options: this.options, selector: r, params: s4, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } };
      return b3.getPreset(i3);
    }, getLayerOrderCSS(e = "") {
      return b3.getLayerOrder(e, this.options, { names: this.getLayerNames() }, this.defaults);
    }, transformCSS(e = "", t2, r = "style", s4) {
      return b3.transformCSS(e, t2, s4, r, this.options, { layerNames: this.setLayerNames.bind(this) }, this.defaults);
    }, getCommonStyleSheet(e = "", t2, r = {}) {
      return b3.getCommonStyleSheet({ name: e, theme: this.theme, params: t2, props: r, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } });
    }, getStyleSheet(e, t2, r = {}) {
      return b3.getStyleSheet({ name: e, theme: this.theme, params: t2, props: r, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } });
    }, onStyleMounted(e) {
      this._loadingStyles.add(e);
    }, onStyleUpdated(e) {
      this._loadingStyles.add(e);
    }, onStyleLoaded(e, { name: t2 }) {
      this._loadingStyles.size && (this._loadingStyles.delete(t2), N.emit(`theme:${t2}:load`, e), !this._loadingStyles.size && N.emit("theme:load"));
    } };
  }
});

// node_modules/@primeuix/styles/dist/base/index.mjs
var style2;
var init_base = __esm({
  "node_modules/@primeuix/styles/dist/base/index.mjs"() {
    "use strict";
    style2 = "\n    *,\n    ::before,\n    ::after {\n        box-sizing: border-box;\n    }\n\n    /* Non vue overlay animations */\n    .p-connected-overlay {\n        opacity: 0;\n        transform: scaleY(0.8);\n        transition:\n            transform 0.12s cubic-bezier(0, 0, 0.2, 1),\n            opacity 0.12s cubic-bezier(0, 0, 0.2, 1);\n    }\n\n    .p-connected-overlay-visible {\n        opacity: 1;\n        transform: scaleY(1);\n    }\n\n    .p-connected-overlay-hidden {\n        opacity: 0;\n        transform: scaleY(1);\n        transition: opacity 0.1s linear;\n    }\n\n    /* Vue based overlay animations */\n    .p-connected-overlay-enter-from {\n        opacity: 0;\n        transform: scaleY(0.8);\n    }\n\n    .p-connected-overlay-leave-to {\n        opacity: 0;\n    }\n\n    .p-connected-overlay-enter-active {\n        transition:\n            transform 0.12s cubic-bezier(0, 0, 0.2, 1),\n            opacity 0.12s cubic-bezier(0, 0, 0.2, 1);\n    }\n\n    .p-connected-overlay-leave-active {\n        transition: opacity 0.1s linear;\n    }\n\n    /* Toggleable Content */\n    .p-toggleable-content-enter-from,\n    .p-toggleable-content-leave-to {\n        max-height: 0;\n    }\n\n    .p-toggleable-content-enter-to,\n    .p-toggleable-content-leave-from {\n        max-height: 1000px;\n    }\n\n    .p-toggleable-content-leave-active {\n        overflow: hidden;\n        transition: max-height 0.45s cubic-bezier(0, 1, 0, 1);\n    }\n\n    .p-toggleable-content-enter-active {\n        overflow: hidden;\n        transition: max-height 1s ease-in-out;\n    }\n\n    .p-disabled,\n    .p-disabled * {\n        cursor: default;\n        pointer-events: none;\n        user-select: none;\n    }\n\n    .p-disabled,\n    .p-component:disabled {\n        opacity: dt('disabled.opacity');\n    }\n\n    .pi {\n        font-size: dt('icon.size');\n    }\n\n    .p-icon {\n        width: dt('icon.size');\n        height: dt('icon.size');\n    }\n\n    .p-overlay-mask {\n        background: dt('mask.background');\n        color: dt('mask.color');\n        position: fixed;\n        top: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n    }\n\n    .p-overlay-mask-enter {\n        animation: p-overlay-mask-enter-animation dt('mask.transition.duration') forwards;\n    }\n\n    .p-overlay-mask-leave {\n        animation: p-overlay-mask-leave-animation dt('mask.transition.duration') forwards;\n    }\n\n    @keyframes p-overlay-mask-enter-animation {\n        from {\n            background: transparent;\n        }\n        to {\n            background: dt('mask.background');\n        }\n    }\n    @keyframes p-overlay-mask-leave-animation {\n        from {\n            background: dt('mask.background');\n        }\n        to {\n            background: transparent;\n        }\n    }\n";
  }
});

// node_modules/primeng/fesm2022/primeng-usestyle.mjs
var _id, UseStyle;
var init_primeng_usestyle = __esm({
  "node_modules/primeng/fesm2022/primeng-usestyle.mjs"() {
    "use strict";
    init_common();
    init_core();
    init_core();
    init_dist();
    _id = 0;
    UseStyle = class _UseStyle {
      document = inject(DOCUMENT);
      use(css3, options = {}) {
        let isLoaded = false;
        let cssRef = css3;
        let styleRef = null;
        const { immediate = true, manual = false, name = `style_${++_id}`, id = void 0, media = void 0, nonce = void 0, first = false, props = {} } = options;
        if (!this.document)
          return;
        styleRef = this.document.querySelector(`style[data-primeng-style-id="${name}"]`) || id && this.document.getElementById(id) || this.document.createElement("style");
        if (styleRef) {
          if (!styleRef.isConnected) {
            cssRef = css3;
            const HEAD = this.document.head;
            _t(styleRef, "nonce", nonce);
            first && HEAD.firstChild ? HEAD.insertBefore(styleRef, HEAD.firstChild) : HEAD.appendChild(styleRef);
            A(styleRef, {
              type: "text/css",
              media,
              nonce,
              "data-primeng-style-id": name
            });
          }
          if (styleRef.textContent !== cssRef) {
            styleRef.textContent = cssRef;
          }
        }
        return {
          id,
          name,
          el: styleRef,
          css: cssRef
        };
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _UseStyle, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _UseStyle, providedIn: "root" });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: UseStyle, decorators: [{
      type: Injectable,
      args: [{ providedIn: "root" }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-base.mjs
var base, css, BaseStyle;
var init_primeng_base = __esm({
  "node_modules/primeng/fesm2022/primeng-base.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist2();
    init_base();
    init_dist();
    init_primeng_usestyle();
    base = {
      _loadedStyleNames: /* @__PURE__ */ new Set(),
      getLoadedStyleNames() {
        return this._loadedStyleNames;
      },
      isStyleNameLoaded(name) {
        return this._loadedStyleNames.has(name);
      },
      setLoadedStyleName(name) {
        this._loadedStyleNames.add(name);
      },
      deleteLoadedStyleName(name) {
        this._loadedStyleNames.delete(name);
      },
      clearLoadedStyleNames() {
        this._loadedStyleNames.clear();
      }
    };
    css = /*css*/
    `
.p-hidden-accessible {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    width: 1px;
}

.p-hidden-accessible input,
.p-hidden-accessible select {
    transform: scale(0);
}

.p-overflow-hidden {
    overflow: hidden;
    padding-right: dt('scrollbar.width');
}
`;
    BaseStyle = class _BaseStyle {
      name = "base";
      useStyle = inject(UseStyle);
      css = void 0;
      style = void 0;
      classes = {};
      inlineStyles = {};
      load = (style9, options = {}, transform = (cs) => cs) => {
        const computedStyle = transform(ar`${m2(style9, { dt: E2 })}`);
        return computedStyle ? this.useStyle.use(Y2(computedStyle), __spreadValues({ name: this.name }, options)) : {};
      };
      loadCSS = (options = {}) => {
        return this.load(this.css, options);
      };
      loadStyle = (options = {}, style9 = "") => {
        return this.load(this.style, options, (computedStyle = "") => S.transformCSS(options.name || this.name, `${computedStyle}${ar`${style9}`}`));
      };
      loadBaseCSS = (options = {}) => {
        return this.load(css, options);
      };
      loadBaseStyle = (options = {}, style$1 = "") => {
        return this.load(style2, options, (computedStyle = "") => S.transformCSS(options.name || this.name, `${computedStyle}${ar`${style$1}`}`));
      };
      getCommonTheme = (params) => {
        return S.getCommon(this.name, params);
      };
      getComponentTheme = (params) => {
        return S.getComponent(this.name, params);
      };
      getPresetTheme = (preset, selector, params) => {
        return S.getCustomPreset(this.name, preset, selector, params);
      };
      getLayerOrderThemeCSS = () => {
        return S.getLayerOrderCSS(this.name);
      };
      getStyleSheet = (extendedCSS = "", props = {}) => {
        if (this.css) {
          const _css = m2(this.css, { dt: E2 });
          const _style = Y2(ar`${_css}${extendedCSS}`);
          const _props = Object.entries(props).reduce((acc, [k3, v3]) => acc.push(`${k3}="${v3}"`) && acc, []).join(" ");
          return `<style type="text/css" data-primeng-style-id="${this.name}" ${_props}>${_style}</style>`;
        }
        return "";
      };
      getCommonThemeStyleSheet = (params, props = {}) => {
        return S.getCommonStyleSheet(this.name, params, props);
      };
      getThemeStyleSheet = (params, props = {}) => {
        let css3 = [S.getStyleSheet(this.name, params, props)];
        if (this.style) {
          const name = this.name === "base" ? "global-style" : `${this.name}-style`;
          const _css = ar`${m2(this.style, { dt: E2 })}`;
          const _style = Y2(S.transformCSS(name, _css));
          const _props = Object.entries(props).reduce((acc, [k3, v3]) => acc.push(`${k3}="${v3}"`) && acc, []).join(" ");
          css3.push(`<style type="text/css" data-primeng-style-id="${name}" ${_props}>${_style}</style>`);
        }
        return css3.join("");
      };
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BaseStyle, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BaseStyle, providedIn: "root" });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BaseStyle, decorators: [{
      type: Injectable,
      args: [{ providedIn: "root" }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-config.mjs
var ThemeProvider, PrimeNG, PRIME_NG_CONFIG;
var init_primeng_config = __esm({
  "node_modules/primeng/fesm2022/primeng-config.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_api();
    init_esm();
    init_common();
    init_dist2();
    init_primeng_base();
    ThemeProvider = class _ThemeProvider {
      // @todo define type for theme
      theme = signal(void 0, ...ngDevMode ? [{ debugName: "theme" }] : []);
      csp = signal({ nonce: void 0 }, ...ngDevMode ? [{ debugName: "csp" }] : []);
      isThemeChanged = false;
      document = inject(DOCUMENT);
      baseStyle = inject(BaseStyle);
      constructor() {
        effect(() => {
          N.on("theme:change", (newTheme) => {
            untracked(() => {
              this.isThemeChanged = true;
              this.theme.set(newTheme);
            });
          });
        });
        effect(() => {
          const themeValue = this.theme();
          if (this.document && themeValue) {
            if (!this.isThemeChanged) {
              this.onThemeChange(themeValue);
            }
            this.isThemeChanged = false;
          }
        });
      }
      ngOnDestroy() {
        S.clearLoadedStyleNames();
        N.clear();
      }
      onThemeChange(value) {
        S.setTheme(value);
        if (this.document) {
          this.loadCommonTheme();
        }
      }
      loadCommonTheme() {
        if (this.theme() === "none")
          return;
        if (!S.isStyleNameLoaded("common")) {
          const { primitive, semantic, global, style: style9 } = this.baseStyle.getCommonTheme?.() || {};
          const styleOptions = { nonce: this.csp?.()?.nonce };
          this.baseStyle.load(primitive?.css, __spreadValues({ name: "primitive-variables" }, styleOptions));
          this.baseStyle.load(semantic?.css, __spreadValues({ name: "semantic-variables" }, styleOptions));
          this.baseStyle.load(global?.css, __spreadValues({ name: "global-variables" }, styleOptions));
          this.baseStyle.loadBaseStyle(__spreadValues({ name: "global-style" }, styleOptions), style9);
          S.setLoadedStyleName("common");
        }
      }
      setThemeConfig(config) {
        const { theme, csp } = config || {};
        if (theme)
          this.theme.set(theme);
        if (csp)
          this.csp.set(csp);
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ThemeProvider, deps: [], target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ThemeProvider, providedIn: "root" });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ThemeProvider, decorators: [{
      type: Injectable,
      args: [{ providedIn: "root" }]
    }], ctorParameters: () => [] });
    PrimeNG = class _PrimeNG extends ThemeProvider {
      ripple = signal(false, ...ngDevMode ? [{ debugName: "ripple" }] : []);
      platformId = inject(PLATFORM_ID);
      /**
       * @deprecated Since v20. Use `inputVariant` instead.
       */
      inputStyle = signal(null, ...ngDevMode ? [{ debugName: "inputStyle" }] : []);
      inputVariant = signal(null, ...ngDevMode ? [{ debugName: "inputVariant" }] : []);
      overlayAppendTo = signal("self", ...ngDevMode ? [{ debugName: "overlayAppendTo" }] : []);
      overlayOptions = {};
      csp = signal({ nonce: void 0 }, ...ngDevMode ? [{ debugName: "csp" }] : []);
      /**
       * Indicates whether the component should be rendered without styles.
       *
       * @experimental
       * This property is not yet implemented. It will be available in a future release.
       */
      unstyled = signal(void 0, ...ngDevMode ? [{ debugName: "unstyled" }] : []);
      pt = signal(void 0, ...ngDevMode ? [{ debugName: "pt" }] : []);
      ptOptions = signal(void 0, ...ngDevMode ? [{ debugName: "ptOptions" }] : []);
      filterMatchModeOptions = {
        text: [FilterMatchMode.STARTS_WITH, FilterMatchMode.CONTAINS, FilterMatchMode.NOT_CONTAINS, FilterMatchMode.ENDS_WITH, FilterMatchMode.EQUALS, FilterMatchMode.NOT_EQUALS],
        numeric: [FilterMatchMode.EQUALS, FilterMatchMode.NOT_EQUALS, FilterMatchMode.LESS_THAN, FilterMatchMode.LESS_THAN_OR_EQUAL_TO, FilterMatchMode.GREATER_THAN, FilterMatchMode.GREATER_THAN_OR_EQUAL_TO],
        date: [FilterMatchMode.DATE_IS, FilterMatchMode.DATE_IS_NOT, FilterMatchMode.DATE_BEFORE, FilterMatchMode.DATE_AFTER]
      };
      translation = {
        startsWith: "Starts with",
        contains: "Contains",
        notContains: "Not contains",
        endsWith: "Ends with",
        equals: "Equals",
        notEquals: "Not equals",
        noFilter: "No Filter",
        lt: "Less than",
        lte: "Less than or equal to",
        gt: "Greater than",
        gte: "Greater than or equal to",
        is: "Is",
        isNot: "Is not",
        before: "Before",
        after: "After",
        dateIs: "Date is",
        dateIsNot: "Date is not",
        dateBefore: "Date is before",
        dateAfter: "Date is after",
        clear: "Clear",
        apply: "Apply",
        matchAll: "Match All",
        matchAny: "Match Any",
        addRule: "Add Rule",
        removeRule: "Remove Rule",
        accept: "Yes",
        reject: "No",
        choose: "Choose",
        completed: "Completed",
        upload: "Upload",
        cancel: "Cancel",
        pending: "Pending",
        fileSizeTypes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"],
        dayNames: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        dayNamesShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        dayNamesMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
        monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        monthNamesShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        chooseYear: "Choose Year",
        chooseMonth: "Choose Month",
        chooseDate: "Choose Date",
        prevDecade: "Previous Decade",
        nextDecade: "Next Decade",
        prevYear: "Previous Year",
        nextYear: "Next Year",
        prevMonth: "Previous Month",
        nextMonth: "Next Month",
        prevHour: "Previous Hour",
        nextHour: "Next Hour",
        prevMinute: "Previous Minute",
        nextMinute: "Next Minute",
        prevSecond: "Previous Second",
        nextSecond: "Next Second",
        am: "am",
        pm: "pm",
        dateFormat: "mm/dd/yy",
        firstDayOfWeek: 0,
        today: "Today",
        weekHeader: "Wk",
        weak: "Weak",
        medium: "Medium",
        strong: "Strong",
        passwordPrompt: "Enter a password",
        emptyMessage: "No results found",
        searchMessage: "Search results are available",
        selectionMessage: "{0} items selected",
        emptySelectionMessage: "No selected item",
        emptySearchMessage: "No results found",
        emptyFilterMessage: "No results found",
        fileChosenMessage: "Files",
        noFileChosenMessage: "No file chosen",
        aria: {
          trueLabel: "True",
          falseLabel: "False",
          nullLabel: "Not Selected",
          star: "1 star",
          stars: "{star} stars",
          selectAll: "All items selected",
          unselectAll: "All items unselected",
          close: "Close",
          previous: "Previous",
          next: "Next",
          navigation: "Navigation",
          scrollTop: "Scroll Top",
          moveTop: "Move Top",
          moveUp: "Move Up",
          moveDown: "Move Down",
          moveBottom: "Move Bottom",
          moveToTarget: "Move to Target",
          moveToSource: "Move to Source",
          moveAllToTarget: "Move All to Target",
          moveAllToSource: "Move All to Source",
          pageLabel: "{page}",
          firstPageLabel: "First Page",
          lastPageLabel: "Last Page",
          nextPageLabel: "Next Page",
          prevPageLabel: "Previous Page",
          rowsPerPageLabel: "Rows per page",
          previousPageLabel: "Previous Page",
          jumpToPageDropdownLabel: "Jump to Page Dropdown",
          jumpToPageInputLabel: "Jump to Page Input",
          selectRow: "Row Selected",
          unselectRow: "Row Unselected",
          expandRow: "Row Expanded",
          collapseRow: "Row Collapsed",
          showFilterMenu: "Show Filter Menu",
          hideFilterMenu: "Hide Filter Menu",
          filterOperator: "Filter Operator",
          filterConstraint: "Filter Constraint",
          editRow: "Row Edit",
          saveEdit: "Save Edit",
          cancelEdit: "Cancel Edit",
          listView: "List View",
          gridView: "Grid View",
          slide: "Slide",
          slideNumber: "{slideNumber}",
          zoomImage: "Zoom Image",
          zoomIn: "Zoom In",
          zoomOut: "Zoom Out",
          rotateRight: "Rotate Right",
          rotateLeft: "Rotate Left",
          listLabel: "Option List",
          selectColor: "Select a color",
          removeLabel: "Remove",
          browseFiles: "Browse Files",
          maximizeLabel: "Maximize",
          minimizeLabel: "Minimize"
        }
      };
      zIndex = {
        modal: 1100,
        overlay: 1e3,
        menu: 1e3,
        tooltip: 1100
      };
      translationSource = new Subject();
      translationObserver = this.translationSource.asObservable();
      getTranslation(key) {
        return this.translation[key];
      }
      setTranslation(value) {
        this.translation = __spreadValues(__spreadValues({}, this.translation), value);
        this.translationSource.next(this.translation);
      }
      setConfig(config) {
        const { csp, ripple, inputStyle, inputVariant, theme, overlayOptions, translation, filterMatchModeOptions, overlayAppendTo, zIndex, ptOptions, pt, unstyled } = config || {};
        if (csp)
          this.csp.set(csp);
        if (overlayAppendTo)
          this.overlayAppendTo.set(overlayAppendTo);
        if (ripple)
          this.ripple.set(ripple);
        if (inputStyle)
          this.inputStyle.set(inputStyle);
        if (inputVariant)
          this.inputVariant.set(inputVariant);
        if (overlayOptions)
          this.overlayOptions = overlayOptions;
        if (translation)
          this.setTranslation(translation);
        if (filterMatchModeOptions)
          this.filterMatchModeOptions = filterMatchModeOptions;
        if (zIndex)
          this.zIndex = zIndex;
        if (pt)
          this.pt.set(pt);
        if (ptOptions)
          this.ptOptions.set(ptOptions);
        if (unstyled)
          this.unstyled.set(unstyled);
        if (theme)
          this.setThemeConfig({
            theme,
            csp
          });
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _PrimeNG, deps: null, target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _PrimeNG, providedIn: "root" });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: PrimeNG, decorators: [{
      type: Injectable,
      args: [{ providedIn: "root" }]
    }] });
    PRIME_NG_CONFIG = new InjectionToken("PRIME_NG_CONFIG");
  }
});

// node_modules/primeng/fesm2022/primeng-basecomponent.mjs
var BaseComponentStyle, PARENT_INSTANCE, BaseComponent;
var init_primeng_basecomponent = __esm({
  "node_modules/primeng/fesm2022/primeng-basecomponent.mjs"() {
    "use strict";
    init_common();
    init_core();
    init_core();
    init_dist2();
    init_dist();
    init_primeng_base();
    init_primeng_config();
    init_primeng_api();
    BaseComponentStyle = class _BaseComponentStyle extends BaseStyle {
      name = "common";
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BaseComponentStyle, deps: null, target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BaseComponentStyle, providedIn: "root" });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BaseComponentStyle, decorators: [{
      type: Injectable,
      args: [{ providedIn: "root" }]
    }] });
    PARENT_INSTANCE = new InjectionToken("PARENT_INSTANCE");
    BaseComponent = class _BaseComponent {
      document = inject(DOCUMENT);
      platformId = inject(PLATFORM_ID);
      el = inject(ElementRef);
      injector = inject(Injector);
      cd = inject(ChangeDetectorRef);
      renderer = inject(Renderer2);
      config = inject(PrimeNG);
      $parentInstance = inject(PARENT_INSTANCE, { optional: true, skipSelf: true }) ?? void 0;
      baseComponentStyle = inject(BaseComponentStyle);
      baseStyle = inject(BaseStyle);
      scopedStyleEl;
      parent = this.$params.parent;
      cn = f;
      _themeScopedListener;
      themeChangeListenerMap = /* @__PURE__ */ new Map();
      /******************** Inputs ********************/
      /**
       * Defines scoped design tokens of the component.
       * @defaultValue undefined
       * @group Props
       */
      dt = input(...ngDevMode ? [void 0, { debugName: "dt" }] : []);
      /**
       * Indicates whether the component should be rendered without styles.
       *
       * @experimental
       * This property is not yet implemented. It will be available in a future release.
       */
      unstyled = input(...ngDevMode ? [void 0, { debugName: "unstyled" }] : []);
      /**
       * Used to pass attributes to DOM elements inside the component.
       * @defaultValue undefined
       * @group Props
       */
      pt = input(...ngDevMode ? [void 0, { debugName: "pt" }] : []);
      /**
       * Used to configure passthrough(pt) options of the component.
       * @group Props
       * @defaultValue undefined
       */
      ptOptions = input(...ngDevMode ? [void 0, { debugName: "ptOptions" }] : []);
      /******************** Computed ********************/
      $attrSelector = s3("pc");
      get $name() {
        return this["componentName"] || "UnknownComponent";
      }
      get $hostName() {
        return this["hostName"];
      }
      get $el() {
        return this.el?.nativeElement;
      }
      directivePT = signal(void 0, ...ngDevMode ? [{ debugName: "directivePT" }] : []);
      $unstyled = computed(() => {
        return this.unstyled() !== void 0 ? this.unstyled() : this.config?.unstyled() || false;
      }, ...ngDevMode ? [{ debugName: "$unstyled" }] : []);
      $pt = computed(() => {
        return m2(this.pt() || this.directivePT(), this.$params);
      }, ...ngDevMode ? [{ debugName: "$pt" }] : []);
      get $globalPT() {
        return this._getPT(this.config?.pt(), void 0, (value) => m2(value, this.$params));
      }
      get $defaultPT() {
        return this._getPT(this.config?.pt(), void 0, (value) => this._getOptionValue(value, this.$hostName || this.$name, this.$params) || m2(value, this.$params));
      }
      get $style() {
        return __spreadValues(__spreadValues({ theme: void 0, css: void 0, classes: void 0, inlineStyles: void 0 }, (this._getHostInstance(this) || {}).$style), this["_componentStyle"]);
      }
      get $styleOptions() {
        return { nonce: this.config?.csp().nonce };
      }
      get $params() {
        const parentInstance = this._getHostInstance(this) || this.$parentInstance;
        return {
          instance: this,
          parent: {
            instance: parentInstance
          }
        };
      }
      /******************** Lifecycle Hooks ********************/
      onInit() {
      }
      onChanges(changes) {
      }
      onDoCheck() {
      }
      onAfterContentInit() {
      }
      onAfterContentChecked() {
      }
      onAfterViewInit() {
      }
      onAfterViewChecked() {
      }
      onDestroy() {
      }
      /******************** Angular Lifecycle Hooks ********************/
      constructor() {
        effect((onCleanup) => {
          if (this.document && !isPlatformServer(this.platformId)) {
            if (this.dt()) {
              this._loadScopedThemeStyles(this.dt());
              this._themeScopedListener = () => this._loadScopedThemeStyles(this.dt());
              this._themeChangeListener("_themeScopedListener", this._themeScopedListener);
            } else {
              this._unloadScopedThemeStyles();
            }
          }
          onCleanup(() => {
            this._offThemeChangeListener("_themeScopedListener");
          });
        });
        effect((onCleanup) => {
          if (this.document && !isPlatformServer(this.platformId)) {
            if (!this.$unstyled()) {
              this._loadCoreStyles();
              this._themeChangeListener("_loadCoreStyles", this._loadCoreStyles);
            }
          }
          onCleanup(() => {
            this._offThemeChangeListener("_loadCoreStyles");
          });
        });
        this._hook("onBeforeInit");
      }
      /**
       * ⚠ Do not override ngOnInit!
       *
       * Use 'onInit()' in subclasses instead.
       */
      ngOnInit() {
        this._loadCoreStyles();
        this._loadStyles();
        this.onInit();
        this._hook("onInit");
      }
      /**
       * ⚠ Do not override ngOnChanges!
       *
       * Use 'onChanges(changes: SimpleChanges)' in subclasses instead.
       */
      ngOnChanges(changes) {
        this.onChanges(changes);
        this._hook("onChanges", changes);
      }
      /**
       * ⚠ Do not override ngDoCheck!
       *
       * Use 'onDoCheck()' in subclasses instead.
       */
      ngDoCheck() {
        this.onDoCheck();
        this._hook("onDoCheck");
      }
      /**
       * ⚠ Do not override ngAfterContentInit!
       *
       * Use 'onAfterContentInit()' in subclasses instead.
       */
      ngAfterContentInit() {
        this.onAfterContentInit();
        this._hook("onAfterContentInit");
      }
      /**
       * ⚠ Do not override ngAfterContentChecked!
       *
       * Use 'onAfterContentChecked()' in subclasses instead.
       */
      ngAfterContentChecked() {
        this.onAfterContentChecked();
        this._hook("onAfterContentChecked");
      }
      /**
       * ⚠ Do not override ngAfterViewInit!
       *
       * Use 'onAfterViewInit()' in subclasses instead.
       */
      ngAfterViewInit() {
        this.$el?.setAttribute(this.$attrSelector, "");
        LicenseManager.check();
        this.onAfterViewInit();
        this._hook("onAfterViewInit");
      }
      /**
       * ⚠ Do not override ngAfterViewChecked!
       *
       * Use 'onAfterViewChecked()' in subclasses instead.
       */
      ngAfterViewChecked() {
        this.onAfterViewChecked();
        this._hook("onAfterViewChecked");
      }
      /**
       * ⚠ Do not override ngOnDestroy!
       *
       * Use 'onDestroy()' in subclasses instead.
       */
      ngOnDestroy() {
        this._removeThemeListeners();
        this._unloadScopedThemeStyles();
        this.onDestroy();
        this._hook("onDestroy");
      }
      /******************** Methods ********************/
      _mergeProps(fn, ...args) {
        return c3(fn) ? fn(...args) : w(...args);
      }
      _getHostInstance(instance) {
        return instance ? this.$hostName ? this.$name === this.$hostName ? instance : this._getHostInstance(instance.$parentInstance) : instance.$parentInstance : void 0;
      }
      _getPropValue(name) {
        return this[name] || this._getHostInstance(this)?.[name];
      }
      _getOptionValue(options, key = "", params = {}) {
        return F2(options, key, params);
      }
      _hook(hookName, ...args) {
        if (!this.$hostName) {
          const selfHook = this._usePT(this._getPT(this.$pt(), this.$name), this._getOptionValue, `hooks.${hookName}`);
          const defaultHook = this._useDefaultPT(this._getOptionValue, `hooks.${hookName}`);
          selfHook?.(...args);
          defaultHook?.(...args);
        }
      }
      /********** Load Styles **********/
      _load() {
        if (!base.isStyleNameLoaded("base")) {
          this.baseStyle.loadBaseCSS(this.$styleOptions);
          this._loadGlobalStyles();
          base.setLoadedStyleName("base");
        }
        this._loadThemeStyles();
      }
      _loadStyles() {
        this._load();
        this._themeChangeListener("_load", () => this._load());
      }
      _loadGlobalStyles() {
        const globalCSS = this._useGlobalPT(this._getOptionValue, "global.css", this.$params);
        s2(globalCSS) && this.baseStyle.load(globalCSS, __spreadValues({ name: "global" }, this.$styleOptions));
      }
      _loadCoreStyles() {
        if (!base.isStyleNameLoaded(this.$style?.name) && this.$style?.name) {
          this.baseComponentStyle.loadCSS(this.$styleOptions);
          this.$style.loadCSS(this.$styleOptions);
          base.setLoadedStyleName(this.$style.name);
        }
      }
      _loadThemeStyles() {
        if (this.$unstyled() || this.config?.theme() === "none")
          return;
        if (!S.isStyleNameLoaded("common")) {
          const { primitive, semantic, global, style: style9 } = this.$style?.getCommonTheme?.() || {};
          this.baseStyle.load(primitive?.css, __spreadValues({ name: "primitive-variables" }, this.$styleOptions));
          this.baseStyle.load(semantic?.css, __spreadValues({ name: "semantic-variables" }, this.$styleOptions));
          this.baseStyle.load(global?.css, __spreadValues({ name: "global-variables" }, this.$styleOptions));
          this.baseStyle.loadBaseStyle(__spreadValues({ name: "global-style" }, this.$styleOptions), style9);
          S.setLoadedStyleName("common");
        }
        if (!S.isStyleNameLoaded(this.$style?.name) && this.$style?.name) {
          const { css: css3, style: style9 } = this.$style?.getComponentTheme?.() || {};
          this.$style?.load(css3, __spreadValues({ name: `${this.$style?.name}-variables` }, this.$styleOptions));
          this.$style?.loadStyle(__spreadValues({ name: `${this.$style?.name}-style` }, this.$styleOptions), style9);
          S.setLoadedStyleName(this.$style?.name);
        }
        if (!S.isStyleNameLoaded("layer-order")) {
          const layerOrder = this.$style?.getLayerOrderThemeCSS?.();
          this.baseStyle.load(layerOrder, __spreadValues({ name: "layer-order", first: true }, this.$styleOptions));
          S.setLoadedStyleName("layer-order");
        }
      }
      _loadScopedThemeStyles(preset) {
        const { css: css3 } = this.$style?.getPresetTheme?.(preset, `[${this.$attrSelector}]`) || {};
        const scopedStyle = this.$style?.load(css3, __spreadValues({ name: `${this.$attrSelector}-${this.$style?.name}` }, this.$styleOptions));
        this.scopedStyleEl = scopedStyle?.el;
      }
      _unloadScopedThemeStyles() {
        this.scopedStyleEl?.remove();
      }
      _themeChangeListener(id, callback = () => {
      }) {
        this._offThemeChangeListener(id);
        base.clearLoadedStyleNames();
        const hold = callback.bind(this);
        this.themeChangeListenerMap.set(id, hold);
        N.on("theme:change", hold);
      }
      _removeThemeListeners() {
        this._offThemeChangeListener("_themeScopedListener");
        this._offThemeChangeListener("_loadCoreStyles");
        this._offThemeChangeListener("_load");
      }
      _offThemeChangeListener(id) {
        if (this.themeChangeListenerMap.has(id)) {
          N.off("theme:change", this.themeChangeListenerMap.get(id));
          this.themeChangeListenerMap.delete(id);
        }
      }
      /********** Passthrough **********/
      _getPTValue(obj = {}, key = "", params = {}, searchInDefaultPT = true) {
        const searchOut = /./g.test(key) && !!params[key.split(".")[0]];
        const { mergeSections = true, mergeProps: useMergeProps = false } = this._getPropValue("ptOptions")?.() || this.config?.["ptOptions"]?.() || {};
        const global = searchInDefaultPT ? searchOut ? this._useGlobalPT(this._getPTClassValue, key, params) : this._useDefaultPT(this._getPTClassValue, key, params) : void 0;
        const self = searchOut ? void 0 : this._usePT(this._getPT(obj, this.$hostName || this.$name), this._getPTClassValue, key, __spreadProps(__spreadValues({}, params), { global: global || {} }));
        const datasets = this._getPTDatasets(key);
        return mergeSections || !mergeSections && self ? useMergeProps ? this._mergeProps(useMergeProps, global, self, datasets) : __spreadValues(__spreadValues(__spreadValues({}, global), self), datasets) : __spreadValues(__spreadValues({}, self), datasets);
      }
      _getPTDatasets(key = "") {
        const datasetPrefix = "data-pc-";
        const isExtended = key === "root" && s2(this.$pt()?.["data-pc-section"]);
        return key !== "transition" && __spreadProps(__spreadValues({}, key === "root" && __spreadProps(__spreadValues({
          [`${datasetPrefix}name`]: g(isExtended ? this.$pt()?.["data-pc-section"] : this.$name)
        }, isExtended && { [`${datasetPrefix}extend`]: g(this.$name) }), {
          [`${this.$attrSelector}`]: ""
          // @todo - use `data-pc-id: this.$attrSelector` instead.
        })), {
          [`${datasetPrefix}section`]: g(key.includes(".") ? key.split(".").at(-1) ?? "" : key)
        });
      }
      _getPTClassValue(options, key, params) {
        const value = this._getOptionValue(options, key, params);
        return a(value) || C2(value) ? { class: value } : value;
      }
      _getPT(pt, key = "", callback) {
        const getValue = (value, checkSameKey = false) => {
          const computedValue = callback ? callback(value) : value;
          const _key = g(key);
          const _cKey = g(this.$hostName || this.$name);
          return (checkSameKey ? _key !== _cKey ? computedValue?.[_key] : void 0 : computedValue?.[_key]) ?? computedValue;
        };
        return pt?.hasOwnProperty("_usept") ? {
          _usept: pt["_usept"],
          originalValue: getValue(pt.originalValue),
          value: getValue(pt.value)
        } : getValue(pt, true);
      }
      _usePT(pt, callback, key, params) {
        const fn = (value) => callback?.call(this, value, key, params);
        if (pt?.hasOwnProperty("_usept")) {
          const { mergeSections = true, mergeProps: useMergeProps = false } = pt["_usept"] || this.config?.["ptOptions"]() || {};
          const originalValue = fn(pt.originalValue);
          const value = fn(pt.value);
          if (originalValue === void 0 && value === void 0)
            return void 0;
          else if (a(value))
            return value;
          else if (a(originalValue))
            return originalValue;
          return mergeSections || !mergeSections && value ? useMergeProps ? this._mergeProps(useMergeProps, originalValue, value) : __spreadValues(__spreadValues({}, originalValue), value) : value;
        }
        return fn(pt);
      }
      _useGlobalPT(callback, key, params) {
        return this._usePT(this.$globalPT, callback, key, params);
      }
      _useDefaultPT(callback, key, params) {
        return this._usePT(this.$defaultPT, callback, key, params);
      }
      /******************** Exposed API ********************/
      ptm(key = "", params = {}) {
        return this._getPTValue(this.$pt(), key, __spreadValues(__spreadValues({}, this.$params), params));
      }
      ptms(keys, params = {}) {
        return keys.reduce((acc, arg) => {
          acc = w(acc, this.ptm(arg, params)) || {};
          return acc;
        }, {});
      }
      ptmo(obj = {}, key = "", params = {}) {
        return this._getPTValue(obj, key, __spreadValues({ instance: this }, params), false);
      }
      cx(key, params = {}) {
        return !this.$unstyled() ? f(this._getOptionValue(this.$style.classes, key, __spreadValues(__spreadValues({}, this.$params), params))) : void 0;
      }
      sx(key = "", when = true, params = {}) {
        if (when) {
          const self = this._getOptionValue(this.$style.inlineStyles, key, __spreadValues(__spreadValues({}, this.$params), params));
          const base2 = this._getOptionValue(this.baseComponentStyle.inlineStyles, key, __spreadValues(__spreadValues({}, this.$params), params));
          return __spreadValues(__spreadValues({}, base2), self);
        }
        return void 0;
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BaseComponent, deps: [], target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "17.1.0", version: "20.3.24", type: _BaseComponent, isStandalone: true, inputs: { dt: { classPropertyName: "dt", publicName: "dt", isSignal: true, isRequired: false, transformFunction: null }, unstyled: { classPropertyName: "unstyled", publicName: "unstyled", isSignal: true, isRequired: false, transformFunction: null }, pt: { classPropertyName: "pt", publicName: "pt", isSignal: true, isRequired: false, transformFunction: null }, ptOptions: { classPropertyName: "ptOptions", publicName: "ptOptions", isSignal: true, isRequired: false, transformFunction: null } }, providers: [BaseComponentStyle, BaseStyle], usesOnChanges: true, ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BaseComponent, decorators: [{
      type: Directive,
      args: [{
        standalone: true,
        providers: [BaseComponentStyle, BaseStyle]
      }]
    }], ctorParameters: () => [], propDecorators: { dt: [{ type: Input, args: [{ isSignal: true, alias: "dt", required: false }] }], unstyled: [{ type: Input, args: [{ isSignal: true, alias: "unstyled", required: false }] }], pt: [{ type: Input, args: [{ isSignal: true, alias: "pt", required: false }] }], ptOptions: [{ type: Input, args: [{ isSignal: true, alias: "ptOptions", required: false }] }] } });
  }
});

// node_modules/primeng/fesm2022/primeng-dom.mjs
function blockBodyScroll() {
  st({ variableName: rr("scrollbar.width").name });
}
function unblockBodyScroll() {
  dt({ variableName: rr("scrollbar.width").name });
}
var DomHandler;
var init_primeng_dom = __esm({
  "node_modules/primeng/fesm2022/primeng-dom.mjs"() {
    "use strict";
    init_dist();
    init_dist();
    init_dist2();
    DomHandler = class _DomHandler {
      static zindex = 1e3;
      static calculatedScrollbarWidth = null;
      static calculatedScrollbarHeight = null;
      static browser;
      static addClass(element, className) {
        if (element && className) {
          if (element.classList)
            element.classList.add(className);
          else
            element.className += " " + className;
        }
      }
      static addMultipleClasses(element, className) {
        if (element && className) {
          if (element.classList) {
            let styles = className.trim().split(" ");
            for (let i3 = 0; i3 < styles.length; i3++) {
              element.classList.add(styles[i3]);
            }
          } else {
            let styles = className.split(" ");
            for (let i3 = 0; i3 < styles.length; i3++) {
              element.className += " " + styles[i3];
            }
          }
        }
      }
      static removeClass(element, className) {
        if (element && className) {
          if (element.classList)
            element.classList.remove(className);
          else
            element.className = element.className.replace(new RegExp("(^|\\b)" + className.split(" ").join("|") + "(\\b|$)", "gi"), " ");
        }
      }
      static removeMultipleClasses(element, classNames) {
        if (element && classNames) {
          [classNames].flat().filter(Boolean).forEach((cNames) => cNames.split(" ").forEach((className) => this.removeClass(element, className)));
        }
      }
      static hasClass(element, className) {
        if (element && className) {
          if (element.classList)
            return element.classList.contains(className);
          else
            return new RegExp("(^| )" + className + "( |$)", "gi").test(element.className);
        }
        return false;
      }
      static siblings(element) {
        return Array.prototype.filter.call(element.parentNode.children, function(child) {
          return child !== element;
        });
      }
      static find(element, selector) {
        return Array.from(element.querySelectorAll(selector));
      }
      static findSingle(element, selector) {
        return this.isElement(element) ? element.querySelector(selector) : null;
      }
      static index(element) {
        let children = element.parentNode.childNodes;
        let num = 0;
        for (var i3 = 0; i3 < children.length; i3++) {
          if (children[i3] == element)
            return num;
          if (children[i3].nodeType == 1)
            num++;
        }
        return -1;
      }
      static indexWithinGroup(element, attributeName) {
        let children = element.parentNode ? element.parentNode.childNodes : [];
        let num = 0;
        for (var i3 = 0; i3 < children.length; i3++) {
          if (children[i3] == element)
            return num;
          if (children[i3].attributes && children[i3].attributes[attributeName] && children[i3].nodeType == 1)
            num++;
        }
        return -1;
      }
      static appendOverlay(overlay, target, appendTo = "self") {
        if (appendTo !== "self" && overlay && target) {
          this.appendChild(overlay, target);
        }
      }
      static alignOverlay(overlay, target, appendTo = "self", calculateMinWidth = true) {
        if (overlay && target) {
          if (calculateMinWidth) {
            overlay.style.minWidth = `${_DomHandler.getOuterWidth(target)}px`;
          }
          if (appendTo === "self") {
            this.relativePosition(overlay, target);
          } else {
            this.absolutePosition(overlay, target);
          }
        }
      }
      static relativePosition(element, target, gutter = true) {
        const getClosestRelativeElement = (el) => {
          if (!el)
            return;
          return getComputedStyle(el).getPropertyValue("position") === "relative" ? el : getClosestRelativeElement(el.parentElement);
        };
        const elementDimensions = element.offsetParent ? { width: element.offsetWidth, height: element.offsetHeight } : this.getHiddenElementDimensions(element);
        const targetHeight = target.offsetHeight;
        const targetOffset = target.getBoundingClientRect();
        const windowScrollTop = this.getWindowScrollTop();
        const windowScrollLeft = this.getWindowScrollLeft();
        const viewport = this.getViewport();
        const relativeElement = getClosestRelativeElement(element);
        const relativeElementOffset = relativeElement?.getBoundingClientRect() || {
          top: -1 * windowScrollTop,
          left: -1 * windowScrollLeft
        };
        let top, left, origin2 = "top";
        if (targetOffset.top + targetHeight + elementDimensions.height > viewport.height) {
          top = targetOffset.top - relativeElementOffset.top - elementDimensions.height;
          origin2 = "bottom";
          if (targetOffset.top + top < 0) {
            top = -1 * targetOffset.top;
          }
        } else {
          top = targetHeight + targetOffset.top - relativeElementOffset.top;
          origin2 = "top";
        }
        const horizontalOverflow = targetOffset.left + elementDimensions.width - viewport.width;
        const targetLeftOffsetInSpaceOfRelativeElement = targetOffset.left - relativeElementOffset.left;
        if (elementDimensions.width > viewport.width) {
          left = (targetOffset.left - relativeElementOffset.left) * -1;
        } else if (horizontalOverflow > 0) {
          left = targetLeftOffsetInSpaceOfRelativeElement - horizontalOverflow;
        } else {
          left = targetOffset.left - relativeElementOffset.left;
        }
        element.style.top = top + "px";
        element.style.left = left + "px";
        element.style.transformOrigin = origin2;
        if (gutter) {
          const gutterValue = x(/-anchor-gutter$/)?.value;
          element.style.marginTop = origin2 === "bottom" ? `calc(${gutterValue ?? "2px"} * -1)` : gutterValue ?? "";
        }
      }
      static absolutePosition(element, target, gutter = true) {
        const elementDimensions = element.offsetParent ? { width: element.offsetWidth, height: element.offsetHeight } : this.getHiddenElementDimensions(element);
        const elementOuterHeight = elementDimensions.height;
        const elementOuterWidth = elementDimensions.width;
        const targetOuterHeight = target.offsetHeight;
        const targetOuterWidth = target.offsetWidth;
        const targetOffset = target.getBoundingClientRect();
        const windowScrollTop = this.getWindowScrollTop();
        const windowScrollLeft = this.getWindowScrollLeft();
        const viewport = this.getViewport();
        let top, left;
        if (targetOffset.top + targetOuterHeight + elementOuterHeight > viewport.height) {
          top = targetOffset.top + windowScrollTop - elementOuterHeight;
          element.style.transformOrigin = "bottom";
          if (top < 0) {
            top = windowScrollTop;
          }
        } else {
          top = targetOuterHeight + targetOffset.top + windowScrollTop;
          element.style.transformOrigin = "top";
        }
        if (targetOffset.left + elementOuterWidth > viewport.width)
          left = Math.max(0, targetOffset.left + windowScrollLeft + targetOuterWidth - elementOuterWidth);
        else
          left = targetOffset.left + windowScrollLeft;
        element.style.top = top + "px";
        element.style.left = left + "px";
        gutter && (element.style.marginTop = origin === "bottom" ? "calc(var(--p-anchor-gutter) * -1)" : "calc(var(--p-anchor-gutter))");
      }
      static getParents(element, parents = []) {
        return element["parentNode"] === null ? parents : this.getParents(element.parentNode, parents.concat([element.parentNode]));
      }
      static getScrollableParents(element) {
        let scrollableParents = [];
        if (element) {
          let parents = this.getParents(element);
          const overflowRegex = /(auto|scroll)/;
          const overflowCheck = (node) => {
            let styleDeclaration = window["getComputedStyle"](node, null);
            return overflowRegex.test(styleDeclaration.getPropertyValue("overflow")) || overflowRegex.test(styleDeclaration.getPropertyValue("overflowX")) || overflowRegex.test(styleDeclaration.getPropertyValue("overflowY"));
          };
          for (let parent of parents) {
            let scrollSelectors = parent.nodeType === 1 && parent.dataset["scrollselectors"];
            if (scrollSelectors) {
              let selectors = scrollSelectors.split(",");
              for (let selector of selectors) {
                let el = this.findSingle(parent, selector);
                if (el && overflowCheck(el)) {
                  scrollableParents.push(el);
                }
              }
            }
            if (parent.nodeType !== 9 && overflowCheck(parent)) {
              scrollableParents.push(parent);
            }
          }
        }
        return scrollableParents;
      }
      static getHiddenElementOuterHeight(element) {
        element.style.visibility = "hidden";
        element.style.display = "block";
        let elementHeight = element.offsetHeight;
        element.style.display = "none";
        element.style.visibility = "visible";
        return elementHeight;
      }
      static getHiddenElementOuterWidth(element) {
        element.style.visibility = "hidden";
        element.style.display = "block";
        let elementWidth = element.offsetWidth;
        element.style.display = "none";
        element.style.visibility = "visible";
        return elementWidth;
      }
      static getHiddenElementDimensions(element) {
        let dimensions = {};
        element.style.visibility = "hidden";
        element.style.display = "block";
        dimensions.width = element.offsetWidth;
        dimensions.height = element.offsetHeight;
        element.style.display = "none";
        element.style.visibility = "visible";
        return dimensions;
      }
      static scrollInView(container, item) {
        let borderTopValue = getComputedStyle(container).getPropertyValue("borderTopWidth");
        let borderTop = borderTopValue ? parseFloat(borderTopValue) : 0;
        let paddingTopValue = getComputedStyle(container).getPropertyValue("paddingTop");
        let paddingTop = paddingTopValue ? parseFloat(paddingTopValue) : 0;
        let containerRect = container.getBoundingClientRect();
        let itemRect = item.getBoundingClientRect();
        let offset = itemRect.top + document.body.scrollTop - (containerRect.top + document.body.scrollTop) - borderTop - paddingTop;
        let scroll = container.scrollTop;
        let elementHeight = container.clientHeight;
        let itemHeight = this.getOuterHeight(item);
        if (offset < 0) {
          container.scrollTop = scroll + offset;
        } else if (offset + itemHeight > elementHeight) {
          container.scrollTop = scroll + offset - elementHeight + itemHeight;
        }
      }
      static fadeIn(element, duration) {
        element.style.opacity = 0;
        let last = +/* @__PURE__ */ new Date();
        let opacity = 0;
        let tick = function() {
          opacity = +element.style.opacity.replace(",", ".") + ((/* @__PURE__ */ new Date()).getTime() - last) / duration;
          element.style.opacity = opacity;
          last = +/* @__PURE__ */ new Date();
          if (+opacity < 1) {
            if (window.requestAnimationFrame)
              window.requestAnimationFrame(tick);
            else
              setTimeout(tick, 16);
          }
        };
        tick();
      }
      static fadeOut(element, ms) {
        var opacity = 1, interval = 50, duration = ms, gap = interval / duration;
        let fading = setInterval(() => {
          opacity = opacity - gap;
          if (opacity <= 0) {
            opacity = 0;
            clearInterval(fading);
          }
          element.style.opacity = opacity;
        }, interval);
      }
      static getWindowScrollTop() {
        let doc = document.documentElement;
        return (window.pageYOffset || doc.scrollTop) - (doc.clientTop || 0);
      }
      static getWindowScrollLeft() {
        let doc = document.documentElement;
        return (window.pageXOffset || doc.scrollLeft) - (doc.clientLeft || 0);
      }
      static matches(element, selector) {
        var p3 = Element.prototype;
        var f2 = p3["matches"] || p3.webkitMatchesSelector || p3["mozMatchesSelector"] || p3["msMatchesSelector"] || function(s4) {
          return [].indexOf.call(document.querySelectorAll(s4), this) !== -1;
        };
        return f2.call(element, selector);
      }
      static getOuterWidth(el, margin) {
        let width = el.offsetWidth;
        if (margin) {
          let style9 = getComputedStyle(el);
          width += parseFloat(style9.marginLeft) + parseFloat(style9.marginRight);
        }
        return width;
      }
      static getHorizontalPadding(el) {
        let style9 = getComputedStyle(el);
        return parseFloat(style9.paddingLeft) + parseFloat(style9.paddingRight);
      }
      static getHorizontalMargin(el) {
        let style9 = getComputedStyle(el);
        return parseFloat(style9.marginLeft) + parseFloat(style9.marginRight);
      }
      static innerWidth(el) {
        let width = el.offsetWidth;
        let style9 = getComputedStyle(el);
        width += parseFloat(style9.paddingLeft) + parseFloat(style9.paddingRight);
        return width;
      }
      static width(el) {
        let width = el.offsetWidth;
        let style9 = getComputedStyle(el);
        width -= parseFloat(style9.paddingLeft) + parseFloat(style9.paddingRight);
        return width;
      }
      static getInnerHeight(el) {
        let height = el.offsetHeight;
        let style9 = getComputedStyle(el);
        height += parseFloat(style9.paddingTop) + parseFloat(style9.paddingBottom);
        return height;
      }
      static getOuterHeight(el, margin) {
        let height = el.offsetHeight;
        if (margin) {
          let style9 = getComputedStyle(el);
          height += parseFloat(style9.marginTop) + parseFloat(style9.marginBottom);
        }
        return height;
      }
      static getHeight(el) {
        let height = el.offsetHeight;
        let style9 = getComputedStyle(el);
        height -= parseFloat(style9.paddingTop) + parseFloat(style9.paddingBottom) + parseFloat(style9.borderTopWidth) + parseFloat(style9.borderBottomWidth);
        return height;
      }
      static getWidth(el) {
        let width = el.offsetWidth;
        let style9 = getComputedStyle(el);
        width -= parseFloat(style9.paddingLeft) + parseFloat(style9.paddingRight) + parseFloat(style9.borderLeftWidth) + parseFloat(style9.borderRightWidth);
        return width;
      }
      static getViewport() {
        let win = window, d2 = document, e = d2.documentElement, g3 = d2.getElementsByTagName("body")[0], w2 = win.innerWidth || e.clientWidth || g3.clientWidth, h3 = win.innerHeight || e.clientHeight || g3.clientHeight;
        return { width: w2, height: h3 };
      }
      static getOffset(el) {
        var rect = el.getBoundingClientRect();
        return {
          top: rect.top + (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0),
          left: rect.left + (window.pageXOffset || document.documentElement.scrollLeft || document.body.scrollLeft || 0)
        };
      }
      static replaceElementWith(element, replacementElement) {
        let parentNode = element.parentNode;
        if (!parentNode)
          throw `Can't replace element`;
        return parentNode.replaceChild(replacementElement, element);
      }
      static getUserAgent() {
        if (navigator && this.isClient()) {
          return navigator.userAgent;
        }
      }
      static isIE() {
        var ua = window.navigator.userAgent;
        var msie = ua.indexOf("MSIE ");
        if (msie > 0) {
          return true;
        }
        var trident = ua.indexOf("Trident/");
        if (trident > 0) {
          var rv = ua.indexOf("rv:");
          return true;
        }
        var edge = ua.indexOf("Edge/");
        if (edge > 0) {
          return true;
        }
        return false;
      }
      static isIOS() {
        return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window["MSStream"];
      }
      static isAndroid() {
        return /(android)/i.test(navigator.userAgent);
      }
      static isTouchDevice() {
        return "ontouchstart" in window || navigator.maxTouchPoints > 0;
      }
      static appendChild(element, target) {
        if (this.isElement(target))
          target.appendChild(element);
        else if (target && target.el && target.el.nativeElement)
          target.el.nativeElement.appendChild(element);
        else
          throw "Cannot append " + target + " to " + element;
      }
      static removeChild(element, target) {
        if (this.isElement(target))
          target.removeChild(element);
        else if (target.el && target.el.nativeElement)
          target.el.nativeElement.removeChild(element);
        else
          throw "Cannot remove " + element + " from " + target;
      }
      static removeElement(element) {
        if (!("remove" in Element.prototype))
          element.parentNode?.removeChild(element);
        else
          element.remove();
      }
      static isElement(obj) {
        return typeof HTMLElement === "object" ? obj instanceof HTMLElement : obj && typeof obj === "object" && obj !== null && obj.nodeType === 1 && typeof obj.nodeName === "string";
      }
      static calculateScrollbarWidth(el) {
        if (el) {
          let style9 = getComputedStyle(el);
          return el.offsetWidth - el.clientWidth - parseFloat(style9.borderLeftWidth) - parseFloat(style9.borderRightWidth);
        } else {
          if (this.calculatedScrollbarWidth !== null)
            return this.calculatedScrollbarWidth;
          let scrollDiv = document.createElement("div");
          scrollDiv.className = "p-scrollbar-measure";
          document.body.appendChild(scrollDiv);
          let scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth;
          document.body.removeChild(scrollDiv);
          this.calculatedScrollbarWidth = scrollbarWidth;
          return scrollbarWidth;
        }
      }
      static calculateScrollbarHeight() {
        if (this.calculatedScrollbarHeight !== null)
          return this.calculatedScrollbarHeight;
        let scrollDiv = document.createElement("div");
        scrollDiv.className = "p-scrollbar-measure";
        document.body.appendChild(scrollDiv);
        let scrollbarHeight = scrollDiv.offsetHeight - scrollDiv.clientHeight;
        document.body.removeChild(scrollDiv);
        this.calculatedScrollbarWidth = scrollbarHeight;
        return scrollbarHeight;
      }
      static invokeElementMethod(element, methodName, args) {
        element[methodName].apply(element, args);
      }
      static clearSelection() {
        if (window.getSelection && window.getSelection()) {
          if (window.getSelection()?.empty) {
            window.getSelection()?.empty();
          } else if (window.getSelection()?.removeAllRanges && (window.getSelection()?.rangeCount || 0) > 0 && (window.getSelection()?.getRangeAt(0)?.getClientRects()?.length || 0) > 0) {
            window.getSelection()?.removeAllRanges();
          }
        } else if (document["selection"] && document["selection"].empty) {
          try {
            document["selection"].empty();
          } catch (error) {
          }
        }
      }
      static getBrowser() {
        if (!this.browser) {
          let matched = this.resolveUserAgent();
          this.browser = {};
          if (matched.browser) {
            this.browser[matched.browser] = true;
            this.browser["version"] = matched.version;
          }
          if (this.browser["chrome"]) {
            this.browser["webkit"] = true;
          } else if (this.browser["webkit"]) {
            this.browser["safari"] = true;
          }
        }
        return this.browser;
      }
      static resolveUserAgent() {
        let ua = navigator.userAgent.toLowerCase();
        let match = /(chrome)[ \/]([\w.]+)/.exec(ua) || /(webkit)[ \/]([\w.]+)/.exec(ua) || /(opera)(?:.*version|)[ \/]([\w.]+)/.exec(ua) || /(msie) ([\w.]+)/.exec(ua) || ua.indexOf("compatible") < 0 && /(mozilla)(?:.*? rv:([\w.]+)|)/.exec(ua) || [];
        return {
          browser: match[1] || "",
          version: match[2] || "0"
        };
      }
      static isInteger(value) {
        if (Number.isInteger) {
          return Number.isInteger(value);
        } else {
          return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
        }
      }
      static isHidden(element) {
        return !element || element.offsetParent === null;
      }
      static isVisible(element) {
        return element && element.offsetParent != null;
      }
      static isExist(element) {
        return element !== null && typeof element !== "undefined" && element.nodeName && element.parentNode;
      }
      static focus(element, options) {
        element && document.activeElement !== element && element.focus(options);
      }
      static getFocusableSelectorString(selector = "") {
        return `button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        .p-inputtext:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        .p-button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector}`;
      }
      static getFocusableElements(element, selector = "") {
        let focusableElements = this.find(element, this.getFocusableSelectorString(selector));
        let visibleFocusableElements = [];
        for (let focusableElement of focusableElements) {
          const computedStyle = getComputedStyle(focusableElement);
          if (this.isVisible(focusableElement) && computedStyle.display != "none" && computedStyle.visibility != "hidden")
            visibleFocusableElements.push(focusableElement);
        }
        return visibleFocusableElements;
      }
      static getFocusableElement(element, selector = "") {
        let focusableElement = this.findSingle(element, this.getFocusableSelectorString(selector));
        if (focusableElement) {
          const computedStyle = getComputedStyle(focusableElement);
          if (this.isVisible(focusableElement) && computedStyle.display != "none" && computedStyle.visibility != "hidden")
            return focusableElement;
        }
        return null;
      }
      static getFirstFocusableElement(element, selector = "") {
        const focusableElements = this.getFocusableElements(element, selector);
        return focusableElements.length > 0 ? focusableElements[0] : null;
      }
      static getLastFocusableElement(element, selector) {
        const focusableElements = this.getFocusableElements(element, selector);
        return focusableElements.length > 0 ? focusableElements[focusableElements.length - 1] : null;
      }
      static getNextFocusableElement(element, reverse = false) {
        const focusableElements = _DomHandler.getFocusableElements(element);
        let index = 0;
        if (focusableElements && focusableElements.length > 0) {
          const focusedIndex = focusableElements.indexOf(focusableElements[0].ownerDocument.activeElement);
          if (reverse) {
            if (focusedIndex == -1 || focusedIndex === 0) {
              index = focusableElements.length - 1;
            } else {
              index = focusedIndex - 1;
            }
          } else if (focusedIndex != -1 && focusedIndex !== focusableElements.length - 1) {
            index = focusedIndex + 1;
          }
        }
        return focusableElements[index];
      }
      static generateZIndex() {
        this.zindex = this.zindex || 999;
        return ++this.zindex;
      }
      static getSelection() {
        if (window.getSelection)
          return window.getSelection()?.toString();
        else if (document.getSelection)
          return document.getSelection()?.toString();
        else if (document["selection"])
          return document["selection"].createRange().text;
        return null;
      }
      static getTargetElement(target, el) {
        if (!target)
          return null;
        switch (target) {
          case "document":
            return document;
          case "window":
            return window;
          case "@next":
            return el?.nextElementSibling;
          case "@prev":
            return el?.previousElementSibling;
          case "@parent":
            return el?.parentElement;
          case "@grandparent":
            return el?.parentElement?.parentElement;
          default:
            const type = typeof target;
            if (type === "string") {
              return document.querySelector(target);
            } else if (type === "object" && target.hasOwnProperty("nativeElement")) {
              return this.isExist(target.nativeElement) ? target.nativeElement : void 0;
            }
            const isFunction = (obj) => !!(obj && obj.constructor && obj.call && obj.apply);
            const element = isFunction(target) ? target() : target;
            return element && element.nodeType === 9 || this.isExist(element) ? element : null;
        }
      }
      static isClient() {
        return !!(typeof window !== "undefined" && window.document && window.document.createElement);
      }
      static getAttribute(element, name) {
        if (element) {
          const value = element.getAttribute(name);
          if (!isNaN(value)) {
            return +value;
          }
          if (value === "true" || value === "false") {
            return value === "true";
          }
          return value;
        }
        return void 0;
      }
      static calculateBodyScrollbarWidth() {
        return window.innerWidth - document.documentElement.offsetWidth;
      }
      static blockBodyScroll(className = "p-overflow-hidden") {
        document.body.style.setProperty("--scrollbar-width", this.calculateBodyScrollbarWidth() + "px");
        this.addClass(document.body, className);
      }
      static unblockBodyScroll(className = "p-overflow-hidden") {
        document.body.style.removeProperty("--scrollbar-width");
        this.removeClass(document.body, className);
      }
      static createElement(type, attributes = {}, ...children) {
        if (type) {
          const element = document.createElement(type);
          this.setAttributes(element, attributes);
          element.append(...children);
          return element;
        }
        return void 0;
      }
      static setAttribute(element, attribute = "", value) {
        if (this.isElement(element) && value !== null && value !== void 0) {
          element.setAttribute(attribute, value);
        }
      }
      static setAttributes(element, attributes = {}) {
        if (this.isElement(element)) {
          const computedStyles = (rule, value) => {
            const styles = element?.$attrs?.[rule] ? [element?.$attrs?.[rule]] : [];
            return [value].flat().reduce((cv, v3) => {
              if (v3 !== null && v3 !== void 0) {
                const type = typeof v3;
                if (type === "string" || type === "number") {
                  cv.push(v3);
                } else if (type === "object") {
                  const _cv = Array.isArray(v3) ? computedStyles(rule, v3) : Object.entries(v3).map(([_k, _v]) => rule === "style" && (!!_v || _v === 0) ? `${_k.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}:${_v}` : !!_v ? _k : void 0);
                  cv = _cv.length ? cv.concat(_cv.filter((c4) => !!c4)) : cv;
                }
              }
              return cv;
            }, styles);
          };
          Object.entries(attributes).forEach(([key, value]) => {
            if (value !== void 0 && value !== null) {
              const matchedEvent = key.match(/^on(.+)/);
              if (matchedEvent) {
                element.addEventListener(matchedEvent[1].toLowerCase(), value);
              } else if (key === "pBind") {
                this.setAttributes(element, value);
              } else {
                value = key === "class" ? [...new Set(computedStyles("class", value))].join(" ").trim() : key === "style" ? computedStyles("style", value).join(";").trim() : value;
                (element.$attrs = element.$attrs || {}) && (element.$attrs[key] = value);
                element.setAttribute(key, value);
              }
            }
          });
        }
      }
      static isFocusableElement(element, selector = "") {
        return this.isElement(element) ? element.matches(`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector}`) : false;
      }
    };
  }
});

// node_modules/primeng/fesm2022/primeng-autofocus.mjs
var AutoFocus, AutoFocusModule;
var init_primeng_autofocus = __esm({
  "node_modules/primeng/fesm2022/primeng-autofocus.mjs"() {
    "use strict";
    init_common();
    init_core();
    init_core();
    init_primeng_basecomponent();
    init_primeng_dom();
    AutoFocus = class _AutoFocus extends BaseComponent {
      componentName = "AutoFocus";
      /**
       * When present, it specifies that the component should automatically get focus on load.
       * @group Props
       */
      autofocus = false;
      focused = false;
      platformId = inject(PLATFORM_ID);
      document = inject(DOCUMENT);
      host = inject(ElementRef);
      onAfterContentChecked() {
        if (this.autofocus === false) {
          this.host.nativeElement.removeAttribute("autofocus");
        } else {
          this.host.nativeElement.setAttribute("autofocus", true);
        }
        if (!this.focused) {
          this.autoFocus();
        }
      }
      onAfterViewChecked() {
        if (!this.focused) {
          this.autoFocus();
        }
      }
      autoFocus() {
        if (isPlatformBrowser(this.platformId) && this.autofocus) {
          setTimeout(() => {
            const focusableElements = DomHandler.getFocusableElements(this.host?.nativeElement);
            if (focusableElements.length === 0) {
              this.host.nativeElement.focus();
            }
            if (focusableElements.length > 0) {
              focusableElements[0].focus();
            }
            this.focused = true;
          });
        }
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AutoFocus, deps: null, target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "14.0.0", version: "20.3.24", type: _AutoFocus, isStandalone: true, selector: "[pAutoFocus]", inputs: { autofocus: ["pAutoFocus", "autofocus"] }, usesInheritance: true, ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AutoFocus, decorators: [{
      type: Directive,
      args: [{
        selector: "[pAutoFocus]",
        standalone: true
      }]
    }], propDecorators: { autofocus: [{
      type: Input,
      args: ["pAutoFocus"]
    }] } });
    AutoFocusModule = class _AutoFocusModule {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AutoFocusModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.3.24", ngImport: core_exports, type: _AutoFocusModule, imports: [AutoFocus], exports: [AutoFocus] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AutoFocusModule });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AutoFocusModule, decorators: [{
      type: NgModule,
      args: [{
        imports: [AutoFocus],
        exports: [AutoFocus]
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-bind.mjs
var Bind, BindModule;
var init_primeng_bind = __esm({
  "node_modules/primeng/fesm2022/primeng-bind.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    Bind = class _Bind {
      el;
      renderer;
      /**
       * Dynamic attributes, properties, and event listeners to be applied to the host element.
       * @group Props
       */
      pBind = input(void 0, ...ngDevMode ? [{ debugName: "pBind" }] : []);
      _attrs = signal(void 0, ...ngDevMode ? [{ debugName: "_attrs" }] : []);
      attrs = computed(() => this._attrs() || this.pBind(), ...ngDevMode ? [{ debugName: "attrs" }] : []);
      styles = computed(() => this.attrs()?.style, ...ngDevMode ? [{ debugName: "styles" }] : []);
      classes = computed(() => f(this.attrs()?.class), ...ngDevMode ? [{ debugName: "classes" }] : []);
      listeners = [];
      constructor(el, renderer) {
        this.el = el;
        this.renderer = renderer;
        effect(() => {
          const _a = this.attrs() || {}, { style: style9, class: className } = _a, rest = __objRest(_a, ["style", "class"]);
          for (const [key, value] of Object.entries(rest)) {
            if (key.startsWith("on") && typeof value === "function") {
              const eventName = key.slice(2).toLowerCase();
              if (!this.listeners.some((l3) => l3.eventName === eventName)) {
                const unlisten = this.renderer.listen(this.el.nativeElement, eventName, value);
                this.listeners.push({ eventName, unlisten });
              }
            } else if (value === null || value === void 0) {
              this.renderer.removeAttribute(this.el.nativeElement, key);
            } else {
              this.renderer.setAttribute(this.el.nativeElement, key, value.toString());
              if (key in this.el.nativeElement) {
                this.el.nativeElement[key] = value;
              }
            }
          }
        });
      }
      ngOnDestroy() {
        this.clearListeners();
      }
      setAttrs(attrs) {
        if (!k(this._attrs(), attrs)) {
          this._attrs.set(attrs);
        }
      }
      clearListeners() {
        this.listeners.forEach(({ unlisten }) => unlisten());
        this.listeners = [];
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _Bind, deps: [{ token: ElementRef }, { token: Renderer2 }], target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "17.1.0", version: "20.3.24", type: _Bind, isStandalone: true, selector: "[pBind]", inputs: { pBind: { classPropertyName: "pBind", publicName: "pBind", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "style": "styles()", "class": "classes()" } }, ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: Bind, decorators: [{
      type: Directive,
      args: [{
        selector: "[pBind]",
        standalone: true,
        host: {
          "[style]": "styles()",
          "[class]": "classes()"
        }
      }]
    }], ctorParameters: () => [{ type: ElementRef }, { type: Renderer2 }], propDecorators: { pBind: [{ type: Input, args: [{ isSignal: true, alias: "pBind", required: false }] }] } });
    BindModule = class _BindModule {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BindModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.3.24", ngImport: core_exports, type: _BindModule, imports: [Bind], exports: [Bind] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BindModule });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BindModule, decorators: [{
      type: NgModule,
      args: [{
        imports: [Bind],
        exports: [Bind]
      }]
    }] });
  }
});

// node_modules/@primeuix/styles/dist/badge/index.mjs
var style3;
var init_badge = __esm({
  "node_modules/@primeuix/styles/dist/badge/index.mjs"() {
    "use strict";
    style3 = "\n    .p-badge {\n        display: inline-flex;\n        border-radius: dt('badge.border.radius');\n        align-items: center;\n        justify-content: center;\n        padding: dt('badge.padding');\n        background: dt('badge.primary.background');\n        color: dt('badge.primary.color');\n        font-size: dt('badge.font.size');\n        font-weight: dt('badge.font.weight');\n        min-width: dt('badge.min.width');\n        height: dt('badge.height');\n    }\n\n    .p-badge-dot {\n        width: dt('badge.dot.size');\n        min-width: dt('badge.dot.size');\n        height: dt('badge.dot.size');\n        border-radius: 50%;\n        padding: 0;\n    }\n\n    .p-badge-circle {\n        padding: 0;\n        border-radius: 50%;\n    }\n\n    .p-badge-secondary {\n        background: dt('badge.secondary.background');\n        color: dt('badge.secondary.color');\n    }\n\n    .p-badge-success {\n        background: dt('badge.success.background');\n        color: dt('badge.success.color');\n    }\n\n    .p-badge-info {\n        background: dt('badge.info.background');\n        color: dt('badge.info.color');\n    }\n\n    .p-badge-warn {\n        background: dt('badge.warn.background');\n        color: dt('badge.warn.color');\n    }\n\n    .p-badge-danger {\n        background: dt('badge.danger.background');\n        color: dt('badge.danger.color');\n    }\n\n    .p-badge-contrast {\n        background: dt('badge.contrast.background');\n        color: dt('badge.contrast.color');\n    }\n\n    .p-badge-sm {\n        font-size: dt('badge.sm.font.size');\n        min-width: dt('badge.sm.min.width');\n        height: dt('badge.sm.height');\n    }\n\n    .p-badge-lg {\n        font-size: dt('badge.lg.font.size');\n        min-width: dt('badge.lg.min.width');\n        height: dt('badge.lg.height');\n    }\n\n    .p-badge-xl {\n        font-size: dt('badge.xl.font.size');\n        min-width: dt('badge.xl.min.width');\n        height: dt('badge.xl.height');\n    }\n";
  }
});

// node_modules/primeng/fesm2022/primeng-badge.mjs
var style4, classes, BadgeStyle, BadgeClasses, BADGE_INSTANCE, BADGE_DIRECTIVE_INSTANCE, BadgeDirective, Badge, BadgeModule;
var init_primeng_badge = __esm({
  "node_modules/primeng/fesm2022/primeng-badge.mjs"() {
    "use strict";
    init_common();
    init_core();
    init_core();
    init_dist();
    init_primeng_api();
    init_primeng_basecomponent();
    init_primeng_bind();
    init_primeng_bind();
    init_badge();
    init_primeng_base();
    style4 = /*css*/
    `
    ${style3}

    /* For PrimeNG (directive)*/
    .p-overlay-badge {
        position: relative;
    }

    .p-overlay-badge > .p-badge {
        position: absolute;
        top: 0;
        inset-inline-end: 0;
        transform: translate(50%, -50%);
        transform-origin: 100% 0;
        margin: 0;
    }
`;
    classes = {
      root: ({ instance }) => {
        const value = typeof instance.value === "function" ? instance.value() : instance.value;
        const size = typeof instance.size === "function" ? instance.size() : instance.size;
        const badgeSize = typeof instance.badgeSize === "function" ? instance.badgeSize() : instance.badgeSize;
        const severity = typeof instance.severity === "function" ? instance.severity() : instance.severity;
        return [
          "p-badge p-component",
          {
            "p-badge-circle": s2(value) && String(value).length === 1,
            "p-badge-dot": l2(value),
            "p-badge-sm": size === "small" || badgeSize === "small",
            "p-badge-lg": size === "large" || badgeSize === "large",
            "p-badge-xl": size === "xlarge" || badgeSize === "xlarge",
            "p-badge-info": severity === "info",
            "p-badge-success": severity === "success",
            "p-badge-warn": severity === "warn",
            "p-badge-danger": severity === "danger",
            "p-badge-secondary": severity === "secondary",
            "p-badge-contrast": severity === "contrast"
          }
        ];
      }
    };
    BadgeStyle = class _BadgeStyle extends BaseStyle {
      name = "badge";
      style = style4;
      classes = classes;
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BadgeStyle, deps: null, target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BadgeStyle });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BadgeStyle, decorators: [{
      type: Injectable
    }] });
    (function(BadgeClasses2) {
      BadgeClasses2["root"] = "p-badge";
    })(BadgeClasses || (BadgeClasses = {}));
    BADGE_INSTANCE = new InjectionToken("BADGE_INSTANCE");
    BADGE_DIRECTIVE_INSTANCE = new InjectionToken("BADGE_DIRECTIVE_INSTANCE");
    BadgeDirective = class _BadgeDirective extends BaseComponent {
      componentName = "BadgeDirective";
      $pcBadgeDirective = inject(BADGE_DIRECTIVE_INSTANCE, { optional: true, skipSelf: true }) ?? void 0;
      ptBadgeDirective = input(...ngDevMode ? [void 0, { debugName: "ptBadgeDirective" }] : []);
      /**
       * When specified, disables the component.
       * @group Props
       */
      disabled;
      /**
       * Size of the badge, valid options are "large" and "xlarge".
       * @group Props
       */
      badgeSize;
      /**
       * Size of the badge, valid options are "large" and "xlarge".
       * @group Props
       * @deprecated use badgeSize instead.
       */
      set size(value) {
        this._size = value;
        console.log("size property is deprecated and will removed in v18, use badgeSize instead.");
      }
      get size() {
        return this._size;
      }
      _size;
      /**
       * Severity type of the badge.
       * @group Props
       */
      severity;
      /**
       * Value to display inside the badge.
       * @group Props
       */
      value;
      /**
       * Inline style of the element.
       * @group Props
       */
      badgeStyle;
      /**
       * Class of the element.
       * @group Props
       */
      badgeStyleClass;
      id;
      badgeEl;
      _componentStyle = inject(BadgeStyle);
      get activeElement() {
        return this.el.nativeElement.nodeName.indexOf("-") != -1 ? this.el.nativeElement.firstChild : this.el.nativeElement;
      }
      get canUpdateBadge() {
        return s2(this.id) && !this.disabled;
      }
      constructor() {
        super();
        effect(() => {
          this.ptBadgeDirective() && this.directivePT.set(this.ptBadgeDirective());
        });
      }
      onChanges(changes) {
        const { value, size, severity, disabled, badgeStyle, badgeStyleClass } = changes;
        if (disabled) {
          this.toggleDisableState();
        }
        if (!this.canUpdateBadge) {
          return;
        }
        if (severity) {
          this.setSeverity(severity.previousValue);
        }
        if (size) {
          this.setSizeClasses();
        }
        if (value) {
          this.setValue();
        }
        if (badgeStyle || badgeStyleClass) {
          this.applyStyles();
        }
      }
      onAfterViewInit() {
        this.id = s3("pn_id_") + "_badge";
        this.renderBadgeContent();
      }
      setValue(element) {
        const badge = element ?? this.document.getElementById(this.id);
        if (!badge) {
          return;
        }
        if (this.value != null) {
          if (R(badge, "p-badge-dot")) {
            P(badge, "p-badge-dot");
          }
          if (this.value && String(this.value).length === 1) {
            W(badge, "p-badge-circle");
          } else {
            P(badge, "p-badge-circle");
          }
        } else {
          if (!R(badge, "p-badge-dot")) {
            W(badge, "p-badge-dot");
          }
          P(badge, "p-badge-circle");
        }
        badge.textContent = "";
        const badgeValue = this.value != null ? String(this.value) : "";
        this.renderer.appendChild(badge, this.document.createTextNode(badgeValue));
      }
      setSizeClasses(element) {
        const badge = element ?? this.document.getElementById(this.id);
        if (!badge) {
          return;
        }
        if (this.badgeSize) {
          if (this.badgeSize === "large") {
            W(badge, "p-badge-lg");
            P(badge, "p-badge-xl");
          }
          if (this.badgeSize === "xlarge") {
            W(badge, "p-badge-xl");
            P(badge, "p-badge-lg");
          }
        } else if (this.size && !this.badgeSize) {
          if (this.size === "large") {
            W(badge, "p-badge-lg");
            P(badge, "p-badge-xl");
          }
          if (this.size === "xlarge") {
            W(badge, "p-badge-xl");
            P(badge, "p-badge-lg");
          }
        } else {
          P(badge, "p-badge-lg");
          P(badge, "p-badge-xl");
        }
      }
      renderBadgeContent() {
        if (this.disabled) {
          return;
        }
        const el = this.activeElement;
        const badge = U("span", { class: this.cx("root"), id: this.id, "p-bind": this.ptm("root") });
        this.setSeverity(null, badge);
        this.setSizeClasses(badge);
        this.setValue(badge);
        W(el, "p-overlay-badge");
        this.renderer.appendChild(el, badge);
        this.badgeEl = badge;
        this.applyStyles();
      }
      applyStyles() {
        if (this.badgeEl && this.badgeStyle && typeof this.badgeStyle === "object") {
          for (const [key, value] of Object.entries(this.badgeStyle)) {
            this.renderer.setStyle(this.badgeEl, key, value);
          }
        }
        if (this.badgeEl && this.badgeStyleClass) {
          this.badgeEl.classList.add(...this.badgeStyleClass.split(" "));
        }
      }
      setSeverity(oldSeverity, element) {
        const badge = element ?? this.document.getElementById(this.id);
        if (!badge) {
          return;
        }
        if (this.severity) {
          W(badge, `p-badge-${this.severity}`);
        }
        if (oldSeverity) {
          P(badge, `p-badge-${oldSeverity}`);
        }
      }
      toggleDisableState() {
        if (!this.id) {
          return;
        }
        if (this.disabled) {
          const badge = this.activeElement?.querySelector(`#${this.id}`);
          if (badge) {
            this.renderer.removeChild(this.activeElement, badge);
          }
        } else {
          this.renderBadgeContent();
        }
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BadgeDirective, deps: [], target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "17.1.0", version: "20.3.24", type: _BadgeDirective, isStandalone: true, selector: "[pBadge]", inputs: { ptBadgeDirective: { classPropertyName: "ptBadgeDirective", publicName: "ptBadgeDirective", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "badgeDisabled", isSignal: false, isRequired: false, transformFunction: null }, badgeSize: { classPropertyName: "badgeSize", publicName: "badgeSize", isSignal: false, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: false, isRequired: false, transformFunction: null }, severity: { classPropertyName: "severity", publicName: "severity", isSignal: false, isRequired: false, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: false, isRequired: false, transformFunction: null }, badgeStyle: { classPropertyName: "badgeStyle", publicName: "badgeStyle", isSignal: false, isRequired: false, transformFunction: null }, badgeStyleClass: { classPropertyName: "badgeStyleClass", publicName: "badgeStyleClass", isSignal: false, isRequired: false, transformFunction: null } }, providers: [BadgeStyle, { provide: BADGE_DIRECTIVE_INSTANCE, useExisting: _BadgeDirective }, { provide: PARENT_INSTANCE, useExisting: _BadgeDirective }], usesInheritance: true, ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BadgeDirective, decorators: [{
      type: Directive,
      args: [{
        selector: "[pBadge]",
        providers: [BadgeStyle, { provide: BADGE_DIRECTIVE_INSTANCE, useExisting: BadgeDirective }, { provide: PARENT_INSTANCE, useExisting: BadgeDirective }],
        standalone: true
      }]
    }], ctorParameters: () => [], propDecorators: { ptBadgeDirective: [{ type: Input, args: [{ isSignal: true, alias: "ptBadgeDirective", required: false }] }], disabled: [{
      type: Input,
      args: ["badgeDisabled"]
    }], badgeSize: [{
      type: Input
    }], size: [{
      type: Input
    }], severity: [{
      type: Input
    }], value: [{
      type: Input
    }], badgeStyle: [{
      type: Input
    }], badgeStyleClass: [{
      type: Input
    }] } });
    Badge = class _Badge extends BaseComponent {
      componentName = "Badge";
      $pcBadge = inject(BADGE_INSTANCE, { optional: true, skipSelf: true }) ?? void 0;
      bindDirectiveInstance = inject(Bind, { self: true });
      onAfterViewChecked() {
        this.bindDirectiveInstance.setAttrs(this.ptms(["host", "root"]));
      }
      /**
       * Class of the element.
       * @deprecated since v20.0.0, use `class` instead.
       * @group Props
       */
      styleClass = input(...ngDevMode ? [void 0, { debugName: "styleClass" }] : []);
      /**
       * Size of the badge, valid options are "large" and "xlarge".
       * @group Props
       */
      badgeSize = input(...ngDevMode ? [void 0, { debugName: "badgeSize" }] : []);
      /**
       * Size of the badge, valid options are "large" and "xlarge".
       * @group Props
       */
      size = input(...ngDevMode ? [void 0, { debugName: "size" }] : []);
      /**
       * Severity type of the badge.
       * @group Props
       */
      severity = input(...ngDevMode ? [void 0, { debugName: "severity" }] : []);
      /**
       * Value to display inside the badge.
       * @group Props
       */
      value = input(...ngDevMode ? [void 0, { debugName: "value" }] : []);
      /**
       * When specified, disables the component.
       * @group Props
       */
      badgeDisabled = input(false, ...ngDevMode ? [{ debugName: "badgeDisabled", transform: booleanAttribute }] : [{ transform: booleanAttribute }]);
      _componentStyle = inject(BadgeStyle);
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _Badge, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "17.1.0", version: "20.3.24", type: _Badge, isStandalone: true, selector: "p-badge", inputs: { styleClass: { classPropertyName: "styleClass", publicName: "styleClass", isSignal: true, isRequired: false, transformFunction: null }, badgeSize: { classPropertyName: "badgeSize", publicName: "badgeSize", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, severity: { classPropertyName: "severity", publicName: "severity", isSignal: true, isRequired: false, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, badgeDisabled: { classPropertyName: "badgeDisabled", publicName: "badgeDisabled", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "cn(cx('root'), styleClass())", "style.display": 'badgeDisabled() ? "none" : null' } }, providers: [BadgeStyle, { provide: BADGE_INSTANCE, useExisting: _Badge }, { provide: PARENT_INSTANCE, useExisting: _Badge }], usesInheritance: true, hostDirectives: [{ directive: Bind }], ngImport: core_exports, template: `{{ value() }}`, isInline: true, dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: SharedModule }, { kind: "ngmodule", type: BindModule }], changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: Badge, decorators: [{
      type: Component,
      args: [{
        selector: "p-badge",
        template: `{{ value() }}`,
        standalone: true,
        imports: [CommonModule, SharedModule, BindModule],
        changeDetection: ChangeDetectionStrategy.OnPush,
        encapsulation: ViewEncapsulation.None,
        providers: [BadgeStyle, { provide: BADGE_INSTANCE, useExisting: Badge }, { provide: PARENT_INSTANCE, useExisting: Badge }],
        host: {
          "[class]": "cn(cx('root'), styleClass())",
          "[style.display]": 'badgeDisabled() ? "none" : null'
        },
        hostDirectives: [Bind]
      }]
    }], propDecorators: { styleClass: [{ type: Input, args: [{ isSignal: true, alias: "styleClass", required: false }] }], badgeSize: [{ type: Input, args: [{ isSignal: true, alias: "badgeSize", required: false }] }], size: [{ type: Input, args: [{ isSignal: true, alias: "size", required: false }] }], severity: [{ type: Input, args: [{ isSignal: true, alias: "severity", required: false }] }], value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }], badgeDisabled: [{ type: Input, args: [{ isSignal: true, alias: "badgeDisabled", required: false }] }] } });
    BadgeModule = class _BadgeModule {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BadgeModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.3.24", ngImport: core_exports, type: _BadgeModule, imports: [Badge, BadgeDirective, SharedModule], exports: [Badge, BadgeDirective, SharedModule] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BadgeModule, imports: [Badge, SharedModule, SharedModule] });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BadgeModule, decorators: [{
      type: NgModule,
      args: [{
        imports: [Badge, BadgeDirective, SharedModule],
        exports: [Badge, BadgeDirective, SharedModule]
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-types-fluid.mjs
var init_primeng_types_fluid = __esm({
  "node_modules/primeng/fesm2022/primeng-types-fluid.mjs"() {
    "use strict";
  }
});

// node_modules/primeng/fesm2022/primeng-fluid.mjs
var classes2, FluidStyle, FluidClasses, FLUID_INSTANCE, Fluid, FluidModule;
var init_primeng_fluid = __esm({
  "node_modules/primeng/fesm2022/primeng-fluid.mjs"() {
    "use strict";
    init_primeng_types_fluid();
    init_common();
    init_core();
    init_core();
    init_primeng_basecomponent();
    init_primeng_bind();
    init_primeng_bind();
    init_primeng_base();
    classes2 = {
      root: "p-fluid"
    };
    FluidStyle = class _FluidStyle extends BaseStyle {
      name = "fluid";
      classes = classes2;
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FluidStyle, deps: null, target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FluidStyle });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: FluidStyle, decorators: [{
      type: Injectable
    }] });
    (function(FluidClasses2) {
      FluidClasses2["root"] = "p-fluid";
    })(FluidClasses || (FluidClasses = {}));
    FLUID_INSTANCE = new InjectionToken("FLUID_INSTANCE");
    Fluid = class _Fluid extends BaseComponent {
      componentName = "Fluid";
      $pcFluid = inject(FLUID_INSTANCE, { optional: true, skipSelf: true }) ?? void 0;
      bindDirectiveInstance = inject(Bind, { self: true });
      onAfterViewChecked() {
        this.bindDirectiveInstance.setAttrs(this.ptms(["host", "root"]));
      }
      _componentStyle = inject(FluidStyle);
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _Fluid, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _Fluid, isStandalone: true, selector: "p-fluid", host: { properties: { "class": "cx('root')" } }, providers: [FluidStyle, { provide: FLUID_INSTANCE, useExisting: _Fluid }, { provide: PARENT_INSTANCE, useExisting: _Fluid }], usesInheritance: true, hostDirectives: [{ directive: Bind }], ngImport: core_exports, template: ` <ng-content></ng-content> `, isInline: true, dependencies: [{ kind: "ngmodule", type: CommonModule }], changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: Fluid, decorators: [{
      type: Component,
      args: [{
        selector: "p-fluid",
        template: ` <ng-content></ng-content> `,
        standalone: true,
        imports: [CommonModule],
        changeDetection: ChangeDetectionStrategy.OnPush,
        encapsulation: ViewEncapsulation.None,
        providers: [FluidStyle, { provide: FLUID_INSTANCE, useExisting: Fluid }, { provide: PARENT_INSTANCE, useExisting: Fluid }],
        host: {
          "[class]": "cx('root')"
        },
        hostDirectives: [Bind]
      }]
    }] });
    FluidModule = class _FluidModule {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FluidModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.3.24", ngImport: core_exports, type: _FluidModule, imports: [Fluid], exports: [Fluid] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FluidModule, imports: [Fluid] });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: FluidModule, decorators: [{
      type: NgModule,
      args: [{
        imports: [Fluid],
        exports: [Fluid]
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-baseicon.mjs
var css2, BaseIconStyle, BaseIconClasses, BaseIcon;
var init_primeng_icons_baseicon = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-baseicon.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_basecomponent();
    init_primeng_base();
    css2 = /*css*/
    `
.p-icon {
    display: inline-block;
    vertical-align: baseline;
    flex-shrink: 0;
}

.p-icon-spin {
    -webkit-animation: p-icon-spin 2s infinite linear;
    animation: p-icon-spin 2s infinite linear;
}

@-webkit-keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}

@keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}
`;
    BaseIconStyle = class _BaseIconStyle extends BaseStyle {
      name = "baseicon";
      css = css2;
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BaseIconStyle, deps: null, target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BaseIconStyle, providedIn: "root" });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BaseIconStyle, decorators: [{
      type: Injectable,
      args: [{
        providedIn: "root"
      }]
    }] });
    (function(BaseIconClasses2) {
      BaseIconClasses2["root"] = "p-icon";
    })(BaseIconClasses || (BaseIconClasses = {}));
    BaseIcon = class _BaseIcon extends BaseComponent {
      spin = false;
      _componentStyle = inject(BaseIconStyle);
      getClassNames() {
        return f("p-icon", {
          "p-icon-spin": this.spin
        });
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BaseIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "16.1.0", version: "20.3.24", type: _BaseIcon, isStandalone: true, selector: "ng-component", inputs: { spin: ["spin", "spin", booleanAttribute] }, host: { attributes: { "width": "14", "height": "14", "viewBox": "0 0 14 14", "fill": "none", "xmlns": "http://www.w3.org/2000/svg" }, properties: { "class": "getClassNames()" } }, providers: [BaseIconStyle], usesInheritance: true, ngImport: core_exports, template: ` <ng-content></ng-content> `, isInline: true, changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BaseIcon, decorators: [{
      type: Component,
      args: [{
        template: ` <ng-content></ng-content> `,
        standalone: true,
        changeDetection: ChangeDetectionStrategy.OnPush,
        encapsulation: ViewEncapsulation.None,
        providers: [BaseIconStyle],
        host: {
          width: "14",
          height: "14",
          viewBox: "0 0 14 14",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          "[class]": "getClassNames()"
        }
      }]
    }], propDecorators: { spin: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }] } });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-angledoubledown.mjs
var AngleDoubleDownIcon;
var init_primeng_icons_angledoubledown = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-angledoubledown.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    AngleDoubleDownIcon = class _AngleDoubleDownIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AngleDoubleDownIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _AngleDoubleDownIcon, isStandalone: true, selector: '[data-p-icon="angle-double-down"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M6.70786 6.59831C6.80043 6.63674 6.89974 6.65629 6.99997 6.65581C7.19621 6.64081 7.37877 6.54953 7.50853 6.40153L11.0685 2.8416C11.1364 2.69925 11.1586 2.53932 11.132 2.38384C11.1053 2.22837 11.0311 2.08498 10.9195 1.97343C10.808 1.86188 10.6646 1.78766 10.5091 1.76099C10.3536 1.73431 10.1937 1.75649 10.0513 1.82448L6.99997 4.87585L3.9486 1.82448C3.80625 1.75649 3.64632 1.73431 3.49084 1.76099C3.33536 1.78766 3.19197 1.86188 3.08043 1.97343C2.96888 2.08498 2.89466 2.22837 2.86798 2.38384C2.84131 2.53932 2.86349 2.69925 2.93147 2.8416L6.46089 6.43205C6.53132 6.50336 6.61528 6.55989 6.70786 6.59831ZM6.70786 12.1925C6.80043 12.2309 6.89974 12.2505 6.99997 12.25C7.10241 12.2465 7.20306 12.2222 7.29575 12.1785C7.38845 12.1348 7.47124 12.0726 7.53905 11.9957L11.0685 8.46629C11.1614 8.32292 11.2036 8.15249 11.1881 7.98233C11.1727 7.81216 11.1005 7.6521 10.9833 7.52781C10.866 7.40353 10.7104 7.3222 10.5415 7.29688C10.3725 7.27155 10.1999 7.30369 10.0513 7.38814L6.99997 10.4395L3.9486 7.38814C3.80006 7.30369 3.62747 7.27155 3.45849 7.29688C3.28951 7.3222 3.13393 7.40353 3.01667 7.52781C2.89942 7.6521 2.82729 7.81216 2.81184 7.98233C2.79639 8.15249 2.83852 8.32292 2.93148 8.46629L6.4609 12.0262C6.53133 12.0975 6.61529 12.1541 6.70786 12.1925Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AngleDoubleDownIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="angle-double-down"]',
        standalone: true,
        template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M6.70786 6.59831C6.80043 6.63674 6.89974 6.65629 6.99997 6.65581C7.19621 6.64081 7.37877 6.54953 7.50853 6.40153L11.0685 2.8416C11.1364 2.69925 11.1586 2.53932 11.132 2.38384C11.1053 2.22837 11.0311 2.08498 10.9195 1.97343C10.808 1.86188 10.6646 1.78766 10.5091 1.76099C10.3536 1.73431 10.1937 1.75649 10.0513 1.82448L6.99997 4.87585L3.9486 1.82448C3.80625 1.75649 3.64632 1.73431 3.49084 1.76099C3.33536 1.78766 3.19197 1.86188 3.08043 1.97343C2.96888 2.08498 2.89466 2.22837 2.86798 2.38384C2.84131 2.53932 2.86349 2.69925 2.93147 2.8416L6.46089 6.43205C6.53132 6.50336 6.61528 6.55989 6.70786 6.59831ZM6.70786 12.1925C6.80043 12.2309 6.89974 12.2505 6.99997 12.25C7.10241 12.2465 7.20306 12.2222 7.29575 12.1785C7.38845 12.1348 7.47124 12.0726 7.53905 11.9957L11.0685 8.46629C11.1614 8.32292 11.2036 8.15249 11.1881 7.98233C11.1727 7.81216 11.1005 7.6521 10.9833 7.52781C10.866 7.40353 10.7104 7.3222 10.5415 7.29688C10.3725 7.27155 10.1999 7.30369 10.0513 7.38814L6.99997 10.4395L3.9486 7.38814C3.80006 7.30369 3.62747 7.27155 3.45849 7.29688C3.28951 7.3222 3.13393 7.40353 3.01667 7.52781C2.89942 7.6521 2.82729 7.81216 2.81184 7.98233C2.79639 8.15249 2.83852 8.32292 2.93148 8.46629L6.4609 12.0262C6.53133 12.0975 6.61529 12.1541 6.70786 12.1925Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-angledoubleleft.mjs
var AngleDoubleLeftIcon;
var init_primeng_icons_angledoubleleft = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-angledoubleleft.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    AngleDoubleLeftIcon = class _AngleDoubleLeftIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AngleDoubleLeftIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _AngleDoubleLeftIcon, isStandalone: true, selector: '[data-p-icon="angle-double-left"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M5.71602 11.164C5.80782 11.2021 5.9063 11.2215 6.00569 11.221C6.20216 11.2301 6.39427 11.1612 6.54025 11.0294C6.68191 10.8875 6.76148 10.6953 6.76148 10.4948C6.76148 10.2943 6.68191 10.1021 6.54025 9.96024L3.51441 6.9344L6.54025 3.90855C6.624 3.76126 6.65587 3.59011 6.63076 3.42254C6.60564 3.25498 6.525 3.10069 6.40175 2.98442C6.2785 2.86815 6.11978 2.79662 5.95104 2.7813C5.78229 2.76598 5.61329 2.80776 5.47112 2.89994L1.97123 6.39983C1.82957 6.54167 1.75 6.73393 1.75 6.9344C1.75 7.13486 1.82957 7.32712 1.97123 7.46896L5.47112 10.9991C5.54096 11.0698 5.62422 11.1259 5.71602 11.164ZM11.0488 10.9689C11.1775 11.1156 11.3585 11.2061 11.5531 11.221C11.7477 11.2061 11.9288 11.1156 12.0574 10.9689C12.1815 10.8302 12.25 10.6506 12.25 10.4645C12.25 10.2785 12.1815 10.0989 12.0574 9.96024L9.03158 6.93439L12.0574 3.90855C12.1248 3.76739 12.1468 3.60881 12.1204 3.45463C12.0939 3.30045 12.0203 3.15826 11.9097 3.04765C11.7991 2.93703 11.6569 2.86343 11.5027 2.83698C11.3486 2.81053 11.19 2.83252 11.0488 2.89994L7.51865 6.36957C7.37699 6.51141 7.29742 6.70367 7.29742 6.90414C7.29742 7.1046 7.37699 7.29686 7.51865 7.4387L11.0488 10.9689Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AngleDoubleLeftIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="angle-double-left"]',
        standalone: true,
        template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M5.71602 11.164C5.80782 11.2021 5.9063 11.2215 6.00569 11.221C6.20216 11.2301 6.39427 11.1612 6.54025 11.0294C6.68191 10.8875 6.76148 10.6953 6.76148 10.4948C6.76148 10.2943 6.68191 10.1021 6.54025 9.96024L3.51441 6.9344L6.54025 3.90855C6.624 3.76126 6.65587 3.59011 6.63076 3.42254C6.60564 3.25498 6.525 3.10069 6.40175 2.98442C6.2785 2.86815 6.11978 2.79662 5.95104 2.7813C5.78229 2.76598 5.61329 2.80776 5.47112 2.89994L1.97123 6.39983C1.82957 6.54167 1.75 6.73393 1.75 6.9344C1.75 7.13486 1.82957 7.32712 1.97123 7.46896L5.47112 10.9991C5.54096 11.0698 5.62422 11.1259 5.71602 11.164ZM11.0488 10.9689C11.1775 11.1156 11.3585 11.2061 11.5531 11.221C11.7477 11.2061 11.9288 11.1156 12.0574 10.9689C12.1815 10.8302 12.25 10.6506 12.25 10.4645C12.25 10.2785 12.1815 10.0989 12.0574 9.96024L9.03158 6.93439L12.0574 3.90855C12.1248 3.76739 12.1468 3.60881 12.1204 3.45463C12.0939 3.30045 12.0203 3.15826 11.9097 3.04765C11.7991 2.93703 11.6569 2.86343 11.5027 2.83698C11.3486 2.81053 11.19 2.83252 11.0488 2.89994L7.51865 6.36957C7.37699 6.51141 7.29742 6.70367 7.29742 6.90414C7.29742 7.1046 7.37699 7.29686 7.51865 7.4387L11.0488 10.9689Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-angledoubleright.mjs
var AngleDoubleRightIcon;
var init_primeng_icons_angledoubleright = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-angledoubleright.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    AngleDoubleRightIcon = class _AngleDoubleRightIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AngleDoubleRightIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _AngleDoubleRightIcon, isStandalone: true, selector: '[data-p-icon="angle-double-right"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M7.68757 11.1451C7.7791 11.1831 7.8773 11.2024 7.9764 11.2019C8.07769 11.1985 8.17721 11.1745 8.26886 11.1312C8.36052 11.088 8.44238 11.0265 8.50943 10.9505L12.0294 7.49085C12.1707 7.34942 12.25 7.15771 12.25 6.95782C12.25 6.75794 12.1707 6.56622 12.0294 6.42479L8.50943 2.90479C8.37014 2.82159 8.20774 2.78551 8.04633 2.80192C7.88491 2.81833 7.73309 2.88635 7.6134 2.99588C7.4937 3.10541 7.41252 3.25061 7.38189 3.40994C7.35126 3.56927 7.37282 3.73423 7.44337 3.88033L10.4605 6.89748L7.44337 9.91463C7.30212 10.0561 7.22278 10.2478 7.22278 10.4477C7.22278 10.6475 7.30212 10.8393 7.44337 10.9807C7.51301 11.0512 7.59603 11.1071 7.68757 11.1451ZM1.94207 10.9505C2.07037 11.0968 2.25089 11.1871 2.44493 11.2019C2.63898 11.1871 2.81949 11.0968 2.94779 10.9505L6.46779 7.49085C6.60905 7.34942 6.68839 7.15771 6.68839 6.95782C6.68839 6.75793 6.60905 6.56622 6.46779 6.42479L2.94779 2.90479C2.80704 2.83757 2.6489 2.81563 2.49517 2.84201C2.34143 2.86839 2.19965 2.94178 2.08936 3.05207C1.97906 3.16237 1.90567 3.30415 1.8793 3.45788C1.85292 3.61162 1.87485 3.76975 1.94207 3.9105L4.95922 6.92765L1.94207 9.9448C1.81838 10.0831 1.75 10.2621 1.75 10.4477C1.75 10.6332 1.81838 10.8122 1.94207 10.9505Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AngleDoubleRightIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="angle-double-right"]',
        standalone: true,
        template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M7.68757 11.1451C7.7791 11.1831 7.8773 11.2024 7.9764 11.2019C8.07769 11.1985 8.17721 11.1745 8.26886 11.1312C8.36052 11.088 8.44238 11.0265 8.50943 10.9505L12.0294 7.49085C12.1707 7.34942 12.25 7.15771 12.25 6.95782C12.25 6.75794 12.1707 6.56622 12.0294 6.42479L8.50943 2.90479C8.37014 2.82159 8.20774 2.78551 8.04633 2.80192C7.88491 2.81833 7.73309 2.88635 7.6134 2.99588C7.4937 3.10541 7.41252 3.25061 7.38189 3.40994C7.35126 3.56927 7.37282 3.73423 7.44337 3.88033L10.4605 6.89748L7.44337 9.91463C7.30212 10.0561 7.22278 10.2478 7.22278 10.4477C7.22278 10.6475 7.30212 10.8393 7.44337 10.9807C7.51301 11.0512 7.59603 11.1071 7.68757 11.1451ZM1.94207 10.9505C2.07037 11.0968 2.25089 11.1871 2.44493 11.2019C2.63898 11.1871 2.81949 11.0968 2.94779 10.9505L6.46779 7.49085C6.60905 7.34942 6.68839 7.15771 6.68839 6.95782C6.68839 6.75793 6.60905 6.56622 6.46779 6.42479L2.94779 2.90479C2.80704 2.83757 2.6489 2.81563 2.49517 2.84201C2.34143 2.86839 2.19965 2.94178 2.08936 3.05207C1.97906 3.16237 1.90567 3.30415 1.8793 3.45788C1.85292 3.61162 1.87485 3.76975 1.94207 3.9105L4.95922 6.92765L1.94207 9.9448C1.81838 10.0831 1.75 10.2621 1.75 10.4477C1.75 10.6332 1.81838 10.8122 1.94207 10.9505Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-angledoubleup.mjs
var AngleDoubleUpIcon;
var init_primeng_icons_angledoubleup = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-angledoubleup.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    AngleDoubleUpIcon = class _AngleDoubleUpIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AngleDoubleUpIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _AngleDoubleUpIcon, isStandalone: true, selector: '[data-p-icon="angle-double-up"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M10.1504 6.67719C10.2417 6.71508 10.3396 6.73436 10.4385 6.73389C10.6338 6.74289 10.8249 6.67441 10.97 6.54334C11.1109 6.4023 11.19 6.21112 11.19 6.01178C11.19 5.81245 11.1109 5.62127 10.97 5.48023L7.45977 1.96998C7.31873 1.82912 7.12755 1.75 6.92821 1.75C6.72888 1.75 6.5377 1.82912 6.39666 1.96998L2.9165 5.45014C2.83353 5.58905 2.79755 5.751 2.81392 5.91196C2.83028 6.07293 2.89811 6.22433 3.00734 6.34369C3.11656 6.46306 3.26137 6.54402 3.42025 6.57456C3.57914 6.60511 3.74364 6.5836 3.88934 6.51325L6.89813 3.50446L9.90691 6.51325C9.97636 6.58357 10.0592 6.6393 10.1504 6.67719ZM9.93702 11.9993C10.065 12.1452 10.245 12.2352 10.4385 12.25C10.632 12.2352 10.812 12.1452 10.9399 11.9993C11.0633 11.8614 11.1315 11.6828 11.1315 11.4978C11.1315 11.3128 11.0633 11.1342 10.9399 10.9963L7.48987 7.48609C7.34883 7.34523 7.15765 7.26611 6.95832 7.26611C6.75899 7.26611 6.5678 7.34523 6.42677 7.48609L2.91652 10.9963C2.84948 11.1367 2.82761 11.2944 2.85391 11.4477C2.88022 11.601 2.9534 11.7424 3.06339 11.8524C3.17338 11.9624 3.31477 12.0356 3.46808 12.0619C3.62139 12.0882 3.77908 12.0663 3.91945 11.9993L6.92823 8.99048L9.93702 11.9993Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AngleDoubleUpIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="angle-double-up"]',
        standalone: true,
        template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M10.1504 6.67719C10.2417 6.71508 10.3396 6.73436 10.4385 6.73389C10.6338 6.74289 10.8249 6.67441 10.97 6.54334C11.1109 6.4023 11.19 6.21112 11.19 6.01178C11.19 5.81245 11.1109 5.62127 10.97 5.48023L7.45977 1.96998C7.31873 1.82912 7.12755 1.75 6.92821 1.75C6.72888 1.75 6.5377 1.82912 6.39666 1.96998L2.9165 5.45014C2.83353 5.58905 2.79755 5.751 2.81392 5.91196C2.83028 6.07293 2.89811 6.22433 3.00734 6.34369C3.11656 6.46306 3.26137 6.54402 3.42025 6.57456C3.57914 6.60511 3.74364 6.5836 3.88934 6.51325L6.89813 3.50446L9.90691 6.51325C9.97636 6.58357 10.0592 6.6393 10.1504 6.67719ZM9.93702 11.9993C10.065 12.1452 10.245 12.2352 10.4385 12.25C10.632 12.2352 10.812 12.1452 10.9399 11.9993C11.0633 11.8614 11.1315 11.6828 11.1315 11.4978C11.1315 11.3128 11.0633 11.1342 10.9399 10.9963L7.48987 7.48609C7.34883 7.34523 7.15765 7.26611 6.95832 7.26611C6.75899 7.26611 6.5678 7.34523 6.42677 7.48609L2.91652 10.9963C2.84948 11.1367 2.82761 11.2944 2.85391 11.4477C2.88022 11.601 2.9534 11.7424 3.06339 11.8524C3.17338 11.9624 3.31477 12.0356 3.46808 12.0619C3.62139 12.0882 3.77908 12.0663 3.91945 11.9993L6.92823 8.99048L9.93702 11.9993Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-angledown.mjs
var AngleDownIcon;
var init_primeng_icons_angledown = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-angledown.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    AngleDownIcon = class _AngleDownIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AngleDownIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _AngleDownIcon, isStandalone: true, selector: '[data-p-icon="angle-down"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M3.58659 4.5007C3.68513 4.50023 3.78277 4.51945 3.87379 4.55723C3.9648 4.59501 4.04735 4.65058 4.11659 4.7207L7.11659 7.7207L10.1166 4.7207C10.2619 4.65055 10.4259 4.62911 10.5843 4.65956C10.7427 4.69002 10.8871 4.77074 10.996 4.88976C11.1049 5.00877 11.1726 5.15973 11.1889 5.32022C11.2052 5.48072 11.1693 5.6422 11.0866 5.7807L7.58659 9.2807C7.44597 9.42115 7.25534 9.50004 7.05659 9.50004C6.85784 9.50004 6.66722 9.42115 6.52659 9.2807L3.02659 5.7807C2.88614 5.64007 2.80725 5.44945 2.80725 5.2507C2.80725 5.05195 2.88614 4.86132 3.02659 4.7207C3.09932 4.64685 3.18675 4.58911 3.28322 4.55121C3.37969 4.51331 3.48305 4.4961 3.58659 4.5007Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AngleDownIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="angle-down"]',
        standalone: true,
        template: `
        <svg:path
            d="M3.58659 4.5007C3.68513 4.50023 3.78277 4.51945 3.87379 4.55723C3.9648 4.59501 4.04735 4.65058 4.11659 4.7207L7.11659 7.7207L10.1166 4.7207C10.2619 4.65055 10.4259 4.62911 10.5843 4.65956C10.7427 4.69002 10.8871 4.77074 10.996 4.88976C11.1049 5.00877 11.1726 5.15973 11.1889 5.32022C11.2052 5.48072 11.1693 5.6422 11.0866 5.7807L7.58659 9.2807C7.44597 9.42115 7.25534 9.50004 7.05659 9.50004C6.85784 9.50004 6.66722 9.42115 6.52659 9.2807L3.02659 5.7807C2.88614 5.64007 2.80725 5.44945 2.80725 5.2507C2.80725 5.05195 2.88614 4.86132 3.02659 4.7207C3.09932 4.64685 3.18675 4.58911 3.28322 4.55121C3.37969 4.51331 3.48305 4.4961 3.58659 4.5007Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-angleleft.mjs
var AngleLeftIcon;
var init_primeng_icons_angleleft = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-angleleft.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    AngleLeftIcon = class _AngleLeftIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AngleLeftIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _AngleLeftIcon, isStandalone: true, selector: '[data-p-icon="angle-left"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M8.75 11.185C8.65146 11.1854 8.55381 11.1662 8.4628 11.1284C8.37179 11.0906 8.28924 11.0351 8.22 10.965L4.72 7.46496C4.57955 7.32433 4.50066 7.13371 4.50066 6.93496C4.50066 6.73621 4.57955 6.54558 4.72 6.40496L8.22 2.93496C8.36095 2.84357 8.52851 2.80215 8.69582 2.81733C8.86312 2.83252 9.02048 2.90344 9.14268 3.01872C9.26487 3.134 9.34483 3.28696 9.36973 3.4531C9.39463 3.61924 9.36303 3.78892 9.28 3.93496L6.28 6.93496L9.28 9.93496C9.42045 10.0756 9.49934 10.2662 9.49934 10.465C9.49934 10.6637 9.42045 10.8543 9.28 10.995C9.13526 11.1257 8.9448 11.1939 8.75 11.185Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AngleLeftIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="angle-left"]',
        standalone: true,
        template: `
        <svg:path
            d="M8.75 11.185C8.65146 11.1854 8.55381 11.1662 8.4628 11.1284C8.37179 11.0906 8.28924 11.0351 8.22 10.965L4.72 7.46496C4.57955 7.32433 4.50066 7.13371 4.50066 6.93496C4.50066 6.73621 4.57955 6.54558 4.72 6.40496L8.22 2.93496C8.36095 2.84357 8.52851 2.80215 8.69582 2.81733C8.86312 2.83252 9.02048 2.90344 9.14268 3.01872C9.26487 3.134 9.34483 3.28696 9.36973 3.4531C9.39463 3.61924 9.36303 3.78892 9.28 3.93496L6.28 6.93496L9.28 9.93496C9.42045 10.0756 9.49934 10.2662 9.49934 10.465C9.49934 10.6637 9.42045 10.8543 9.28 10.995C9.13526 11.1257 8.9448 11.1939 8.75 11.185Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-angleright.mjs
var AngleRightIcon;
var init_primeng_icons_angleright = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-angleright.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    AngleRightIcon = class _AngleRightIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AngleRightIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _AngleRightIcon, isStandalone: true, selector: '[data-p-icon="angle-right"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M5.25 11.1728C5.14929 11.1694 5.05033 11.1455 4.9592 11.1025C4.86806 11.0595 4.78666 10.9984 4.72 10.9228C4.57955 10.7822 4.50066 10.5916 4.50066 10.3928C4.50066 10.1941 4.57955 10.0035 4.72 9.86283L7.72 6.86283L4.72 3.86283C4.66067 3.71882 4.64765 3.55991 4.68275 3.40816C4.71785 3.25642 4.79932 3.11936 4.91585 3.01602C5.03238 2.91268 5.17819 2.84819 5.33305 2.83149C5.4879 2.81479 5.64411 2.84671 5.78 2.92283L9.28 6.42283C9.42045 6.56346 9.49934 6.75408 9.49934 6.95283C9.49934 7.15158 9.42045 7.34221 9.28 7.48283L5.78 10.9228C5.71333 10.9984 5.63193 11.0595 5.5408 11.1025C5.44966 11.1455 5.35071 11.1694 5.25 11.1728Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AngleRightIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="angle-right"]',
        standalone: true,
        template: `
        <svg:path
            d="M5.25 11.1728C5.14929 11.1694 5.05033 11.1455 4.9592 11.1025C4.86806 11.0595 4.78666 10.9984 4.72 10.9228C4.57955 10.7822 4.50066 10.5916 4.50066 10.3928C4.50066 10.1941 4.57955 10.0035 4.72 9.86283L7.72 6.86283L4.72 3.86283C4.66067 3.71882 4.64765 3.55991 4.68275 3.40816C4.71785 3.25642 4.79932 3.11936 4.91585 3.01602C5.03238 2.91268 5.17819 2.84819 5.33305 2.83149C5.4879 2.81479 5.64411 2.84671 5.78 2.92283L9.28 6.42283C9.42045 6.56346 9.49934 6.75408 9.49934 6.95283C9.49934 7.15158 9.42045 7.34221 9.28 7.48283L5.78 10.9228C5.71333 10.9984 5.63193 11.0595 5.5408 11.1025C5.44966 11.1455 5.35071 11.1694 5.25 11.1728Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-angleup.mjs
var AngleUpIcon;
var init_primeng_icons_angleup = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-angleup.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    AngleUpIcon = class _AngleUpIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _AngleUpIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _AngleUpIcon, isStandalone: true, selector: '[data-p-icon="angle-up"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M10.4134 9.49931C10.3148 9.49977 10.2172 9.48055 10.1262 9.44278C10.0352 9.405 9.95263 9.34942 9.88338 9.27931L6.88338 6.27931L3.88338 9.27931C3.73811 9.34946 3.57409 9.3709 3.41567 9.34044C3.25724 9.30999 3.11286 9.22926 3.00395 9.11025C2.89504 8.99124 2.82741 8.84028 2.8111 8.67978C2.79478 8.51928 2.83065 8.35781 2.91338 8.21931L6.41338 4.71931C6.55401 4.57886 6.74463 4.49997 6.94338 4.49997C7.14213 4.49997 7.33276 4.57886 7.47338 4.71931L10.9734 8.21931C11.1138 8.35994 11.1927 8.55056 11.1927 8.74931C11.1927 8.94806 11.1138 9.13868 10.9734 9.27931C10.9007 9.35315 10.8132 9.41089 10.7168 9.44879C10.6203 9.48669 10.5169 9.5039 10.4134 9.49931Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: AngleUpIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="angle-up"]',
        standalone: true,
        template: `
        <svg:path
            d="M10.4134 9.49931C10.3148 9.49977 10.2172 9.48055 10.1262 9.44278C10.0352 9.405 9.95263 9.34942 9.88338 9.27931L6.88338 6.27931L3.88338 9.27931C3.73811 9.34946 3.57409 9.3709 3.41567 9.34044C3.25724 9.30999 3.11286 9.22926 3.00395 9.11025C2.89504 8.99124 2.82741 8.84028 2.8111 8.67978C2.79478 8.51928 2.83065 8.35781 2.91338 8.21931L6.41338 4.71931C6.55401 4.57886 6.74463 4.49997 6.94338 4.49997C7.14213 4.49997 7.33276 4.57886 7.47338 4.71931L10.9734 8.21931C11.1138 8.35994 11.1927 8.55056 11.1927 8.74931C11.1927 8.94806 11.1138 9.13868 10.9734 9.27931C10.9007 9.35315 10.8132 9.41089 10.7168 9.44879C10.6203 9.48669 10.5169 9.5039 10.4134 9.49931Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-arrowdown.mjs
var ArrowDownIcon;
var init_primeng_icons_arrowdown = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-arrowdown.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    ArrowDownIcon = class _ArrowDownIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ArrowDownIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ArrowDownIcon, isStandalone: true, selector: '[data-p-icon="arrow-down"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.99994 14C6.91097 14.0004 6.82281 13.983 6.74064 13.9489C6.65843 13.9148 6.58387 13.8646 6.52133 13.8013L1.10198 8.38193C0.982318 8.25351 0.917175 8.08367 0.920272 7.90817C0.923368 7.73267 0.994462 7.56523 1.11858 7.44111C1.24269 7.317 1.41014 7.2459 1.58563 7.2428C1.76113 7.23971 1.93098 7.30485 2.0594 7.42451L6.32263 11.6877V0.677419C6.32263 0.497756 6.394 0.325452 6.52104 0.198411C6.64808 0.0713706 6.82039 0 7.00005 0C7.17971 0 7.35202 0.0713706 7.47906 0.198411C7.6061 0.325452 7.67747 0.497756 7.67747 0.677419V11.6877L11.9407 7.42451C12.0691 7.30485 12.2389 7.23971 12.4144 7.2428C12.5899 7.2459 12.7574 7.317 12.8815 7.44111C13.0056 7.56523 13.0767 7.73267 13.0798 7.90817C13.0829 8.08367 13.0178 8.25351 12.8981 8.38193L7.47875 13.8013C7.41621 13.8646 7.34164 13.9148 7.25944 13.9489C7.17727 13.983 7.08912 14.0004 7.00015 14C7.00012 14 7.00009 14 7.00005 14C7.00001 14 6.99998 14 6.99994 14Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ArrowDownIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="arrow-down"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.99994 14C6.91097 14.0004 6.82281 13.983 6.74064 13.9489C6.65843 13.9148 6.58387 13.8646 6.52133 13.8013L1.10198 8.38193C0.982318 8.25351 0.917175 8.08367 0.920272 7.90817C0.923368 7.73267 0.994462 7.56523 1.11858 7.44111C1.24269 7.317 1.41014 7.2459 1.58563 7.2428C1.76113 7.23971 1.93098 7.30485 2.0594 7.42451L6.32263 11.6877V0.677419C6.32263 0.497756 6.394 0.325452 6.52104 0.198411C6.64808 0.0713706 6.82039 0 7.00005 0C7.17971 0 7.35202 0.0713706 7.47906 0.198411C7.6061 0.325452 7.67747 0.497756 7.67747 0.677419V11.6877L11.9407 7.42451C12.0691 7.30485 12.2389 7.23971 12.4144 7.2428C12.5899 7.2459 12.7574 7.317 12.8815 7.44111C13.0056 7.56523 13.0767 7.73267 13.0798 7.90817C13.0829 8.08367 13.0178 8.25351 12.8981 8.38193L7.47875 13.8013C7.41621 13.8646 7.34164 13.9148 7.25944 13.9489C7.17727 13.983 7.08912 14.0004 7.00015 14C7.00012 14 7.00009 14 7.00005 14C7.00001 14 6.99998 14 6.99994 14Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-arrowdownleft.mjs
var ArrowDownLeftIcon;
var init_primeng_icons_arrowdownleft = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-arrowdownleft.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    ArrowDownLeftIcon = class _ArrowDownLeftIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ArrowDownLeftIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ArrowDownLeftIcon, isStandalone: true, selector: '[data-p-icon="arrow-down-left"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M10.092 11.9564C10.2662 11.9564 10.4332 11.8875 10.5564 11.7649C10.6796 11.6422 10.7488 11.4759 10.7488 11.3025C10.7488 11.129 10.6796 10.9627 10.5564 10.84C10.4332 10.7174 10.2662 10.6485 10.092 10.6485H4.24193L11.7909 3.13239C11.8555 3.07252 11.9072 3.00033 11.9431 2.92011C11.979 2.83989 11.9983 2.7533 11.9999 2.66549C12.0015 2.57768 11.9852 2.49046 11.9522 2.40904C11.9192 2.32761 11.87 2.25364 11.8076 2.19154C11.7453 2.12944 11.671 2.08049 11.5892 2.0476C11.5074 2.01471 11.4198 1.99855 11.3316 2.0001C11.2434 2.00165 11.1564 2.02087 11.0759 2.05661C10.9953 2.09236 10.9228 2.14389 10.8626 2.20814L3.31363 9.72424V3.8997C3.31363 3.72626 3.24443 3.55992 3.12126 3.43728C2.99808 3.31464 2.83102 3.24574 2.65682 3.24574C2.48262 3.24574 2.31555 3.31464 2.19238 3.43728C2.0692 3.55992 2 3.72626 2 3.8997V11.346C2.00046 11.433 2.01832 11.5189 2.05255 11.5989C2.10343 11.7169 2.18762 11.8175 2.29489 11.8887C2.40217 11.9599 2.5279 11.9986 2.65682 12L10.092 11.9564Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ArrowDownLeftIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="arrow-down-left"]',
        standalone: true,
        template: `
        <svg:path
            d="M10.092 11.9564C10.2662 11.9564 10.4332 11.8875 10.5564 11.7649C10.6796 11.6422 10.7488 11.4759 10.7488 11.3025C10.7488 11.129 10.6796 10.9627 10.5564 10.84C10.4332 10.7174 10.2662 10.6485 10.092 10.6485H4.24193L11.7909 3.13239C11.8555 3.07252 11.9072 3.00033 11.9431 2.92011C11.979 2.83989 11.9983 2.7533 11.9999 2.66549C12.0015 2.57768 11.9852 2.49046 11.9522 2.40904C11.9192 2.32761 11.87 2.25364 11.8076 2.19154C11.7453 2.12944 11.671 2.08049 11.5892 2.0476C11.5074 2.01471 11.4198 1.99855 11.3316 2.0001C11.2434 2.00165 11.1564 2.02087 11.0759 2.05661C10.9953 2.09236 10.9228 2.14389 10.8626 2.20814L3.31363 9.72424V3.8997C3.31363 3.72626 3.24443 3.55992 3.12126 3.43728C2.99808 3.31464 2.83102 3.24574 2.65682 3.24574C2.48262 3.24574 2.31555 3.31464 2.19238 3.43728C2.0692 3.55992 2 3.72626 2 3.8997V11.346C2.00046 11.433 2.01832 11.5189 2.05255 11.5989C2.10343 11.7169 2.18762 11.8175 2.29489 11.8887C2.40217 11.9599 2.5279 11.9986 2.65682 12L10.092 11.9564Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-arrowdownright.mjs
var ArrowDownRightIcon;
var init_primeng_icons_arrowdownright = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-arrowdownright.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    ArrowDownRightIcon = class _ArrowDownRightIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ArrowDownRightIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ArrowDownRightIcon, isStandalone: true, selector: '[data-p-icon="arrow-down-right"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M12 3.88141C12 3.70664 11.9306 3.53903 11.807 3.41545C11.6834 3.29187 11.5158 3.22244 11.341 3.22244C11.1662 3.22244 10.9986 3.29187 10.875 3.41545C10.7515 3.53903 10.682 3.70664 10.682 3.88141V9.75069L3.1082 2.17686C2.98328 2.06046 2.81806 1.99709 2.64734 2.0001C2.47662 2.00311 2.31373 2.07227 2.19299 2.19301C2.07226 2.31375 2.0031 2.47663 2.00009 2.64735C1.99708 2.81807 2.06045 2.9833 2.17685 3.10821L9.75068 10.682H3.8814C3.70663 10.682 3.53901 10.7515 3.41543 10.8751C3.29185 10.9986 3.22242 11.1663 3.22242 11.341C3.22242 11.5158 3.29185 11.6834 3.41543 11.807C3.53901 11.9306 3.70663 12 3.8814 12H11.3849C11.4725 11.9995 11.5592 11.9816 11.6397 11.9473C11.7439 11.8934 11.832 11.8131 11.8952 11.7144C11.9584 11.6157 11.9946 11.5021 12 11.385V3.88141Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ArrowDownRightIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="arrow-down-right"]',
        standalone: true,
        template: `
        <svg:path
            d="M12 3.88141C12 3.70664 11.9306 3.53903 11.807 3.41545C11.6834 3.29187 11.5158 3.22244 11.341 3.22244C11.1662 3.22244 10.9986 3.29187 10.875 3.41545C10.7515 3.53903 10.682 3.70664 10.682 3.88141V9.75069L3.1082 2.17686C2.98328 2.06046 2.81806 1.99709 2.64734 2.0001C2.47662 2.00311 2.31373 2.07227 2.19299 2.19301C2.07226 2.31375 2.0031 2.47663 2.00009 2.64735C1.99708 2.81807 2.06045 2.9833 2.17685 3.10821L9.75068 10.682H3.8814C3.70663 10.682 3.53901 10.7515 3.41543 10.8751C3.29185 10.9986 3.22242 11.1663 3.22242 11.341C3.22242 11.5158 3.29185 11.6834 3.41543 11.807C3.53901 11.9306 3.70663 12 3.8814 12H11.3849C11.4725 11.9995 11.5592 11.9816 11.6397 11.9473C11.7439 11.8934 11.832 11.8131 11.8952 11.7144C11.9584 11.6157 11.9946 11.5021 12 11.385V3.88141Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-arrowleft.mjs
var ArrowLeftIcon;
var init_primeng_icons_arrowleft = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-arrowleft.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    ArrowLeftIcon = class _ArrowLeftIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ArrowLeftIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ArrowLeftIcon, isStandalone: true, selector: '[data-p-icon="arrow-left"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M5.83743 13.0373C5.91964 13.0714 6.00783 13.0887 6.09683 13.0883C6.18584 13.0887 6.27403 13.0714 6.35623 13.0373C6.43844 13.0031 6.513 12.9529 6.57554 12.8896C6.7024 12.7626 6.77366 12.5904 6.77366 12.4109C6.77366 12.2314 6.7024 12.0592 6.57554 11.9322L2.31232 7.66896H13.3226C13.5022 7.66896 13.6745 7.59759 13.8016 7.47055C13.9286 7.34351 14 7.17121 14 6.99154C14 6.81188 13.9286 6.63958 13.8016 6.51254C13.6745 6.3855 13.5022 6.31413 13.3226 6.31413H2.31232L6.57554 2.0509C6.6952 1.92248 6.76035 1.75263 6.75725 1.57714C6.75415 1.40164 6.68306 1.23419 6.55894 1.11008C6.43483 0.985963 6.26738 0.914869 6.09189 0.911772C5.91639 0.908676 5.74654 0.973819 5.61812 1.09348L0.216461 6.49514C0.210349 6.50082 0.204331 6.50662 0.198411 6.51254C0.0713707 6.63958 0 6.81188 0 6.99154C0 7.17121 0.0713707 7.34351 0.198411 7.47055C0.20434 7.47648 0.210366 7.48229 0.216488 7.48797L5.61812 12.8896C5.68067 12.9529 5.75523 13.0031 5.83743 13.0373Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ArrowLeftIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="arrow-left"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M5.83743 13.0373C5.91964 13.0714 6.00783 13.0887 6.09683 13.0883C6.18584 13.0887 6.27403 13.0714 6.35623 13.0373C6.43844 13.0031 6.513 12.9529 6.57554 12.8896C6.7024 12.7626 6.77366 12.5904 6.77366 12.4109C6.77366 12.2314 6.7024 12.0592 6.57554 11.9322L2.31232 7.66896H13.3226C13.5022 7.66896 13.6745 7.59759 13.8016 7.47055C13.9286 7.34351 14 7.17121 14 6.99154C14 6.81188 13.9286 6.63958 13.8016 6.51254C13.6745 6.3855 13.5022 6.31413 13.3226 6.31413H2.31232L6.57554 2.0509C6.6952 1.92248 6.76035 1.75263 6.75725 1.57714C6.75415 1.40164 6.68306 1.23419 6.55894 1.11008C6.43483 0.985963 6.26738 0.914869 6.09189 0.911772C5.91639 0.908676 5.74654 0.973819 5.61812 1.09348L0.216461 6.49514C0.210349 6.50082 0.204331 6.50662 0.198411 6.51254C0.0713707 6.63958 0 6.81188 0 6.99154C0 7.17121 0.0713707 7.34351 0.198411 7.47055C0.20434 7.47648 0.210366 7.48229 0.216488 7.48797L5.61812 12.8896C5.68067 12.9529 5.75523 13.0031 5.83743 13.0373Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-arrowright.mjs
var ArrowRightIcon;
var init_primeng_icons_arrowright = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-arrowright.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    ArrowRightIcon = class _ArrowRightIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ArrowRightIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ArrowRightIcon, isStandalone: true, selector: '[data-p-icon="arrow-right"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M7.64383 13.1256C7.72604 13.1597 7.81423 13.1771 7.90323 13.1767C7.99224 13.1771 8.08043 13.1597 8.16263 13.1256C8.24484 13.0915 8.3194 13.0413 8.38194 12.9779L13.7845 7.57541C13.7903 7.57001 13.796 7.5645 13.8016 7.55889C13.9286 7.43184 14 7.25954 14 7.07988C14 6.90021 13.9286 6.72791 13.8016 6.60087C13.796 6.59526 13.7903 6.58976 13.7845 6.58438L8.38194 1.18181C8.25353 1.06215 8.08368 0.997009 7.90818 1.00011C7.73268 1.0032 7.56524 1.0743 7.44112 1.19841C7.31701 1.32253 7.24591 1.48997 7.24282 1.66547C7.23972 1.84097 7.30486 2.01082 7.42452 2.13923L11.6878 6.40246H0.677419C0.497757 6.40246 0.325452 6.47383 0.198411 6.60087C0.0713707 6.72791 0 6.90021 0 7.07988C0 7.25954 0.0713707 7.43184 0.198411 7.55889C0.325452 7.68593 0.497757 7.7573 0.677419 7.7573H11.6877L7.42452 12.0205C7.29767 12.1475 7.22641 12.3197 7.22641 12.4992C7.22641 12.6787 7.29767 12.8509 7.42452 12.9779C7.48707 13.0413 7.56163 13.0915 7.64383 13.1256Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ArrowRightIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="arrow-right"]',
        standalone: true,
        template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M7.64383 13.1256C7.72604 13.1597 7.81423 13.1771 7.90323 13.1767C7.99224 13.1771 8.08043 13.1597 8.16263 13.1256C8.24484 13.0915 8.3194 13.0413 8.38194 12.9779L13.7845 7.57541C13.7903 7.57001 13.796 7.5645 13.8016 7.55889C13.9286 7.43184 14 7.25954 14 7.07988C14 6.90021 13.9286 6.72791 13.8016 6.60087C13.796 6.59526 13.7903 6.58976 13.7845 6.58438L8.38194 1.18181C8.25353 1.06215 8.08368 0.997009 7.90818 1.00011C7.73268 1.0032 7.56524 1.0743 7.44112 1.19841C7.31701 1.32253 7.24591 1.48997 7.24282 1.66547C7.23972 1.84097 7.30486 2.01082 7.42452 2.13923L11.6878 6.40246H0.677419C0.497757 6.40246 0.325452 6.47383 0.198411 6.60087C0.0713707 6.72791 0 6.90021 0 7.07988C0 7.25954 0.0713707 7.43184 0.198411 7.55889C0.325452 7.68593 0.497757 7.7573 0.677419 7.7573H11.6877L7.42452 12.0205C7.29767 12.1475 7.22641 12.3197 7.22641 12.4992C7.22641 12.6787 7.29767 12.8509 7.42452 12.9779C7.48707 13.0413 7.56163 13.0915 7.64383 13.1256Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-arrowup.mjs
var ArrowUpIcon;
var init_primeng_icons_arrowup = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-arrowup.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    ArrowUpIcon = class _ArrowUpIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ArrowUpIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ArrowUpIcon, isStandalone: true, selector: '[data-p-icon="arrow-up"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.51551 13.799C6.64205 13.9255 6.813 13.9977 6.99193 14C7.17087 13.9977 7.34182 13.9255 7.46835 13.799C7.59489 13.6725 7.66701 13.5015 7.66935 13.3226V2.31233L11.9326 6.57554C11.9951 6.63887 12.0697 6.68907 12.1519 6.72319C12.2341 6.75731 12.3223 6.77467 12.4113 6.77425C12.5003 6.77467 12.5885 6.75731 12.6707 6.72319C12.7529 6.68907 12.8274 6.63887 12.89 6.57554C13.0168 6.44853 13.0881 6.27635 13.0881 6.09683C13.0881 5.91732 13.0168 5.74514 12.89 5.61812L7.48846 0.216594C7.48274 0.210436 7.4769 0.204374 7.47094 0.198411C7.3439 0.0713707 7.1716 0 6.99193 0C6.81227 0 6.63997 0.0713707 6.51293 0.198411C6.50704 0.204296 6.50128 0.210278 6.49563 0.216354L1.09386 5.61812C0.974201 5.74654 0.909057 5.91639 0.912154 6.09189C0.91525 6.26738 0.986345 6.43483 1.11046 6.55894C1.23457 6.68306 1.40202 6.75415 1.57752 6.75725C1.75302 6.76035 1.92286 6.6952 2.05128 6.57554L6.31451 2.31231V13.3226C6.31685 13.5015 6.38898 13.6725 6.51551 13.799Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ArrowUpIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="arrow-up"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.51551 13.799C6.64205 13.9255 6.813 13.9977 6.99193 14C7.17087 13.9977 7.34182 13.9255 7.46835 13.799C7.59489 13.6725 7.66701 13.5015 7.66935 13.3226V2.31233L11.9326 6.57554C11.9951 6.63887 12.0697 6.68907 12.1519 6.72319C12.2341 6.75731 12.3223 6.77467 12.4113 6.77425C12.5003 6.77467 12.5885 6.75731 12.6707 6.72319C12.7529 6.68907 12.8274 6.63887 12.89 6.57554C13.0168 6.44853 13.0881 6.27635 13.0881 6.09683C13.0881 5.91732 13.0168 5.74514 12.89 5.61812L7.48846 0.216594C7.48274 0.210436 7.4769 0.204374 7.47094 0.198411C7.3439 0.0713707 7.1716 0 6.99193 0C6.81227 0 6.63997 0.0713707 6.51293 0.198411C6.50704 0.204296 6.50128 0.210278 6.49563 0.216354L1.09386 5.61812C0.974201 5.74654 0.909057 5.91639 0.912154 6.09189C0.91525 6.26738 0.986345 6.43483 1.11046 6.55894C1.23457 6.68306 1.40202 6.75415 1.57752 6.75725C1.75302 6.76035 1.92286 6.6952 2.05128 6.57554L6.31451 2.31231V13.3226C6.31685 13.5015 6.38898 13.6725 6.51551 13.799Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-ban.mjs
var BanIcon;
var init_primeng_icons_ban = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-ban.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    BanIcon = class _BanIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BanIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _BanIcon, isStandalone: true, selector: '[data-p-icon="ban"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M7 0C5.61553 0 4.26215 0.410543 3.11101 1.17971C1.95987 1.94888 1.06266 3.04213 0.532846 4.32122C0.00303296 5.6003 -0.13559 7.00776 0.134506 8.36563C0.404603 9.7235 1.07129 10.9708 2.05026 11.9497C3.02922 12.9287 4.2765 13.5954 5.63437 13.8655C6.99224 14.1356 8.3997 13.997 9.67879 13.4672C10.9579 12.9373 12.0511 12.0401 12.8203 10.889C13.5895 9.73785 14 8.38447 14 7C14 5.14348 13.2625 3.36301 11.9497 2.05025C10.637 0.737498 8.85652 0 7 0ZM1.16667 7C1.16549 5.65478 1.63303 4.35118 2.48889 3.31333L10.6867 11.5111C9.83309 12.2112 8.79816 12.6544 7.70243 12.789C6.60669 12.9236 5.49527 12.744 4.49764 12.2713C3.50001 11.7986 2.65724 11.0521 2.06751 10.1188C1.47778 9.18558 1.16537 8.10397 1.16667 7ZM11.5111 10.6867L3.31334 2.48889C4.43144 1.57388 5.84966 1.10701 7.29265 1.1789C8.73565 1.2508 10.1004 1.85633 11.1221 2.87795C12.1437 3.89956 12.7492 5.26435 12.8211 6.70735C12.893 8.15034 12.4261 9.56856 11.5111 10.6867Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BanIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="ban"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M7 0C5.61553 0 4.26215 0.410543 3.11101 1.17971C1.95987 1.94888 1.06266 3.04213 0.532846 4.32122C0.00303296 5.6003 -0.13559 7.00776 0.134506 8.36563C0.404603 9.7235 1.07129 10.9708 2.05026 11.9497C3.02922 12.9287 4.2765 13.5954 5.63437 13.8655C6.99224 14.1356 8.3997 13.997 9.67879 13.4672C10.9579 12.9373 12.0511 12.0401 12.8203 10.889C13.5895 9.73785 14 8.38447 14 7C14 5.14348 13.2625 3.36301 11.9497 2.05025C10.637 0.737498 8.85652 0 7 0ZM1.16667 7C1.16549 5.65478 1.63303 4.35118 2.48889 3.31333L10.6867 11.5111C9.83309 12.2112 8.79816 12.6544 7.70243 12.789C6.60669 12.9236 5.49527 12.744 4.49764 12.2713C3.50001 11.7986 2.65724 11.0521 2.06751 10.1188C1.47778 9.18558 1.16537 8.10397 1.16667 7ZM11.5111 10.6867L3.31334 2.48889C4.43144 1.57388 5.84966 1.10701 7.29265 1.1789C8.73565 1.2508 10.1004 1.85633 11.1221 2.87795C12.1437 3.89956 12.7492 5.26435 12.8211 6.70735C12.893 8.15034 12.4261 9.56856 11.5111 10.6867Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-bars.mjs
var BarsIcon;
var init_primeng_icons_bars = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-bars.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    BarsIcon = class _BarsIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BarsIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _BarsIcon, isStandalone: true, selector: '[data-p-icon="bars"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M13.3226 3.6129H0.677419C0.497757 3.6129 0.325452 3.54152 0.198411 3.41448C0.0713707 3.28744 0 3.11514 0 2.93548C0 2.75581 0.0713707 2.58351 0.198411 2.45647C0.325452 2.32943 0.497757 2.25806 0.677419 2.25806H13.3226C13.5022 2.25806 13.6745 2.32943 13.8016 2.45647C13.9286 2.58351 14 2.75581 14 2.93548C14 3.11514 13.9286 3.28744 13.8016 3.41448C13.6745 3.54152 13.5022 3.6129 13.3226 3.6129ZM13.3226 7.67741H0.677419C0.497757 7.67741 0.325452 7.60604 0.198411 7.479C0.0713707 7.35196 0 7.17965 0 6.99999C0 6.82033 0.0713707 6.64802 0.198411 6.52098C0.325452 6.39394 0.497757 6.32257 0.677419 6.32257H13.3226C13.5022 6.32257 13.6745 6.39394 13.8016 6.52098C13.9286 6.64802 14 6.82033 14 6.99999C14 7.17965 13.9286 7.35196 13.8016 7.479C13.6745 7.60604 13.5022 7.67741 13.3226 7.67741ZM0.677419 11.7419H13.3226C13.5022 11.7419 13.6745 11.6706 13.8016 11.5435C13.9286 11.4165 14 11.2442 14 11.0645C14 10.8848 13.9286 10.7125 13.8016 10.5855C13.6745 10.4585 13.5022 10.3871 13.3226 10.3871H0.677419C0.497757 10.3871 0.325452 10.4585 0.198411 10.5855C0.0713707 10.7125 0 10.8848 0 11.0645C0 11.2442 0.0713707 11.4165 0.198411 11.5435C0.325452 11.6706 0.497757 11.7419 0.677419 11.7419Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BarsIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="bars"]',
        standalone: true,
        template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M13.3226 3.6129H0.677419C0.497757 3.6129 0.325452 3.54152 0.198411 3.41448C0.0713707 3.28744 0 3.11514 0 2.93548C0 2.75581 0.0713707 2.58351 0.198411 2.45647C0.325452 2.32943 0.497757 2.25806 0.677419 2.25806H13.3226C13.5022 2.25806 13.6745 2.32943 13.8016 2.45647C13.9286 2.58351 14 2.75581 14 2.93548C14 3.11514 13.9286 3.28744 13.8016 3.41448C13.6745 3.54152 13.5022 3.6129 13.3226 3.6129ZM13.3226 7.67741H0.677419C0.497757 7.67741 0.325452 7.60604 0.198411 7.479C0.0713707 7.35196 0 7.17965 0 6.99999C0 6.82033 0.0713707 6.64802 0.198411 6.52098C0.325452 6.39394 0.497757 6.32257 0.677419 6.32257H13.3226C13.5022 6.32257 13.6745 6.39394 13.8016 6.52098C13.9286 6.64802 14 6.82033 14 6.99999C14 7.17965 13.9286 7.35196 13.8016 7.479C13.6745 7.60604 13.5022 7.67741 13.3226 7.67741ZM0.677419 11.7419H13.3226C13.5022 11.7419 13.6745 11.6706 13.8016 11.5435C13.9286 11.4165 14 11.2442 14 11.0645C14 10.8848 13.9286 10.7125 13.8016 10.5855C13.6745 10.4585 13.5022 10.3871 13.3226 10.3871H0.677419C0.497757 10.3871 0.325452 10.4585 0.198411 10.5855C0.0713707 10.7125 0 10.8848 0 11.0645C0 11.2442 0.0713707 11.4165 0.198411 11.5435C0.325452 11.6706 0.497757 11.7419 0.677419 11.7419Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-blank.mjs
var BlankIcon;
var init_primeng_icons_blank = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-blank.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    BlankIcon = class _BlankIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _BlankIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _BlankIcon, isStandalone: true, selector: '[data-p-icon="blank"]', usesInheritance: true, ngImport: core_exports, template: ` <svg:rect width="1" height="1" fill="currentColor" fill-opacity="0" /> `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: BlankIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="blank"]',
        standalone: true,
        template: ` <svg:rect width="1" height="1" fill="currentColor" fill-opacity="0" /> `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-calendar.mjs
var CalendarIcon;
var init_primeng_icons_calendar = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-calendar.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    CalendarIcon = class _CalendarIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _CalendarIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _CalendarIcon, isStandalone: true, selector: '[data-p-icon="calendar"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M10.7838 1.51351H9.83783V0.567568C9.83783 0.417039 9.77804 0.272676 9.6716 0.166237C9.56516 0.0597971 9.42079 0 9.27027 0C9.11974 0 8.97538 0.0597971 8.86894 0.166237C8.7625 0.272676 8.7027 0.417039 8.7027 0.567568V1.51351H5.29729V0.567568C5.29729 0.417039 5.2375 0.272676 5.13106 0.166237C5.02462 0.0597971 4.88025 0 4.72973 0C4.5792 0 4.43484 0.0597971 4.3284 0.166237C4.22196 0.272676 4.16216 0.417039 4.16216 0.567568V1.51351H3.21621C2.66428 1.51351 2.13494 1.73277 1.74467 2.12305C1.35439 2.51333 1.13513 3.04266 1.13513 3.59459V11.9189C1.13513 12.4709 1.35439 13.0002 1.74467 13.3905C2.13494 13.7807 2.66428 14 3.21621 14H10.7838C11.3357 14 11.865 13.7807 12.2553 13.3905C12.6456 13.0002 12.8649 12.4709 12.8649 11.9189V3.59459C12.8649 3.04266 12.6456 2.51333 12.2553 2.12305C11.865 1.73277 11.3357 1.51351 10.7838 1.51351ZM3.21621 2.64865H4.16216V3.59459C4.16216 3.74512 4.22196 3.88949 4.3284 3.99593C4.43484 4.10237 4.5792 4.16216 4.72973 4.16216C4.88025 4.16216 5.02462 4.10237 5.13106 3.99593C5.2375 3.88949 5.29729 3.74512 5.29729 3.59459V2.64865H8.7027V3.59459C8.7027 3.74512 8.7625 3.88949 8.86894 3.99593C8.97538 4.10237 9.11974 4.16216 9.27027 4.16216C9.42079 4.16216 9.56516 4.10237 9.6716 3.99593C9.77804 3.88949 9.83783 3.74512 9.83783 3.59459V2.64865H10.7838C11.0347 2.64865 11.2753 2.74831 11.4527 2.92571C11.6301 3.10311 11.7297 3.34371 11.7297 3.59459V5.67568H2.27027V3.59459C2.27027 3.34371 2.36993 3.10311 2.54733 2.92571C2.72473 2.74831 2.96533 2.64865 3.21621 2.64865ZM10.7838 12.8649H3.21621C2.96533 12.8649 2.72473 12.7652 2.54733 12.5878C2.36993 12.4104 2.27027 12.1698 2.27027 11.9189V6.81081H11.7297V11.9189C11.7297 12.1698 11.6301 12.4104 11.4527 12.5878C11.2753 12.7652 11.0347 12.8649 10.7838 12.8649Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: CalendarIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="calendar"]',
        standalone: true,
        template: `
        <svg:path
            d="M10.7838 1.51351H9.83783V0.567568C9.83783 0.417039 9.77804 0.272676 9.6716 0.166237C9.56516 0.0597971 9.42079 0 9.27027 0C9.11974 0 8.97538 0.0597971 8.86894 0.166237C8.7625 0.272676 8.7027 0.417039 8.7027 0.567568V1.51351H5.29729V0.567568C5.29729 0.417039 5.2375 0.272676 5.13106 0.166237C5.02462 0.0597971 4.88025 0 4.72973 0C4.5792 0 4.43484 0.0597971 4.3284 0.166237C4.22196 0.272676 4.16216 0.417039 4.16216 0.567568V1.51351H3.21621C2.66428 1.51351 2.13494 1.73277 1.74467 2.12305C1.35439 2.51333 1.13513 3.04266 1.13513 3.59459V11.9189C1.13513 12.4709 1.35439 13.0002 1.74467 13.3905C2.13494 13.7807 2.66428 14 3.21621 14H10.7838C11.3357 14 11.865 13.7807 12.2553 13.3905C12.6456 13.0002 12.8649 12.4709 12.8649 11.9189V3.59459C12.8649 3.04266 12.6456 2.51333 12.2553 2.12305C11.865 1.73277 11.3357 1.51351 10.7838 1.51351ZM3.21621 2.64865H4.16216V3.59459C4.16216 3.74512 4.22196 3.88949 4.3284 3.99593C4.43484 4.10237 4.5792 4.16216 4.72973 4.16216C4.88025 4.16216 5.02462 4.10237 5.13106 3.99593C5.2375 3.88949 5.29729 3.74512 5.29729 3.59459V2.64865H8.7027V3.59459C8.7027 3.74512 8.7625 3.88949 8.86894 3.99593C8.97538 4.10237 9.11974 4.16216 9.27027 4.16216C9.42079 4.16216 9.56516 4.10237 9.6716 3.99593C9.77804 3.88949 9.83783 3.74512 9.83783 3.59459V2.64865H10.7838C11.0347 2.64865 11.2753 2.74831 11.4527 2.92571C11.6301 3.10311 11.7297 3.34371 11.7297 3.59459V5.67568H2.27027V3.59459C2.27027 3.34371 2.36993 3.10311 2.54733 2.92571C2.72473 2.74831 2.96533 2.64865 3.21621 2.64865ZM10.7838 12.8649H3.21621C2.96533 12.8649 2.72473 12.7652 2.54733 12.5878C2.36993 12.4104 2.27027 12.1698 2.27027 11.9189V6.81081H11.7297V11.9189C11.7297 12.1698 11.6301 12.4104 11.4527 12.5878C11.2753 12.7652 11.0347 12.8649 10.7838 12.8649Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-caretleft.mjs
var CaretLeftIcon;
var init_primeng_icons_caretleft = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-caretleft.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    CaretLeftIcon = class _CaretLeftIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _CaretLeftIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _CaretLeftIcon, isStandalone: true, selector: '[data-p-icon="caret-left"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M10.5553 13C10.411 13.0006 10.2704 12.9538 10.1554 12.8667L3.04473 7.53369C2.96193 7.4716 2.89474 7.39108 2.84845 7.29852C2.80217 7.20595 2.77808 7.10388 2.77808 7.00039C2.77808 6.8969 2.80217 6.79484 2.84845 6.70227C2.89474 6.60971 2.96193 6.52919 3.04473 6.4671L10.1554 1.13412C10.2549 1.05916 10.3734 1.0136 10.4976 1.0026C10.6217 0.991605 10.7464 1.01561 10.8575 1.0719C10.9668 1.12856 11.0584 1.21398 11.1226 1.31893C11.1869 1.42388 11.2212 1.54438 11.222 1.66742V12.3334C11.2212 12.4564 11.1869 12.5769 11.1226 12.6819C11.0584 12.7868 10.9668 12.8722 10.8575 12.9289C10.7629 12.9735 10.6599 12.9977 10.5553 13ZM4.55574 7.00039L9.88871 11.0001V3.00066L4.55574 7.00039Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: CaretLeftIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="caret-left"]',
        standalone: true,
        template: `
        <svg:path
            d="M10.5553 13C10.411 13.0006 10.2704 12.9538 10.1554 12.8667L3.04473 7.53369C2.96193 7.4716 2.89474 7.39108 2.84845 7.29852C2.80217 7.20595 2.77808 7.10388 2.77808 7.00039C2.77808 6.8969 2.80217 6.79484 2.84845 6.70227C2.89474 6.60971 2.96193 6.52919 3.04473 6.4671L10.1554 1.13412C10.2549 1.05916 10.3734 1.0136 10.4976 1.0026C10.6217 0.991605 10.7464 1.01561 10.8575 1.0719C10.9668 1.12856 11.0584 1.21398 11.1226 1.31893C11.1869 1.42388 11.2212 1.54438 11.222 1.66742V12.3334C11.2212 12.4564 11.1869 12.5769 11.1226 12.6819C11.0584 12.7868 10.9668 12.8722 10.8575 12.9289C10.7629 12.9735 10.6599 12.9977 10.5553 13ZM4.55574 7.00039L9.88871 11.0001V3.00066L4.55574 7.00039Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-caretright.mjs
var CaretRightIcon;
var init_primeng_icons_caretright = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-caretright.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    CaretRightIcon = class _CaretRightIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _CaretRightIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _CaretRightIcon, isStandalone: true, selector: '[data-p-icon="caret-right"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M3.44433 13C3.34244 12.9987 3.24216 12.9744 3.15099 12.9289C3.03947 12.8742 2.94542 12.7895 2.87945 12.6843C2.81349 12.5791 2.77823 12.4575 2.77765 12.3333V1.66633C2.77823 1.54214 2.81349 1.42057 2.87945 1.31534C2.94542 1.21011 3.03947 1.1254 3.15099 1.07076C3.26082 1.01524 3.38401 0.991634 3.50658 1.00263C3.62914 1.01363 3.74617 1.05879 3.84435 1.13298L10.9557 6.46647C11.0385 6.52857 11.1057 6.6091 11.152 6.70167C11.1982 6.79424 11.2223 6.89632 11.2223 6.99982C11.2223 7.10332 11.1982 7.2054 11.152 7.29797C11.1057 7.39054 11.0385 7.47107 10.9557 7.53317L3.84435 12.8667C3.72925 12.9538 3.58869 13.0006 3.44433 13ZM4.11102 2.9997V10.9999L9.44451 6.99982L4.11102 2.9997Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: CaretRightIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="caret-right"]',
        standalone: true,
        template: `
        <svg:path
            d="M3.44433 13C3.34244 12.9987 3.24216 12.9744 3.15099 12.9289C3.03947 12.8742 2.94542 12.7895 2.87945 12.6843C2.81349 12.5791 2.77823 12.4575 2.77765 12.3333V1.66633C2.77823 1.54214 2.81349 1.42057 2.87945 1.31534C2.94542 1.21011 3.03947 1.1254 3.15099 1.07076C3.26082 1.01524 3.38401 0.991634 3.50658 1.00263C3.62914 1.01363 3.74617 1.05879 3.84435 1.13298L10.9557 6.46647C11.0385 6.52857 11.1057 6.6091 11.152 6.70167C11.1982 6.79424 11.2223 6.89632 11.2223 6.99982C11.2223 7.10332 11.1982 7.2054 11.152 7.29797C11.1057 7.39054 11.0385 7.47107 10.9557 7.53317L3.84435 12.8667C3.72925 12.9538 3.58869 13.0006 3.44433 13ZM4.11102 2.9997V10.9999L9.44451 6.99982L4.11102 2.9997Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-check.mjs
var CheckIcon;
var init_primeng_icons_check = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-check.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    CheckIcon = class _CheckIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _CheckIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _CheckIcon, isStandalone: true, selector: '[data-p-icon="check"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: CheckIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="check"]',
        standalone: true,
        template: `
        <svg:path
            d="M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-chevrondown.mjs
var ChevronDownIcon;
var init_primeng_icons_chevrondown = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-chevrondown.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    ChevronDownIcon = class _ChevronDownIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ChevronDownIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ChevronDownIcon, isStandalone: true, selector: '[data-p-icon="chevron-down"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ChevronDownIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="chevron-down"]',
        standalone: true,
        template: `
        <svg:path
            d="M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-chevronleft.mjs
var ChevronLeftIcon;
var init_primeng_icons_chevronleft = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-chevronleft.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    ChevronLeftIcon = class _ChevronLeftIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ChevronLeftIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ChevronLeftIcon, isStandalone: true, selector: '[data-p-icon="chevron-left"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ChevronLeftIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="chevron-left"]',
        standalone: true,
        template: `
        <svg:path
            d="M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-chevronright.mjs
var ChevronRightIcon;
var init_primeng_icons_chevronright = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-chevronright.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    ChevronRightIcon = class _ChevronRightIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ChevronRightIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ChevronRightIcon, isStandalone: true, selector: '[data-p-icon="chevron-right"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ChevronRightIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="chevron-right"]',
        standalone: true,
        template: `
        <svg:path
            d="M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-chevronup.mjs
var ChevronUpIcon;
var init_primeng_icons_chevronup = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-chevronup.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    ChevronUpIcon = class _ChevronUpIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ChevronUpIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ChevronUpIcon, isStandalone: true, selector: '[data-p-icon="chevron-up"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ChevronUpIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="chevron-up"]',
        standalone: true,
        template: `
        <svg:path
            d="M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-exclamationtriangle.mjs
var ExclamationTriangleIcon;
var init_primeng_icons_exclamationtriangle = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-exclamationtriangle.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    ExclamationTriangleIcon = class _ExclamationTriangleIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ExclamationTriangleIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ExclamationTriangleIcon, isStandalone: true, selector: '[data-p-icon="exclamation-triangle"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M13.4018 13.1893H0.598161C0.49329 13.189 0.390283 13.1615 0.299143 13.1097C0.208003 13.0578 0.131826 12.9832 0.0780112 12.8932C0.0268539 12.8015 0 12.6982 0 12.5931C0 12.4881 0.0268539 12.3848 0.0780112 12.293L6.47985 1.08982C6.53679 1.00399 6.61408 0.933574 6.70484 0.884867C6.7956 0.836159 6.897 0.810669 7 0.810669C7.103 0.810669 7.2044 0.836159 7.29516 0.884867C7.38592 0.933574 7.46321 1.00399 7.52015 1.08982L13.922 12.293C13.9731 12.3848 14 12.4881 14 12.5931C14 12.6982 13.9731 12.8015 13.922 12.8932C13.8682 12.9832 13.792 13.0578 13.7009 13.1097C13.6097 13.1615 13.5067 13.189 13.4018 13.1893ZM1.63046 11.989H12.3695L7 2.59425L1.63046 11.989Z"
                fill="currentColor"
            />
            <svg:path
                d="M6.99996 8.78801C6.84143 8.78594 6.68997 8.72204 6.57787 8.60993C6.46576 8.49782 6.40186 8.34637 6.39979 8.18784V5.38703C6.39979 5.22786 6.46302 5.0752 6.57557 4.96265C6.68813 4.85009 6.84078 4.78686 6.99996 4.78686C7.15914 4.78686 7.31179 4.85009 7.42435 4.96265C7.5369 5.0752 7.60013 5.22786 7.60013 5.38703V8.18784C7.59806 8.34637 7.53416 8.49782 7.42205 8.60993C7.30995 8.72204 7.15849 8.78594 6.99996 8.78801Z"
                fill="currentColor"
            />
            <svg:path
                d="M6.99996 11.1887C6.84143 11.1866 6.68997 11.1227 6.57787 11.0106C6.46576 10.8985 6.40186 10.7471 6.39979 10.5885V10.1884C6.39979 10.0292 6.46302 9.87658 6.57557 9.76403C6.68813 9.65147 6.84078 9.58824 6.99996 9.58824C7.15914 9.58824 7.31179 9.65147 7.42435 9.76403C7.5369 9.87658 7.60013 10.0292 7.60013 10.1884V10.5885C7.59806 10.7471 7.53416 10.8985 7.42205 11.0106C7.30995 11.1227 7.15849 11.1866 6.99996 11.1887Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ExclamationTriangleIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="exclamation-triangle"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M13.4018 13.1893H0.598161C0.49329 13.189 0.390283 13.1615 0.299143 13.1097C0.208003 13.0578 0.131826 12.9832 0.0780112 12.8932C0.0268539 12.8015 0 12.6982 0 12.5931C0 12.4881 0.0268539 12.3848 0.0780112 12.293L6.47985 1.08982C6.53679 1.00399 6.61408 0.933574 6.70484 0.884867C6.7956 0.836159 6.897 0.810669 7 0.810669C7.103 0.810669 7.2044 0.836159 7.29516 0.884867C7.38592 0.933574 7.46321 1.00399 7.52015 1.08982L13.922 12.293C13.9731 12.3848 14 12.4881 14 12.5931C14 12.6982 13.9731 12.8015 13.922 12.8932C13.8682 12.9832 13.792 13.0578 13.7009 13.1097C13.6097 13.1615 13.5067 13.189 13.4018 13.1893ZM1.63046 11.989H12.3695L7 2.59425L1.63046 11.989Z"
                fill="currentColor"
            />
            <svg:path
                d="M6.99996 8.78801C6.84143 8.78594 6.68997 8.72204 6.57787 8.60993C6.46576 8.49782 6.40186 8.34637 6.39979 8.18784V5.38703C6.39979 5.22786 6.46302 5.0752 6.57557 4.96265C6.68813 4.85009 6.84078 4.78686 6.99996 4.78686C7.15914 4.78686 7.31179 4.85009 7.42435 4.96265C7.5369 5.0752 7.60013 5.22786 7.60013 5.38703V8.18784C7.59806 8.34637 7.53416 8.49782 7.42205 8.60993C7.30995 8.72204 7.15849 8.78594 6.99996 8.78801Z"
                fill="currentColor"
            />
            <svg:path
                d="M6.99996 11.1887C6.84143 11.1866 6.68997 11.1227 6.57787 11.0106C6.46576 10.8985 6.40186 10.7471 6.39979 10.5885V10.1884C6.39979 10.0292 6.46302 9.87658 6.57557 9.76403C6.68813 9.65147 6.84078 9.58824 6.99996 9.58824C7.15914 9.58824 7.31179 9.65147 7.42435 9.76403C7.5369 9.87658 7.60013 10.0292 7.60013 10.1884V10.5885C7.59806 10.7471 7.53416 10.8985 7.42205 11.0106C7.30995 11.1227 7.15849 11.1866 6.99996 11.1887Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-eye.mjs
var EyeIcon;
var init_primeng_icons_eye = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-eye.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    EyeIcon = class _EyeIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _EyeIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _EyeIcon, isStandalone: true, selector: '[data-p-icon="eye"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M0.0535499 7.25213C0.208567 7.59162 2.40413 12.4 7 12.4C11.5959 12.4 13.7914 7.59162 13.9465 7.25213C13.9487 7.2471 13.9506 7.24304 13.952 7.24001C13.9837 7.16396 14 7.08239 14 7.00001C14 6.91762 13.9837 6.83605 13.952 6.76001C13.9506 6.75697 13.9487 6.75292 13.9465 6.74788C13.7914 6.4084 11.5959 1.60001 7 1.60001C2.40413 1.60001 0.208567 6.40839 0.0535499 6.74788C0.0512519 6.75292 0.0494023 6.75697 0.048 6.76001C0.0163137 6.83605 0 6.91762 0 7.00001C0 7.08239 0.0163137 7.16396 0.048 7.24001C0.0494023 7.24304 0.0512519 7.2471 0.0535499 7.25213ZM7 11.2C3.664 11.2 1.736 7.92001 1.264 7.00001C1.736 6.08001 3.664 2.80001 7 2.80001C10.336 2.80001 12.264 6.08001 12.736 7.00001C12.264 7.92001 10.336 11.2 7 11.2ZM5.55551 9.16182C5.98308 9.44751 6.48576 9.6 7 9.6C7.68891 9.59789 8.349 9.32328 8.83614 8.83614C9.32328 8.349 9.59789 7.68891 9.59999 7C9.59999 6.48576 9.44751 5.98308 9.16182 5.55551C8.87612 5.12794 8.47006 4.7947 7.99497 4.59791C7.51988 4.40112 6.99711 4.34963 6.49276 4.44995C5.98841 4.55027 5.52513 4.7979 5.16152 5.16152C4.7979 5.52513 4.55027 5.98841 4.44995 6.49276C4.34963 6.99711 4.40112 7.51988 4.59791 7.99497C4.7947 8.47006 5.12794 8.87612 5.55551 9.16182ZM6.2222 5.83594C6.45243 5.6821 6.7231 5.6 7 5.6C7.37065 5.6021 7.72553 5.75027 7.98762 6.01237C8.24972 6.27446 8.39789 6.62934 8.4 7C8.4 7.27689 8.31789 7.54756 8.16405 7.77779C8.01022 8.00802 7.79157 8.18746 7.53575 8.29343C7.27994 8.39939 6.99844 8.42711 6.72687 8.37309C6.4553 8.31908 6.20584 8.18574 6.01005 7.98994C5.81425 7.79415 5.68091 7.54469 5.6269 7.27312C5.57288 7.00155 5.6006 6.72006 5.70656 6.46424C5.81253 6.20842 5.99197 5.98977 6.2222 5.83594Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: EyeIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="eye"]',
        standalone: true,
        template: `
        <svg:path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M0.0535499 7.25213C0.208567 7.59162 2.40413 12.4 7 12.4C11.5959 12.4 13.7914 7.59162 13.9465 7.25213C13.9487 7.2471 13.9506 7.24304 13.952 7.24001C13.9837 7.16396 14 7.08239 14 7.00001C14 6.91762 13.9837 6.83605 13.952 6.76001C13.9506 6.75697 13.9487 6.75292 13.9465 6.74788C13.7914 6.4084 11.5959 1.60001 7 1.60001C2.40413 1.60001 0.208567 6.40839 0.0535499 6.74788C0.0512519 6.75292 0.0494023 6.75697 0.048 6.76001C0.0163137 6.83605 0 6.91762 0 7.00001C0 7.08239 0.0163137 7.16396 0.048 7.24001C0.0494023 7.24304 0.0512519 7.2471 0.0535499 7.25213ZM7 11.2C3.664 11.2 1.736 7.92001 1.264 7.00001C1.736 6.08001 3.664 2.80001 7 2.80001C10.336 2.80001 12.264 6.08001 12.736 7.00001C12.264 7.92001 10.336 11.2 7 11.2ZM5.55551 9.16182C5.98308 9.44751 6.48576 9.6 7 9.6C7.68891 9.59789 8.349 9.32328 8.83614 8.83614C9.32328 8.349 9.59789 7.68891 9.59999 7C9.59999 6.48576 9.44751 5.98308 9.16182 5.55551C8.87612 5.12794 8.47006 4.7947 7.99497 4.59791C7.51988 4.40112 6.99711 4.34963 6.49276 4.44995C5.98841 4.55027 5.52513 4.7979 5.16152 5.16152C4.7979 5.52513 4.55027 5.98841 4.44995 6.49276C4.34963 6.99711 4.40112 7.51988 4.59791 7.99497C4.7947 8.47006 5.12794 8.87612 5.55551 9.16182ZM6.2222 5.83594C6.45243 5.6821 6.7231 5.6 7 5.6C7.37065 5.6021 7.72553 5.75027 7.98762 6.01237C8.24972 6.27446 8.39789 6.62934 8.4 7C8.4 7.27689 8.31789 7.54756 8.16405 7.77779C8.01022 8.00802 7.79157 8.18746 7.53575 8.29343C7.27994 8.39939 6.99844 8.42711 6.72687 8.37309C6.4553 8.31908 6.20584 8.18574 6.01005 7.98994C5.81425 7.79415 5.68091 7.54469 5.6269 7.27312C5.57288 7.00155 5.6006 6.72006 5.70656 6.46424C5.81253 6.20842 5.99197 5.98977 6.2222 5.83594Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-eyeslash.mjs
var EyeSlashIcon;
var init_primeng_icons_eyeslash = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-eyeslash.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    EyeSlashIcon = class _EyeSlashIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _EyeSlashIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _EyeSlashIcon, isStandalone: true, selector: '[data-p-icon="eyeslash"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.9414 6.74792C13.9437 6.75295 13.9455 6.757 13.9469 6.76003C13.982 6.8394 14.0001 6.9252 14.0001 7.01195C14.0001 7.0987 13.982 7.1845 13.9469 7.26386C13.6004 8.00059 13.1711 8.69549 12.6674 9.33515C12.6115 9.4071 12.54 9.46538 12.4582 9.50556C12.3765 9.54574 12.2866 9.56678 12.1955 9.56707C12.0834 9.56671 11.9737 9.53496 11.8788 9.47541C11.7838 9.41586 11.7074 9.3309 11.6583 9.23015C11.6092 9.12941 11.5893 9.01691 11.6008 8.90543C11.6124 8.79394 11.6549 8.68793 11.7237 8.5994C12.1065 8.09726 12.4437 7.56199 12.7313 6.99995C12.2595 6.08027 10.3402 2.8014 6.99732 2.8014C6.63723 2.80218 6.27816 2.83969 5.92569 2.91336C5.77666 2.93304 5.62568 2.89606 5.50263 2.80972C5.37958 2.72337 5.29344 2.59398 5.26125 2.44714C5.22907 2.30031 5.2532 2.14674 5.32885 2.01685C5.40451 1.88696 5.52618 1.79021 5.66978 1.74576C6.10574 1.64961 6.55089 1.60134 6.99732 1.60181C11.5916 1.60181 13.7864 6.40856 13.9414 6.74792ZM2.20333 1.61685C2.35871 1.61411 2.5091 1.67179 2.6228 1.77774L12.2195 11.3744C12.3318 11.4869 12.3949 11.6393 12.3949 11.7983C12.3949 11.9572 12.3318 12.1097 12.2195 12.2221C12.107 12.3345 11.9546 12.3976 11.7956 12.3976C11.6367 12.3976 11.4842 12.3345 11.3718 12.2221L10.5081 11.3584C9.46549 12.0426 8.24432 12.4042 6.99729 12.3981C2.403 12.3981 0.208197 7.59135 0.0532336 7.25198C0.0509364 7.24694 0.0490875 7.2429 0.0476856 7.23986C0.0162332 7.16518 3.05176e-05 7.08497 3.05176e-05 7.00394C3.05176e-05 6.92291 0.0162332 6.8427 0.0476856 6.76802C0.631261 5.47831 1.46902 4.31959 2.51084 3.36119L1.77509 2.62545C1.66914 2.51175 1.61146 2.36136 1.61421 2.20597C1.61695 2.05059 1.6799 1.90233 1.78979 1.79244C1.89968 1.68254 2.04794 1.6196 2.20333 1.61685ZM7.45314 8.35147L5.68574 6.57609V6.5361C5.5872 6.78938 5.56498 7.06597 5.62183 7.33173C5.67868 7.59749 5.8121 7.84078 6.00563 8.03158C6.19567 8.21043 6.43052 8.33458 6.68533 8.39089C6.94014 8.44721 7.20543 8.43359 7.45314 8.35147ZM1.26327 6.99994C1.7351 7.91163 3.64645 11.1985 6.99729 11.1985C7.9267 11.2048 8.8408 10.9618 9.64438 10.4947L8.35682 9.20718C7.86027 9.51441 7.27449 9.64491 6.69448 9.57752C6.11446 9.51014 5.57421 9.24881 5.16131 8.83592C4.74842 8.42303 4.4871 7.88277 4.41971 7.30276C4.35232 6.72274 4.48282 6.13697 4.79005 5.64041L3.35855 4.2089C2.4954 5.00336 1.78523 5.94935 1.26327 6.99994Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: EyeSlashIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="eyeslash"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.9414 6.74792C13.9437 6.75295 13.9455 6.757 13.9469 6.76003C13.982 6.8394 14.0001 6.9252 14.0001 7.01195C14.0001 7.0987 13.982 7.1845 13.9469 7.26386C13.6004 8.00059 13.1711 8.69549 12.6674 9.33515C12.6115 9.4071 12.54 9.46538 12.4582 9.50556C12.3765 9.54574 12.2866 9.56678 12.1955 9.56707C12.0834 9.56671 11.9737 9.53496 11.8788 9.47541C11.7838 9.41586 11.7074 9.3309 11.6583 9.23015C11.6092 9.12941 11.5893 9.01691 11.6008 8.90543C11.6124 8.79394 11.6549 8.68793 11.7237 8.5994C12.1065 8.09726 12.4437 7.56199 12.7313 6.99995C12.2595 6.08027 10.3402 2.8014 6.99732 2.8014C6.63723 2.80218 6.27816 2.83969 5.92569 2.91336C5.77666 2.93304 5.62568 2.89606 5.50263 2.80972C5.37958 2.72337 5.29344 2.59398 5.26125 2.44714C5.22907 2.30031 5.2532 2.14674 5.32885 2.01685C5.40451 1.88696 5.52618 1.79021 5.66978 1.74576C6.10574 1.64961 6.55089 1.60134 6.99732 1.60181C11.5916 1.60181 13.7864 6.40856 13.9414 6.74792ZM2.20333 1.61685C2.35871 1.61411 2.5091 1.67179 2.6228 1.77774L12.2195 11.3744C12.3318 11.4869 12.3949 11.6393 12.3949 11.7983C12.3949 11.9572 12.3318 12.1097 12.2195 12.2221C12.107 12.3345 11.9546 12.3976 11.7956 12.3976C11.6367 12.3976 11.4842 12.3345 11.3718 12.2221L10.5081 11.3584C9.46549 12.0426 8.24432 12.4042 6.99729 12.3981C2.403 12.3981 0.208197 7.59135 0.0532336 7.25198C0.0509364 7.24694 0.0490875 7.2429 0.0476856 7.23986C0.0162332 7.16518 3.05176e-05 7.08497 3.05176e-05 7.00394C3.05176e-05 6.92291 0.0162332 6.8427 0.0476856 6.76802C0.631261 5.47831 1.46902 4.31959 2.51084 3.36119L1.77509 2.62545C1.66914 2.51175 1.61146 2.36136 1.61421 2.20597C1.61695 2.05059 1.6799 1.90233 1.78979 1.79244C1.89968 1.68254 2.04794 1.6196 2.20333 1.61685ZM7.45314 8.35147L5.68574 6.57609V6.5361C5.5872 6.78938 5.56498 7.06597 5.62183 7.33173C5.67868 7.59749 5.8121 7.84078 6.00563 8.03158C6.19567 8.21043 6.43052 8.33458 6.68533 8.39089C6.94014 8.44721 7.20543 8.43359 7.45314 8.35147ZM1.26327 6.99994C1.7351 7.91163 3.64645 11.1985 6.99729 11.1985C7.9267 11.2048 8.8408 10.9618 9.64438 10.4947L8.35682 9.20718C7.86027 9.51441 7.27449 9.64491 6.69448 9.57752C6.11446 9.51014 5.57421 9.24881 5.16131 8.83592C4.74842 8.42303 4.4871 7.88277 4.41971 7.30276C4.35232 6.72274 4.48282 6.13697 4.79005 5.64041L3.35855 4.2089C2.4954 5.00336 1.78523 5.94935 1.26327 6.99994Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-filter.mjs
var FilterIcon;
var init_primeng_icons_filter = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-filter.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    FilterIcon = class _FilterIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FilterIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _FilterIcon, isStandalone: true, selector: '[data-p-icon="filter"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M8.64708 14H5.35296C5.18981 13.9979 5.03395 13.9321 4.91858 13.8167C4.8032 13.7014 4.73745 13.5455 4.73531 13.3824V7L0.329431 0.98C0.259794 0.889466 0.217389 0.780968 0.20718 0.667208C0.19697 0.553448 0.219379 0.439133 0.271783 0.337647C0.324282 0.236453 0.403423 0.151519 0.500663 0.0920138C0.597903 0.0325088 0.709548 0.000692754 0.823548 0H13.1765C13.2905 0.000692754 13.4021 0.0325088 13.4994 0.0920138C13.5966 0.151519 13.6758 0.236453 13.7283 0.337647C13.7807 0.439133 13.8031 0.553448 13.7929 0.667208C13.7826 0.780968 13.7402 0.889466 13.6706 0.98L9.26472 7V13.3824C9.26259 13.5455 9.19683 13.7014 9.08146 13.8167C8.96609 13.9321 8.81022 13.9979 8.64708 14ZM5.97061 12.7647H8.02943V6.79412C8.02878 6.66289 8.07229 6.53527 8.15296 6.43177L11.9412 1.23529H2.05884L5.86355 6.43177C5.94422 6.53527 5.98773 6.66289 5.98708 6.79412L5.97061 12.7647Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: FilterIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="filter"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M8.64708 14H5.35296C5.18981 13.9979 5.03395 13.9321 4.91858 13.8167C4.8032 13.7014 4.73745 13.5455 4.73531 13.3824V7L0.329431 0.98C0.259794 0.889466 0.217389 0.780968 0.20718 0.667208C0.19697 0.553448 0.219379 0.439133 0.271783 0.337647C0.324282 0.236453 0.403423 0.151519 0.500663 0.0920138C0.597903 0.0325088 0.709548 0.000692754 0.823548 0H13.1765C13.2905 0.000692754 13.4021 0.0325088 13.4994 0.0920138C13.5966 0.151519 13.6758 0.236453 13.7283 0.337647C13.7807 0.439133 13.8031 0.553448 13.7929 0.667208C13.7826 0.780968 13.7402 0.889466 13.6706 0.98L9.26472 7V13.3824C9.26259 13.5455 9.19683 13.7014 9.08146 13.8167C8.96609 13.9321 8.81022 13.9979 8.64708 14ZM5.97061 12.7647H8.02943V6.79412C8.02878 6.66289 8.07229 6.53527 8.15296 6.43177L11.9412 1.23529H2.05884L5.86355 6.43177C5.94422 6.53527 5.98773 6.66289 5.98708 6.79412L5.97061 12.7647Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-filterslash.mjs
var FilterSlashIcon;
var init_primeng_icons_filterslash = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-filterslash.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    FilterSlashIcon = class _FilterSlashIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FilterSlashIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _FilterSlashIcon, isStandalone: true, selector: '[data-p-icon="filter-slash"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.4994 0.0920138C13.5967 0.151519 13.6758 0.236453 13.7283 0.337647C13.7807 0.439133 13.8031 0.553448 13.7929 0.667208C13.7827 0.780968 13.7403 0.889466 13.6707 0.98L11.406 4.06823C11.3099 4.19928 11.1656 4.28679 11.005 4.3115C10.8444 4.33621 10.6805 4.2961 10.5495 4.2C10.4184 4.1039 10.3309 3.95967 10.3062 3.79905C10.2815 3.63843 10.3216 3.47458 10.4177 3.34353L11.9412 1.23529H7.41184C7.24803 1.23529 7.09093 1.17022 6.97509 1.05439C6.85926 0.938558 6.79419 0.781457 6.79419 0.617647C6.79419 0.453837 6.85926 0.296736 6.97509 0.180905C7.09093 0.0650733 7.24803 0 7.41184 0H13.1765C13.2905 0.000692754 13.4022 0.0325088 13.4994 0.0920138ZM4.20008 0.181168H4.24126L13.2013 9.03411C13.3169 9.14992 13.3819 9.3069 13.3819 9.47058C13.3819 9.63426 13.3169 9.79124 13.2013 9.90705C13.1445 9.96517 13.0766 10.0112 13.0016 10.0423C12.9266 10.0735 12.846 10.0891 12.7648 10.0882C12.6836 10.0886 12.6032 10.0728 12.5283 10.0417C12.4533 10.0106 12.3853 9.96479 12.3283 9.90705L9.3142 6.92587L9.26479 6.99999V13.3823C9.26265 13.5455 9.19689 13.7014 9.08152 13.8167C8.96615 13.9321 8.81029 13.9979 8.64714 14H5.35302C5.18987 13.9979 5.03401 13.9321 4.91864 13.8167C4.80327 13.7014 4.73751 13.5455 4.73537 13.3823V6.99999L0.329492 1.02117C0.259855 0.930634 0.21745 0.822137 0.207241 0.708376C0.197031 0.594616 0.21944 0.480301 0.271844 0.378815C0.324343 0.277621 0.403484 0.192687 0.500724 0.133182C0.597964 0.073677 0.709609 0.041861 0.823609 0.0411682H3.86243C3.92448 0.0461551 3.9855 0.060022 4.04361 0.0823446C4.10037 0.10735 4.15311 0.140655 4.20008 0.181168ZM8.02949 6.79411C8.02884 6.66289 8.07235 6.53526 8.15302 6.43176L8.42478 6.05293L3.55773 1.23529H2.0589L5.84714 6.43176C5.92781 6.53526 5.97132 6.66289 5.97067 6.79411V12.7647H8.02949V6.79411Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: FilterSlashIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="filter-slash"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.4994 0.0920138C13.5967 0.151519 13.6758 0.236453 13.7283 0.337647C13.7807 0.439133 13.8031 0.553448 13.7929 0.667208C13.7827 0.780968 13.7403 0.889466 13.6707 0.98L11.406 4.06823C11.3099 4.19928 11.1656 4.28679 11.005 4.3115C10.8444 4.33621 10.6805 4.2961 10.5495 4.2C10.4184 4.1039 10.3309 3.95967 10.3062 3.79905C10.2815 3.63843 10.3216 3.47458 10.4177 3.34353L11.9412 1.23529H7.41184C7.24803 1.23529 7.09093 1.17022 6.97509 1.05439C6.85926 0.938558 6.79419 0.781457 6.79419 0.617647C6.79419 0.453837 6.85926 0.296736 6.97509 0.180905C7.09093 0.0650733 7.24803 0 7.41184 0H13.1765C13.2905 0.000692754 13.4022 0.0325088 13.4994 0.0920138ZM4.20008 0.181168H4.24126L13.2013 9.03411C13.3169 9.14992 13.3819 9.3069 13.3819 9.47058C13.3819 9.63426 13.3169 9.79124 13.2013 9.90705C13.1445 9.96517 13.0766 10.0112 13.0016 10.0423C12.9266 10.0735 12.846 10.0891 12.7648 10.0882C12.6836 10.0886 12.6032 10.0728 12.5283 10.0417C12.4533 10.0106 12.3853 9.96479 12.3283 9.90705L9.3142 6.92587L9.26479 6.99999V13.3823C9.26265 13.5455 9.19689 13.7014 9.08152 13.8167C8.96615 13.9321 8.81029 13.9979 8.64714 14H5.35302C5.18987 13.9979 5.03401 13.9321 4.91864 13.8167C4.80327 13.7014 4.73751 13.5455 4.73537 13.3823V6.99999L0.329492 1.02117C0.259855 0.930634 0.21745 0.822137 0.207241 0.708376C0.197031 0.594616 0.21944 0.480301 0.271844 0.378815C0.324343 0.277621 0.403484 0.192687 0.500724 0.133182C0.597964 0.073677 0.709609 0.041861 0.823609 0.0411682H3.86243C3.92448 0.0461551 3.9855 0.060022 4.04361 0.0823446C4.10037 0.10735 4.15311 0.140655 4.20008 0.181168ZM8.02949 6.79411C8.02884 6.66289 8.07235 6.53526 8.15302 6.43176L8.42478 6.05293L3.55773 1.23529H2.0589L5.84714 6.43176C5.92781 6.53526 5.97132 6.66289 5.97067 6.79411V12.7647H8.02949V6.79411Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-home.mjs
var HomeIcon;
var init_primeng_icons_home = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-home.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    HomeIcon = class _HomeIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _HomeIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _HomeIcon, isStandalone: true, selector: '[data-p-icon="home"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.4175 6.79971C13.2874 6.80029 13.1608 6.75807 13.057 6.67955L12.4162 6.19913V12.6073C12.4141 12.7659 12.3502 12.9176 12.2379 13.0298C12.1257 13.142 11.9741 13.206 11.8154 13.208H8.61206C8.61179 13.208 8.61151 13.208 8.61123 13.2081C8.61095 13.208 8.61068 13.208 8.6104 13.208H5.41076C5.40952 13.208 5.40829 13.2081 5.40705 13.2081C5.40581 13.2081 5.40458 13.208 5.40334 13.208H2.20287C2.04418 13.206 1.89257 13.142 1.78035 13.0298C1.66813 12.9176 1.60416 12.7659 1.60209 12.6073V6.19914L0.961256 6.67955C0.833786 6.77515 0.673559 6.8162 0.515823 6.79367C0.358086 6.77114 0.215762 6.68686 0.120159 6.55939C0.0245566 6.43192 -0.0164931 6.2717 0.00604063 6.11396C0.0285744 5.95622 0.112846 5.8139 0.240316 5.7183L1.83796 4.52007L1.84689 4.51337L6.64868 0.912027C6.75267 0.834032 6.87915 0.79187 7.00915 0.79187C7.13914 0.79187 7.26562 0.834032 7.36962 0.912027L12.1719 4.51372L12.1799 4.51971L13.778 5.7183C13.8943 5.81278 13.9711 5.94732 13.9934 6.09553C14.0156 6.24373 13.9816 6.39489 13.8981 6.51934C13.8471 6.60184 13.7766 6.67054 13.6928 6.71942C13.609 6.76831 13.5144 6.79587 13.4175 6.79971ZM6.00783 12.0065H8.01045V7.60074H6.00783V12.0065ZM9.21201 12.0065V6.99995C9.20994 6.84126 9.14598 6.68965 9.03375 6.57743C8.92153 6.46521 8.76992 6.40124 8.61123 6.39917H5.40705C5.24836 6.40124 5.09675 6.46521 4.98453 6.57743C4.8723 6.68965 4.80834 6.84126 4.80627 6.99995V12.0065H2.80366V5.29836L7.00915 2.14564L11.2146 5.29836V12.0065H9.21201Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: HomeIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="home"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.4175 6.79971C13.2874 6.80029 13.1608 6.75807 13.057 6.67955L12.4162 6.19913V12.6073C12.4141 12.7659 12.3502 12.9176 12.2379 13.0298C12.1257 13.142 11.9741 13.206 11.8154 13.208H8.61206C8.61179 13.208 8.61151 13.208 8.61123 13.2081C8.61095 13.208 8.61068 13.208 8.6104 13.208H5.41076C5.40952 13.208 5.40829 13.2081 5.40705 13.2081C5.40581 13.2081 5.40458 13.208 5.40334 13.208H2.20287C2.04418 13.206 1.89257 13.142 1.78035 13.0298C1.66813 12.9176 1.60416 12.7659 1.60209 12.6073V6.19914L0.961256 6.67955C0.833786 6.77515 0.673559 6.8162 0.515823 6.79367C0.358086 6.77114 0.215762 6.68686 0.120159 6.55939C0.0245566 6.43192 -0.0164931 6.2717 0.00604063 6.11396C0.0285744 5.95622 0.112846 5.8139 0.240316 5.7183L1.83796 4.52007L1.84689 4.51337L6.64868 0.912027C6.75267 0.834032 6.87915 0.79187 7.00915 0.79187C7.13914 0.79187 7.26562 0.834032 7.36962 0.912027L12.1719 4.51372L12.1799 4.51971L13.778 5.7183C13.8943 5.81278 13.9711 5.94732 13.9934 6.09553C14.0156 6.24373 13.9816 6.39489 13.8981 6.51934C13.8471 6.60184 13.7766 6.67054 13.6928 6.71942C13.609 6.76831 13.5144 6.79587 13.4175 6.79971ZM6.00783 12.0065H8.01045V7.60074H6.00783V12.0065ZM9.21201 12.0065V6.99995C9.20994 6.84126 9.14598 6.68965 9.03375 6.57743C8.92153 6.46521 8.76992 6.40124 8.61123 6.39917H5.40705C5.24836 6.40124 5.09675 6.46521 4.98453 6.57743C4.8723 6.68965 4.80834 6.84126 4.80627 6.99995V12.0065H2.80366V5.29836L7.00915 2.14564L11.2146 5.29836V12.0065H9.21201Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-infocircle.mjs
var InfoCircleIcon;
var init_primeng_icons_infocircle = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-infocircle.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    InfoCircleIcon = class _InfoCircleIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _InfoCircleIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _InfoCircleIcon, isStandalone: true, selector: '[data-p-icon="info-circle"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M3.11101 12.8203C4.26215 13.5895 5.61553 14 7 14C8.85652 14 10.637 13.2625 11.9497 11.9497C13.2625 10.637 14 8.85652 14 7C14 5.61553 13.5895 4.26215 12.8203 3.11101C12.0511 1.95987 10.9579 1.06266 9.67879 0.532846C8.3997 0.00303296 6.99224 -0.13559 5.63437 0.134506C4.2765 0.404603 3.02922 1.07129 2.05026 2.05026C1.07129 3.02922 0.404603 4.2765 0.134506 5.63437C-0.13559 6.99224 0.00303296 8.3997 0.532846 9.67879C1.06266 10.9579 1.95987 12.0511 3.11101 12.8203ZM3.75918 2.14976C4.71846 1.50879 5.84628 1.16667 7 1.16667C8.5471 1.16667 10.0308 1.78125 11.1248 2.87521C12.2188 3.96918 12.8333 5.45291 12.8333 7C12.8333 8.15373 12.4912 9.28154 11.8502 10.2408C11.2093 11.2001 10.2982 11.9478 9.23232 12.3893C8.16642 12.8308 6.99353 12.9463 5.86198 12.7212C4.73042 12.4962 3.69102 11.9406 2.87521 11.1248C2.05941 10.309 1.50384 9.26958 1.27876 8.13803C1.05367 7.00647 1.16919 5.83358 1.61071 4.76768C2.05222 3.70178 2.79989 2.79074 3.75918 2.14976ZM7.00002 4.8611C6.84594 4.85908 6.69873 4.79698 6.58977 4.68801C6.48081 4.57905 6.4187 4.43185 6.41669 4.27776V3.88888C6.41669 3.73417 6.47815 3.58579 6.58754 3.4764C6.69694 3.367 6.84531 3.30554 7.00002 3.30554C7.15473 3.30554 7.3031 3.367 7.4125 3.4764C7.52189 3.58579 7.58335 3.73417 7.58335 3.88888V4.27776C7.58134 4.43185 7.51923 4.57905 7.41027 4.68801C7.30131 4.79698 7.1541 4.85908 7.00002 4.8611ZM7.00002 10.6945C6.84594 10.6925 6.69873 10.6304 6.58977 10.5214C6.48081 10.4124 6.4187 10.2652 6.41669 10.1111V6.22225C6.41669 6.06754 6.47815 5.91917 6.58754 5.80977C6.69694 5.70037 6.84531 5.63892 7.00002 5.63892C7.15473 5.63892 7.3031 5.70037 7.4125 5.80977C7.52189 5.91917 7.58335 6.06754 7.58335 6.22225V10.1111C7.58134 10.2652 7.51923 10.4124 7.41027 10.5214C7.30131 10.6304 7.1541 10.6925 7.00002 10.6945Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: InfoCircleIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="info-circle"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M3.11101 12.8203C4.26215 13.5895 5.61553 14 7 14C8.85652 14 10.637 13.2625 11.9497 11.9497C13.2625 10.637 14 8.85652 14 7C14 5.61553 13.5895 4.26215 12.8203 3.11101C12.0511 1.95987 10.9579 1.06266 9.67879 0.532846C8.3997 0.00303296 6.99224 -0.13559 5.63437 0.134506C4.2765 0.404603 3.02922 1.07129 2.05026 2.05026C1.07129 3.02922 0.404603 4.2765 0.134506 5.63437C-0.13559 6.99224 0.00303296 8.3997 0.532846 9.67879C1.06266 10.9579 1.95987 12.0511 3.11101 12.8203ZM3.75918 2.14976C4.71846 1.50879 5.84628 1.16667 7 1.16667C8.5471 1.16667 10.0308 1.78125 11.1248 2.87521C12.2188 3.96918 12.8333 5.45291 12.8333 7C12.8333 8.15373 12.4912 9.28154 11.8502 10.2408C11.2093 11.2001 10.2982 11.9478 9.23232 12.3893C8.16642 12.8308 6.99353 12.9463 5.86198 12.7212C4.73042 12.4962 3.69102 11.9406 2.87521 11.1248C2.05941 10.309 1.50384 9.26958 1.27876 8.13803C1.05367 7.00647 1.16919 5.83358 1.61071 4.76768C2.05222 3.70178 2.79989 2.79074 3.75918 2.14976ZM7.00002 4.8611C6.84594 4.85908 6.69873 4.79698 6.58977 4.68801C6.48081 4.57905 6.4187 4.43185 6.41669 4.27776V3.88888C6.41669 3.73417 6.47815 3.58579 6.58754 3.4764C6.69694 3.367 6.84531 3.30554 7.00002 3.30554C7.15473 3.30554 7.3031 3.367 7.4125 3.4764C7.52189 3.58579 7.58335 3.73417 7.58335 3.88888V4.27776C7.58134 4.43185 7.51923 4.57905 7.41027 4.68801C7.30131 4.79698 7.1541 4.85908 7.00002 4.8611ZM7.00002 10.6945C6.84594 10.6925 6.69873 10.6304 6.58977 10.5214C6.48081 10.4124 6.4187 10.2652 6.41669 10.1111V6.22225C6.41669 6.06754 6.47815 5.91917 6.58754 5.80977C6.69694 5.70037 6.84531 5.63892 7.00002 5.63892C7.15473 5.63892 7.3031 5.70037 7.4125 5.80977C7.52189 5.91917 7.58335 6.06754 7.58335 6.22225V10.1111C7.58134 10.2652 7.51923 10.4124 7.41027 10.5214C7.30131 10.6304 7.1541 10.6925 7.00002 10.6945Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-minus.mjs
var MinusIcon;
var init_primeng_icons_minus = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-minus.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    MinusIcon = class _MinusIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _MinusIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _MinusIcon, isStandalone: true, selector: '[data-p-icon="minus"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M13.2222 7.77778H0.777778C0.571498 7.77778 0.373667 7.69584 0.227806 7.54998C0.0819442 7.40412 0 7.20629 0 7.00001C0 6.79373 0.0819442 6.5959 0.227806 6.45003C0.373667 6.30417 0.571498 6.22223 0.777778 6.22223H13.2222C13.4285 6.22223 13.6263 6.30417 13.7722 6.45003C13.9181 6.5959 14 6.79373 14 7.00001C14 7.20629 13.9181 7.40412 13.7722 7.54998C13.6263 7.69584 13.4285 7.77778 13.2222 7.77778Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: MinusIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="minus"]',
        standalone: true,
        template: `
        <svg:path
            d="M13.2222 7.77778H0.777778C0.571498 7.77778 0.373667 7.69584 0.227806 7.54998C0.0819442 7.40412 0 7.20629 0 7.00001C0 6.79373 0.0819442 6.5959 0.227806 6.45003C0.373667 6.30417 0.571498 6.22223 0.777778 6.22223H13.2222C13.4285 6.22223 13.6263 6.30417 13.7722 6.45003C13.9181 6.5959 14 6.79373 14 7.00001C14 7.20629 13.9181 7.40412 13.7722 7.54998C13.6263 7.69584 13.4285 7.77778 13.2222 7.77778Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-pencil.mjs
var PencilIcon;
var init_primeng_icons_pencil = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-pencil.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    PencilIcon = class _PencilIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _PencilIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _PencilIcon, isStandalone: true, selector: '[data-p-icon="pencil"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M0.609628 13.959C0.530658 13.9599 0.452305 13.9451 0.379077 13.9156C0.305849 13.8861 0.239191 13.8424 0.18294 13.787C0.118447 13.7234 0.0688234 13.6464 0.0376166 13.5614C0.00640987 13.4765 -0.00560954 13.3857 0.00241768 13.2956L0.25679 10.1501C0.267698 10.0041 0.331934 9.86709 0.437312 9.76516L9.51265 0.705715C10.0183 0.233014 10.6911 -0.0203041 11.3835 0.00127367C12.0714 0.00660201 12.7315 0.27311 13.2298 0.746671C13.7076 1.23651 13.9824 1.88848 13.9992 2.57201C14.0159 3.25554 13.7733 3.92015 13.32 4.4327L4.23648 13.5331C4.13482 13.6342 4.0017 13.6978 3.85903 13.7133L0.667067 14L0.609628 13.959ZM1.43018 10.4696L1.25787 12.714L3.50619 12.5092L12.4502 3.56444C12.6246 3.35841 12.7361 3.10674 12.7714 2.83933C12.8067 2.57193 12.7644 2.30002 12.6495 2.05591C12.5346 1.8118 12.3519 1.60575 12.1231 1.46224C11.8943 1.31873 11.6291 1.2438 11.3589 1.24633C11.1813 1.23508 11.0033 1.25975 10.8355 1.31887C10.6677 1.37798 10.5136 1.47033 10.3824 1.59036L1.43018 10.4696Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: PencilIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="pencil"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M0.609628 13.959C0.530658 13.9599 0.452305 13.9451 0.379077 13.9156C0.305849 13.8861 0.239191 13.8424 0.18294 13.787C0.118447 13.7234 0.0688234 13.6464 0.0376166 13.5614C0.00640987 13.4765 -0.00560954 13.3857 0.00241768 13.2956L0.25679 10.1501C0.267698 10.0041 0.331934 9.86709 0.437312 9.76516L9.51265 0.705715C10.0183 0.233014 10.6911 -0.0203041 11.3835 0.00127367C12.0714 0.00660201 12.7315 0.27311 13.2298 0.746671C13.7076 1.23651 13.9824 1.88848 13.9992 2.57201C14.0159 3.25554 13.7733 3.92015 13.32 4.4327L4.23648 13.5331C4.13482 13.6342 4.0017 13.6978 3.85903 13.7133L0.667067 14L0.609628 13.959ZM1.43018 10.4696L1.25787 12.714L3.50619 12.5092L12.4502 3.56444C12.6246 3.35841 12.7361 3.10674 12.7714 2.83933C12.8067 2.57193 12.7644 2.30002 12.6495 2.05591C12.5346 1.8118 12.3519 1.60575 12.1231 1.46224C11.8943 1.31873 11.6291 1.2438 11.3589 1.24633C11.1813 1.23508 11.0033 1.25975 10.8355 1.31887C10.6677 1.37798 10.5136 1.47033 10.3824 1.59036L1.43018 10.4696Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-plus.mjs
var PlusIcon;
var init_primeng_icons_plus = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-plus.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    PlusIcon = class _PlusIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _PlusIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _PlusIcon, isStandalone: true, selector: '[data-p-icon="plus"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M7.67742 6.32258V0.677419C7.67742 0.497757 7.60605 0.325452 7.47901 0.198411C7.35197 0.0713707 7.17966 0 7 0C6.82034 0 6.64803 0.0713707 6.52099 0.198411C6.39395 0.325452 6.32258 0.497757 6.32258 0.677419V6.32258H0.677419C0.497757 6.32258 0.325452 6.39395 0.198411 6.52099C0.0713707 6.64803 0 6.82034 0 7C0 7.17966 0.0713707 7.35197 0.198411 7.47901C0.325452 7.60605 0.497757 7.67742 0.677419 7.67742H6.32258V13.3226C6.32492 13.5015 6.39704 13.6725 6.52358 13.799C6.65012 13.9255 6.82106 13.9977 7 14C7.17966 14 7.35197 13.9286 7.47901 13.8016C7.60605 13.6745 7.67742 13.5022 7.67742 13.3226V7.67742H13.3226C13.5022 7.67742 13.6745 7.60605 13.8016 7.47901C13.9286 7.35197 14 7.17966 14 7C13.9977 6.82106 13.9255 6.65012 13.799 6.52358C13.6725 6.39704 13.5015 6.32492 13.3226 6.32258H7.67742Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: PlusIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="plus"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M7.67742 6.32258V0.677419C7.67742 0.497757 7.60605 0.325452 7.47901 0.198411C7.35197 0.0713707 7.17966 0 7 0C6.82034 0 6.64803 0.0713707 6.52099 0.198411C6.39395 0.325452 6.32258 0.497757 6.32258 0.677419V6.32258H0.677419C0.497757 6.32258 0.325452 6.39395 0.198411 6.52099C0.0713707 6.64803 0 6.82034 0 7C0 7.17966 0.0713707 7.35197 0.198411 7.47901C0.325452 7.60605 0.497757 7.67742 0.677419 7.67742H6.32258V13.3226C6.32492 13.5015 6.39704 13.6725 6.52358 13.799C6.65012 13.9255 6.82106 13.9977 7 14C7.17966 14 7.35197 13.9286 7.47901 13.8016C7.60605 13.6745 7.67742 13.5022 7.67742 13.3226V7.67742H13.3226C13.5022 7.67742 13.6745 7.60605 13.8016 7.47901C13.9286 7.35197 14 7.17966 14 7C13.9977 6.82106 13.9255 6.65012 13.799 6.52358C13.6725 6.39704 13.5015 6.32492 13.3226 6.32258H7.67742Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-refresh.mjs
var RefreshIcon;
var init_primeng_icons_refresh = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-refresh.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    RefreshIcon = class _RefreshIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _RefreshIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _RefreshIcon, isStandalone: true, selector: '[data-p-icon="refresh"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.77051 5.96336C6.84324 5.99355 6.92127 6.00891 7.00002 6.00854C7.07877 6.00891 7.1568 5.99355 7.22953 5.96336C7.30226 5.93317 7.36823 5.88876 7.42357 5.83273L9.82101 3.43529C9.93325 3.32291 9.99629 3.17058 9.99629 3.01175C9.99629 2.85292 9.93325 2.70058 9.82101 2.5882L7.42357 0.190763C7.3687 0.131876 7.30253 0.0846451 7.22901 0.0518865C7.15549 0.019128 7.07612 0.00151319 6.99564 9.32772e-05C6.91517 -0.00132663 6.83523 0.0134773 6.7606 0.0436218C6.68597 0.0737664 6.61817 0.118634 6.56126 0.175548C6.50435 0.232462 6.45948 0.300257 6.42933 0.374888C6.39919 0.449519 6.38439 0.529456 6.38581 0.609933C6.38722 0.690409 6.40484 0.769775 6.4376 0.843296C6.47036 0.916817 6.51759 0.982986 6.57647 1.03786L7.95103 2.41241H6.99998C5.46337 2.41241 3.98969 3.02283 2.90314 4.10938C1.81659 5.19593 1.20618 6.66961 1.20618 8.20622C1.20618 9.74283 1.81659 11.2165 2.90314 12.3031C3.98969 13.3896 5.46337 14 6.99998 14C8.53595 13.9979 10.0084 13.3868 11.0945 12.3007C12.1806 11.2146 12.7917 9.74218 12.7938 8.20622C12.7938 8.04726 12.7306 7.89481 12.6182 7.78241C12.5058 7.67001 12.3534 7.60686 12.1944 7.60686C12.0355 7.60686 11.883 7.67001 11.7706 7.78241C11.6582 7.89481 11.5951 8.04726 11.5951 8.20622C11.5951 9.11504 11.3256 10.0035 10.8207 10.7591C10.3157 11.5148 9.59809 12.1037 8.75845 12.4515C7.9188 12.7993 6.99489 12.8903 6.10353 12.713C5.21217 12.5357 4.3934 12.0981 3.75077 11.4554C3.10813 10.8128 2.67049 9.99404 2.49319 9.10268C2.31589 8.21132 2.40688 7.2874 2.75468 6.44776C3.10247 5.60811 3.69143 4.89046 4.44709 4.38554C5.20275 3.88063 6.09116 3.61113 6.99998 3.61113H7.95098L6.57647 4.98564C6.46423 5.09802 6.40119 5.25035 6.40119 5.40918C6.40119 5.56801 6.46423 5.72035 6.57647 5.83273C6.63181 5.88876 6.69778 5.93317 6.77051 5.96336Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: RefreshIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="refresh"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.77051 5.96336C6.84324 5.99355 6.92127 6.00891 7.00002 6.00854C7.07877 6.00891 7.1568 5.99355 7.22953 5.96336C7.30226 5.93317 7.36823 5.88876 7.42357 5.83273L9.82101 3.43529C9.93325 3.32291 9.99629 3.17058 9.99629 3.01175C9.99629 2.85292 9.93325 2.70058 9.82101 2.5882L7.42357 0.190763C7.3687 0.131876 7.30253 0.0846451 7.22901 0.0518865C7.15549 0.019128 7.07612 0.00151319 6.99564 9.32772e-05C6.91517 -0.00132663 6.83523 0.0134773 6.7606 0.0436218C6.68597 0.0737664 6.61817 0.118634 6.56126 0.175548C6.50435 0.232462 6.45948 0.300257 6.42933 0.374888C6.39919 0.449519 6.38439 0.529456 6.38581 0.609933C6.38722 0.690409 6.40484 0.769775 6.4376 0.843296C6.47036 0.916817 6.51759 0.982986 6.57647 1.03786L7.95103 2.41241H6.99998C5.46337 2.41241 3.98969 3.02283 2.90314 4.10938C1.81659 5.19593 1.20618 6.66961 1.20618 8.20622C1.20618 9.74283 1.81659 11.2165 2.90314 12.3031C3.98969 13.3896 5.46337 14 6.99998 14C8.53595 13.9979 10.0084 13.3868 11.0945 12.3007C12.1806 11.2146 12.7917 9.74218 12.7938 8.20622C12.7938 8.04726 12.7306 7.89481 12.6182 7.78241C12.5058 7.67001 12.3534 7.60686 12.1944 7.60686C12.0355 7.60686 11.883 7.67001 11.7706 7.78241C11.6582 7.89481 11.5951 8.04726 11.5951 8.20622C11.5951 9.11504 11.3256 10.0035 10.8207 10.7591C10.3157 11.5148 9.59809 12.1037 8.75845 12.4515C7.9188 12.7993 6.99489 12.8903 6.10353 12.713C5.21217 12.5357 4.3934 12.0981 3.75077 11.4554C3.10813 10.8128 2.67049 9.99404 2.49319 9.10268C2.31589 8.21132 2.40688 7.2874 2.75468 6.44776C3.10247 5.60811 3.69143 4.89046 4.44709 4.38554C5.20275 3.88063 6.09116 3.61113 6.99998 3.61113H7.95098L6.57647 4.98564C6.46423 5.09802 6.40119 5.25035 6.40119 5.40918C6.40119 5.56801 6.46423 5.72035 6.57647 5.83273C6.63181 5.88876 6.69778 5.93317 6.77051 5.96336Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-search.mjs
var SearchIcon;
var init_primeng_icons_search = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-search.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    SearchIcon = class _SearchIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _SearchIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _SearchIcon, isStandalone: true, selector: '[data-p-icon="search"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: SearchIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="search"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-searchminus.mjs
var SearchMinusIcon;
var init_primeng_icons_searchminus = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-searchminus.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    SearchMinusIcon = class _SearchMinusIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _SearchMinusIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _SearchMinusIcon, isStandalone: true, selector: '[data-p-icon="search-minus"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.0208 12.0411C4.83005 12.0411 3.66604 11.688 2.67596 11.0265C1.68589 10.3649 0.914216 9.42464 0.458534 8.32452C0.00285271 7.22441 -0.116374 6.01388 0.11593 4.84601C0.348235 3.67813 0.921637 2.60537 1.76363 1.76338C2.60562 0.921393 3.67838 0.34799 4.84625 0.115686C6.01412 -0.116618 7.22466 0.00260857 8.32477 0.45829C9.42488 0.913972 10.3652 1.68564 11.0267 2.67572C11.6883 3.66579 12.0414 4.8298 12.0414 6.02056C12.0395 7.41563 11.5542 8.76029 10.6783 9.8305L13.8244 12.9765C13.9367 13.089 13.9997 13.2414 13.9997 13.4003C13.9997 13.5592 13.9367 13.7116 13.8244 13.8241C13.769 13.8801 13.703 13.9245 13.6302 13.9548C13.5575 13.985 13.4794 14.0003 13.4006 14C13.3218 14.0003 13.2437 13.985 13.171 13.9548C13.0982 13.9245 13.0322 13.8801 12.9768 13.8241L9.83082 10.678C8.76059 11.5539 7.4159 12.0393 6.0208 12.0411ZM6.0208 1.20731C5.07199 1.20731 4.14449 1.48867 3.35559 2.0158C2.56669 2.54292 1.95181 3.29215 1.58872 4.16874C1.22562 5.04532 1.13062 6.00989 1.31572 6.94046C1.50083 7.87104 1.95772 8.72583 2.62863 9.39674C3.29954 10.0676 4.15433 10.5245 5.0849 10.7096C6.01548 10.8947 6.98005 10.7997 7.85663 10.4367C8.73322 10.0736 9.48244 9.45868 10.0096 8.66978C10.5367 7.88088 10.8181 6.95337 10.8181 6.00457C10.8181 4.73226 10.3126 3.51206 9.41297 2.6124C8.51331 1.71274 7.29311 1.20731 6.0208 1.20731ZM4.00591 6.60422H8.00362C8.16266 6.60422 8.31518 6.54104 8.42764 6.42859C8.5401 6.31613 8.60328 6.1636 8.60328 6.00456C8.60328 5.84553 8.5401 5.693 8.42764 5.58054C8.31518 5.46809 8.16266 5.40491 8.00362 5.40491H4.00591C3.84687 5.40491 3.69434 5.46809 3.58189 5.58054C3.46943 5.693 3.40625 5.84553 3.40625 6.00456C3.40625 6.1636 3.46943 6.31613 3.58189 6.42859C3.69434 6.54104 3.84687 6.60422 4.00591 6.60422Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: SearchMinusIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="search-minus"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.0208 12.0411C4.83005 12.0411 3.66604 11.688 2.67596 11.0265C1.68589 10.3649 0.914216 9.42464 0.458534 8.32452C0.00285271 7.22441 -0.116374 6.01388 0.11593 4.84601C0.348235 3.67813 0.921637 2.60537 1.76363 1.76338C2.60562 0.921393 3.67838 0.34799 4.84625 0.115686C6.01412 -0.116618 7.22466 0.00260857 8.32477 0.45829C9.42488 0.913972 10.3652 1.68564 11.0267 2.67572C11.6883 3.66579 12.0414 4.8298 12.0414 6.02056C12.0395 7.41563 11.5542 8.76029 10.6783 9.8305L13.8244 12.9765C13.9367 13.089 13.9997 13.2414 13.9997 13.4003C13.9997 13.5592 13.9367 13.7116 13.8244 13.8241C13.769 13.8801 13.703 13.9245 13.6302 13.9548C13.5575 13.985 13.4794 14.0003 13.4006 14C13.3218 14.0003 13.2437 13.985 13.171 13.9548C13.0982 13.9245 13.0322 13.8801 12.9768 13.8241L9.83082 10.678C8.76059 11.5539 7.4159 12.0393 6.0208 12.0411ZM6.0208 1.20731C5.07199 1.20731 4.14449 1.48867 3.35559 2.0158C2.56669 2.54292 1.95181 3.29215 1.58872 4.16874C1.22562 5.04532 1.13062 6.00989 1.31572 6.94046C1.50083 7.87104 1.95772 8.72583 2.62863 9.39674C3.29954 10.0676 4.15433 10.5245 5.0849 10.7096C6.01548 10.8947 6.98005 10.7997 7.85663 10.4367C8.73322 10.0736 9.48244 9.45868 10.0096 8.66978C10.5367 7.88088 10.8181 6.95337 10.8181 6.00457C10.8181 4.73226 10.3126 3.51206 9.41297 2.6124C8.51331 1.71274 7.29311 1.20731 6.0208 1.20731ZM4.00591 6.60422H8.00362C8.16266 6.60422 8.31518 6.54104 8.42764 6.42859C8.5401 6.31613 8.60328 6.1636 8.60328 6.00456C8.60328 5.84553 8.5401 5.693 8.42764 5.58054C8.31518 5.46809 8.16266 5.40491 8.00362 5.40491H4.00591C3.84687 5.40491 3.69434 5.46809 3.58189 5.58054C3.46943 5.693 3.40625 5.84553 3.40625 6.00456C3.40625 6.1636 3.46943 6.31613 3.58189 6.42859C3.69434 6.54104 3.84687 6.60422 4.00591 6.60422Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-searchplus.mjs
var SearchPlusIcon;
var init_primeng_icons_searchplus = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-searchplus.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    SearchPlusIcon = class _SearchPlusIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _SearchPlusIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _SearchPlusIcon, isStandalone: true, selector: '[data-p-icon="search-plus"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M2.67596 11.0265C3.66604 11.688 4.83005 12.0411 6.0208 12.0411C6.81143 12.0411 7.59432 11.8854 8.32477 11.5828C8.86999 11.357 9.37802 11.0526 9.83311 10.6803L12.9768 13.8241C13.0322 13.8801 13.0982 13.9245 13.171 13.9548C13.2437 13.985 13.3218 14.0003 13.4006 14C13.4794 14.0003 13.5575 13.985 13.6302 13.9548C13.703 13.9245 13.769 13.8801 13.8244 13.8241C13.9367 13.7116 13.9997 13.5592 13.9997 13.4003C13.9997 13.2414 13.9367 13.089 13.8244 12.9765L10.6806 9.8328C11.0529 9.37773 11.3572 8.86972 11.5831 8.32452C11.8856 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0267 2.67572C10.3652 1.68564 9.42488 0.913972 8.32477 0.45829C7.22466 0.00260857 6.01412 -0.116618 4.84625 0.115686C3.67838 0.34799 2.60562 0.921393 1.76363 1.76338C0.921637 2.60537 0.348235 3.67813 0.11593 4.84601C-0.116374 6.01388 0.00285271 7.22441 0.458534 8.32452C0.914216 9.42464 1.68589 10.3649 2.67596 11.0265ZM3.35559 2.0158C4.14449 1.48867 5.07199 1.20731 6.0208 1.20731C7.29311 1.20731 8.51331 1.71274 9.41297 2.6124C10.3126 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5367 7.88088 10.0096 8.66978C9.48244 9.45868 8.73322 10.0736 7.85663 10.4367C6.98005 10.7997 6.01548 10.8947 5.0849 10.7096C4.15433 10.5245 3.29954 10.0676 2.62863 9.39674C1.95772 8.72583 1.50083 7.87104 1.31572 6.94046C1.13062 6.00989 1.22562 5.04532 1.58872 4.16874C1.95181 3.29215 2.56669 2.54292 3.35559 2.0158ZM6.00481 8.60309C5.84641 8.60102 5.69509 8.53718 5.58308 8.42517C5.47107 8.31316 5.40722 8.16183 5.40515 8.00344V6.60422H4.00591C3.84687 6.60422 3.69434 6.54104 3.58189 6.42859C3.46943 6.31613 3.40625 6.1636 3.40625 6.00456C3.40625 5.84553 3.46943 5.693 3.58189 5.58054C3.69434 5.46809 3.84687 5.40491 4.00591 5.40491H5.40515V4.00572C5.40515 3.84668 5.46833 3.69416 5.58079 3.5817C5.69324 3.46924 5.84577 3.40607 6.00481 3.40607C6.16385 3.40607 6.31637 3.46924 6.42883 3.5817C6.54129 3.69416 6.60447 3.84668 6.60447 4.00572V5.40491H8.00362C8.16266 5.40491 8.31518 5.46809 8.42764 5.58054C8.5401 5.693 8.60328 5.84553 8.60328 6.00456C8.60328 6.1636 8.5401 6.31613 8.42764 6.42859C8.31518 6.54104 8.16266 6.60422 8.00362 6.60422H6.60447V8.00344C6.60239 8.16183 6.53855 8.31316 6.42654 8.42517C6.31453 8.53718 6.1632 8.60102 6.00481 8.60309Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: SearchPlusIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="search-plus"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M2.67596 11.0265C3.66604 11.688 4.83005 12.0411 6.0208 12.0411C6.81143 12.0411 7.59432 11.8854 8.32477 11.5828C8.86999 11.357 9.37802 11.0526 9.83311 10.6803L12.9768 13.8241C13.0322 13.8801 13.0982 13.9245 13.171 13.9548C13.2437 13.985 13.3218 14.0003 13.4006 14C13.4794 14.0003 13.5575 13.985 13.6302 13.9548C13.703 13.9245 13.769 13.8801 13.8244 13.8241C13.9367 13.7116 13.9997 13.5592 13.9997 13.4003C13.9997 13.2414 13.9367 13.089 13.8244 12.9765L10.6806 9.8328C11.0529 9.37773 11.3572 8.86972 11.5831 8.32452C11.8856 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0267 2.67572C10.3652 1.68564 9.42488 0.913972 8.32477 0.45829C7.22466 0.00260857 6.01412 -0.116618 4.84625 0.115686C3.67838 0.34799 2.60562 0.921393 1.76363 1.76338C0.921637 2.60537 0.348235 3.67813 0.11593 4.84601C-0.116374 6.01388 0.00285271 7.22441 0.458534 8.32452C0.914216 9.42464 1.68589 10.3649 2.67596 11.0265ZM3.35559 2.0158C4.14449 1.48867 5.07199 1.20731 6.0208 1.20731C7.29311 1.20731 8.51331 1.71274 9.41297 2.6124C10.3126 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5367 7.88088 10.0096 8.66978C9.48244 9.45868 8.73322 10.0736 7.85663 10.4367C6.98005 10.7997 6.01548 10.8947 5.0849 10.7096C4.15433 10.5245 3.29954 10.0676 2.62863 9.39674C1.95772 8.72583 1.50083 7.87104 1.31572 6.94046C1.13062 6.00989 1.22562 5.04532 1.58872 4.16874C1.95181 3.29215 2.56669 2.54292 3.35559 2.0158ZM6.00481 8.60309C5.84641 8.60102 5.69509 8.53718 5.58308 8.42517C5.47107 8.31316 5.40722 8.16183 5.40515 8.00344V6.60422H4.00591C3.84687 6.60422 3.69434 6.54104 3.58189 6.42859C3.46943 6.31613 3.40625 6.1636 3.40625 6.00456C3.40625 5.84553 3.46943 5.693 3.58189 5.58054C3.69434 5.46809 3.84687 5.40491 4.00591 5.40491H5.40515V4.00572C5.40515 3.84668 5.46833 3.69416 5.58079 3.5817C5.69324 3.46924 5.84577 3.40607 6.00481 3.40607C6.16385 3.40607 6.31637 3.46924 6.42883 3.5817C6.54129 3.69416 6.60447 3.84668 6.60447 4.00572V5.40491H8.00362C8.16266 5.40491 8.31518 5.46809 8.42764 5.58054C8.5401 5.693 8.60328 5.84553 8.60328 6.00456C8.60328 6.1636 8.5401 6.31613 8.42764 6.42859C8.31518 6.54104 8.16266 6.60422 8.00362 6.60422H6.60447V8.00344C6.60239 8.16183 6.53855 8.31316 6.42654 8.42517C6.31453 8.53718 6.1632 8.60102 6.00481 8.60309Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-sortalt.mjs
var SortAltIcon;
var init_primeng_icons_sortalt = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-sortalt.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    SortAltIcon = class _SortAltIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _SortAltIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _SortAltIcon, isStandalone: true, selector: '[data-p-icon="sort-alt"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M5.64515 3.61291C5.47353 3.61291 5.30192 3.54968 5.16644 3.4142L3.38708 1.63484L1.60773 3.4142C1.34579 3.67613 0.912244 3.67613 0.650309 3.4142C0.388374 3.15226 0.388374 2.71871 0.650309 2.45678L2.90837 0.198712C3.17031 -0.0632236 3.60386 -0.0632236 3.86579 0.198712L6.12386 2.45678C6.38579 2.71871 6.38579 3.15226 6.12386 3.4142C5.98837 3.54968 5.81676 3.61291 5.64515 3.61291Z"
                fill="currentColor"
            />
            <svg:path d="M3.38714 14C3.01681 14 2.70972 13.6929 2.70972 13.3226V0.677419C2.70972 0.307097 3.01681 0 3.38714 0C3.75746 0 4.06456 0.307097 4.06456 0.677419V13.3226C4.06456 13.6929 3.75746 14 3.38714 14Z" fill="currentColor" />
            <svg:path
                d="M10.6129 14C10.4413 14 10.2697 13.9368 10.1342 13.8013L7.87611 11.5432C7.61418 11.2813 7.61418 10.8477 7.87611 10.5858C8.13805 10.3239 8.5716 10.3239 8.83353 10.5858L10.6129 12.3652L12.3922 10.5858C12.6542 10.3239 13.0877 10.3239 13.3497 10.5858C13.6116 10.8477 13.6116 11.2813 13.3497 11.5432L11.0916 13.8013C10.9561 13.9368 10.7845 14 10.6129 14Z"
                fill="currentColor"
            />
            <svg:path d="M10.6129 14C10.2426 14 9.93552 13.6929 9.93552 13.3226V0.677419C9.93552 0.307097 10.2426 0 10.6129 0C10.9833 0 11.2904 0.307097 11.2904 0.677419V13.3226C11.2904 13.6929 10.9832 14 10.6129 14Z" fill="currentColor" />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: SortAltIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="sort-alt"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M5.64515 3.61291C5.47353 3.61291 5.30192 3.54968 5.16644 3.4142L3.38708 1.63484L1.60773 3.4142C1.34579 3.67613 0.912244 3.67613 0.650309 3.4142C0.388374 3.15226 0.388374 2.71871 0.650309 2.45678L2.90837 0.198712C3.17031 -0.0632236 3.60386 -0.0632236 3.86579 0.198712L6.12386 2.45678C6.38579 2.71871 6.38579 3.15226 6.12386 3.4142C5.98837 3.54968 5.81676 3.61291 5.64515 3.61291Z"
                fill="currentColor"
            />
            <svg:path d="M3.38714 14C3.01681 14 2.70972 13.6929 2.70972 13.3226V0.677419C2.70972 0.307097 3.01681 0 3.38714 0C3.75746 0 4.06456 0.307097 4.06456 0.677419V13.3226C4.06456 13.6929 3.75746 14 3.38714 14Z" fill="currentColor" />
            <svg:path
                d="M10.6129 14C10.4413 14 10.2697 13.9368 10.1342 13.8013L7.87611 11.5432C7.61418 11.2813 7.61418 10.8477 7.87611 10.5858C8.13805 10.3239 8.5716 10.3239 8.83353 10.5858L10.6129 12.3652L12.3922 10.5858C12.6542 10.3239 13.0877 10.3239 13.3497 10.5858C13.6116 10.8477 13.6116 11.2813 13.3497 11.5432L11.0916 13.8013C10.9561 13.9368 10.7845 14 10.6129 14Z"
                fill="currentColor"
            />
            <svg:path d="M10.6129 14C10.2426 14 9.93552 13.6929 9.93552 13.3226V0.677419C9.93552 0.307097 10.2426 0 10.6129 0C10.9833 0 11.2904 0.307097 11.2904 0.677419V13.3226C11.2904 13.6929 10.9832 14 10.6129 14Z" fill="currentColor" />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-sortamountdown.mjs
var SortAmountDownIcon;
var init_primeng_icons_sortamountdown = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-sortamountdown.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    SortAmountDownIcon = class _SortAmountDownIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _SortAmountDownIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _SortAmountDownIcon, isStandalone: true, selector: '[data-p-icon="sort-amount-down"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M4.93953 10.5858L3.83759 11.6877V0.677419C3.83759 0.307097 3.53049 0 3.16017 0C2.78985 0 2.48275 0.307097 2.48275 0.677419V11.6877L1.38082 10.5858C1.11888 10.3239 0.685331 10.3239 0.423396 10.5858C0.16146 10.8477 0.16146 11.2813 0.423396 11.5432L2.68146 13.8013C2.74469 13.8645 2.81694 13.9097 2.89823 13.9458C2.97952 13.9819 3.06985 14 3.16017 14C3.25049 14 3.33178 13.9819 3.42211 13.9458C3.5034 13.9097 3.57565 13.8645 3.63888 13.8013L5.89694 11.5432C6.15888 11.2813 6.15888 10.8477 5.89694 10.5858C5.63501 10.3239 5.20146 10.3239 4.93953 10.5858ZM13.0957 0H7.22468C6.85436 0 6.54726 0.307097 6.54726 0.677419C6.54726 1.04774 6.85436 1.35484 7.22468 1.35484H13.0957C13.466 1.35484 13.7731 1.04774 13.7731 0.677419C13.7731 0.307097 13.466 0 13.0957 0ZM7.22468 5.41935H9.48275C9.85307 5.41935 10.1602 5.72645 10.1602 6.09677C10.1602 6.4671 9.85307 6.77419 9.48275 6.77419H7.22468C6.85436 6.77419 6.54726 6.4671 6.54726 6.09677C6.54726 5.72645 6.85436 5.41935 7.22468 5.41935ZM7.6763 8.12903H7.22468C6.85436 8.12903 6.54726 8.43613 6.54726 8.80645C6.54726 9.17677 6.85436 9.48387 7.22468 9.48387H7.6763C8.04662 9.48387 8.35372 9.17677 8.35372 8.80645C8.35372 8.43613 8.04662 8.12903 7.6763 8.12903ZM7.22468 2.70968H11.2892C11.6595 2.70968 11.9666 3.01677 11.9666 3.3871C11.9666 3.75742 11.6595 4.06452 11.2892 4.06452H7.22468C6.85436 4.06452 6.54726 3.75742 6.54726 3.3871C6.54726 3.01677 6.85436 2.70968 7.22468 2.70968Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: SortAmountDownIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="sort-amount-down"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M4.93953 10.5858L3.83759 11.6877V0.677419C3.83759 0.307097 3.53049 0 3.16017 0C2.78985 0 2.48275 0.307097 2.48275 0.677419V11.6877L1.38082 10.5858C1.11888 10.3239 0.685331 10.3239 0.423396 10.5858C0.16146 10.8477 0.16146 11.2813 0.423396 11.5432L2.68146 13.8013C2.74469 13.8645 2.81694 13.9097 2.89823 13.9458C2.97952 13.9819 3.06985 14 3.16017 14C3.25049 14 3.33178 13.9819 3.42211 13.9458C3.5034 13.9097 3.57565 13.8645 3.63888 13.8013L5.89694 11.5432C6.15888 11.2813 6.15888 10.8477 5.89694 10.5858C5.63501 10.3239 5.20146 10.3239 4.93953 10.5858ZM13.0957 0H7.22468C6.85436 0 6.54726 0.307097 6.54726 0.677419C6.54726 1.04774 6.85436 1.35484 7.22468 1.35484H13.0957C13.466 1.35484 13.7731 1.04774 13.7731 0.677419C13.7731 0.307097 13.466 0 13.0957 0ZM7.22468 5.41935H9.48275C9.85307 5.41935 10.1602 5.72645 10.1602 6.09677C10.1602 6.4671 9.85307 6.77419 9.48275 6.77419H7.22468C6.85436 6.77419 6.54726 6.4671 6.54726 6.09677C6.54726 5.72645 6.85436 5.41935 7.22468 5.41935ZM7.6763 8.12903H7.22468C6.85436 8.12903 6.54726 8.43613 6.54726 8.80645C6.54726 9.17677 6.85436 9.48387 7.22468 9.48387H7.6763C8.04662 9.48387 8.35372 9.17677 8.35372 8.80645C8.35372 8.43613 8.04662 8.12903 7.6763 8.12903ZM7.22468 2.70968H11.2892C11.6595 2.70968 11.9666 3.01677 11.9666 3.3871C11.9666 3.75742 11.6595 4.06452 11.2892 4.06452H7.22468C6.85436 4.06452 6.54726 3.75742 6.54726 3.3871C6.54726 3.01677 6.85436 2.70968 7.22468 2.70968Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-sortamountupalt.mjs
var SortAmountUpAltIcon;
var init_primeng_icons_sortamountupalt = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-sortamountupalt.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    SortAmountUpAltIcon = class _SortAmountUpAltIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _SortAmountUpAltIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _SortAmountUpAltIcon, isStandalone: true, selector: '[data-p-icon="sort-amount-up-alt"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M3.63435 0.19871C3.57113 0.135484 3.49887 0.0903226 3.41758 0.0541935C3.255 -0.0180645 3.06532 -0.0180645 2.90274 0.0541935C2.82145 0.0903226 2.74919 0.135484 2.68597 0.19871L0.427901 2.45677C0.165965 2.71871 0.165965 3.15226 0.427901 3.41419C0.689836 3.67613 1.12338 3.67613 1.38532 3.41419L2.48726 2.31226V13.3226C2.48726 13.6929 2.79435 14 3.16467 14C3.535 14 3.84209 13.6929 3.84209 13.3226V2.31226L4.94403 3.41419C5.07951 3.54968 5.25113 3.6129 5.42274 3.6129C5.59435 3.6129 5.76597 3.54968 5.90145 3.41419C6.16338 3.15226 6.16338 2.71871 5.90145 2.45677L3.64338 0.19871H3.63435ZM13.7685 13.3226C13.7685 12.9523 13.4615 12.6452 13.0911 12.6452H7.22016C6.84984 12.6452 6.54274 12.9523 6.54274 13.3226C6.54274 13.6929 6.84984 14 7.22016 14H13.0911C13.4615 14 13.7685 13.6929 13.7685 13.3226ZM7.22016 8.58064C6.84984 8.58064 6.54274 8.27355 6.54274 7.90323C6.54274 7.5329 6.84984 7.22581 7.22016 7.22581H9.47823C9.84855 7.22581 10.1556 7.5329 10.1556 7.90323C10.1556 8.27355 9.84855 8.58064 9.47823 8.58064H7.22016ZM7.22016 5.87097H7.67177C8.0421 5.87097 8.34919 5.56387 8.34919 5.19355C8.34919 4.82323 8.0421 4.51613 7.67177 4.51613H7.22016C6.84984 4.51613 6.54274 4.82323 6.54274 5.19355C6.54274 5.56387 6.84984 5.87097 7.22016 5.87097ZM11.2847 11.2903H7.22016C6.84984 11.2903 6.54274 10.9832 6.54274 10.6129C6.54274 10.2426 6.84984 9.93548 7.22016 9.93548H11.2847C11.655 9.93548 11.9621 10.2426 11.9621 10.6129C11.9621 10.9832 11.655 11.2903 11.2847 11.2903Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: SortAmountUpAltIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="sort-amount-up-alt"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M3.63435 0.19871C3.57113 0.135484 3.49887 0.0903226 3.41758 0.0541935C3.255 -0.0180645 3.06532 -0.0180645 2.90274 0.0541935C2.82145 0.0903226 2.74919 0.135484 2.68597 0.19871L0.427901 2.45677C0.165965 2.71871 0.165965 3.15226 0.427901 3.41419C0.689836 3.67613 1.12338 3.67613 1.38532 3.41419L2.48726 2.31226V13.3226C2.48726 13.6929 2.79435 14 3.16467 14C3.535 14 3.84209 13.6929 3.84209 13.3226V2.31226L4.94403 3.41419C5.07951 3.54968 5.25113 3.6129 5.42274 3.6129C5.59435 3.6129 5.76597 3.54968 5.90145 3.41419C6.16338 3.15226 6.16338 2.71871 5.90145 2.45677L3.64338 0.19871H3.63435ZM13.7685 13.3226C13.7685 12.9523 13.4615 12.6452 13.0911 12.6452H7.22016C6.84984 12.6452 6.54274 12.9523 6.54274 13.3226C6.54274 13.6929 6.84984 14 7.22016 14H13.0911C13.4615 14 13.7685 13.6929 13.7685 13.3226ZM7.22016 8.58064C6.84984 8.58064 6.54274 8.27355 6.54274 7.90323C6.54274 7.5329 6.84984 7.22581 7.22016 7.22581H9.47823C9.84855 7.22581 10.1556 7.5329 10.1556 7.90323C10.1556 8.27355 9.84855 8.58064 9.47823 8.58064H7.22016ZM7.22016 5.87097H7.67177C8.0421 5.87097 8.34919 5.56387 8.34919 5.19355C8.34919 4.82323 8.0421 4.51613 7.67177 4.51613H7.22016C6.84984 4.51613 6.54274 4.82323 6.54274 5.19355C6.54274 5.56387 6.84984 5.87097 7.22016 5.87097ZM11.2847 11.2903H7.22016C6.84984 11.2903 6.54274 10.9832 6.54274 10.6129C6.54274 10.2426 6.84984 9.93548 7.22016 9.93548H11.2847C11.655 9.93548 11.9621 10.2426 11.9621 10.6129C11.9621 10.9832 11.655 11.2903 11.2847 11.2903Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-spinner.mjs
var SpinnerIcon;
var init_primeng_icons_spinner = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-spinner.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    SpinnerIcon = class _SpinnerIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _SpinnerIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _SpinnerIcon, isStandalone: true, selector: '[data-p-icon="spinner"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: SpinnerIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="spinner"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-star.mjs
var StarIcon;
var init_primeng_icons_star = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-star.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    StarIcon = class _StarIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _StarIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _StarIcon, isStandalone: true, selector: '[data-p-icon="star"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M10.9741 13.6721C10.8806 13.6719 10.7886 13.6483 10.7066 13.6033L7.00002 11.6545L3.29345 13.6033C3.19926 13.6539 3.09281 13.6771 2.98612 13.6703C2.87943 13.6636 2.77676 13.6271 2.6897 13.5651C2.60277 13.5014 2.53529 13.4147 2.4948 13.3148C2.45431 13.215 2.44241 13.1058 2.46042 12.9995L3.17881 8.87264L0.167699 5.95324C0.0922333 5.8777 0.039368 5.78258 0.0150625 5.67861C-0.00924303 5.57463 -0.00402231 5.46594 0.030136 5.36477C0.0621323 5.26323 0.122141 5.17278 0.203259 5.10383C0.284377 5.03488 0.383311 4.99023 0.488681 4.97501L4.63087 4.37126L6.48797 0.618832C6.54083 0.530159 6.61581 0.456732 6.70556 0.405741C6.79532 0.35475 6.89678 0.327942 7.00002 0.327942C7.10325 0.327942 7.20471 0.35475 7.29447 0.405741C7.38422 0.456732 7.4592 0.530159 7.51206 0.618832L9.36916 4.37126L13.5114 4.97501C13.6167 4.99023 13.7157 5.03488 13.7968 5.10383C13.8779 5.17278 13.9379 5.26323 13.9699 5.36477C14.0041 5.46594 14.0093 5.57463 13.985 5.67861C13.9607 5.78258 13.9078 5.8777 13.8323 5.95324L10.8212 8.87264L11.532 12.9995C11.55 13.1058 11.5381 13.215 11.4976 13.3148C11.4571 13.4147 11.3896 13.5014 11.3027 13.5651C11.2059 13.632 11.0917 13.6692 10.9741 13.6721ZM7.00002 10.4393C7.09251 10.4404 7.18371 10.4613 7.2675 10.5005L10.2098 12.029L9.65193 8.75036C9.6368 8.6584 9.64343 8.56418 9.6713 8.47526C9.69918 8.38633 9.74751 8.30518 9.81242 8.23832L12.1969 5.94559L8.90298 5.45648C8.81188 5.44198 8.72555 5.406 8.65113 5.35152C8.57671 5.29703 8.51633 5.2256 8.475 5.14314L7.00002 2.1626L5.52503 5.15078C5.4837 5.23324 5.42332 5.30467 5.3489 5.35916C5.27448 5.41365 5.18815 5.44963 5.09705 5.46412L1.80318 5.94559L4.18761 8.23832C4.25252 8.30518 4.30085 8.38633 4.32873 8.47526C4.3566 8.56418 4.36323 8.6584 4.3481 8.75036L3.7902 12.0519L6.73253 10.5234C6.81451 10.4762 6.9058 10.4475 7.00002 10.4393Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: StarIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="star"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M10.9741 13.6721C10.8806 13.6719 10.7886 13.6483 10.7066 13.6033L7.00002 11.6545L3.29345 13.6033C3.19926 13.6539 3.09281 13.6771 2.98612 13.6703C2.87943 13.6636 2.77676 13.6271 2.6897 13.5651C2.60277 13.5014 2.53529 13.4147 2.4948 13.3148C2.45431 13.215 2.44241 13.1058 2.46042 12.9995L3.17881 8.87264L0.167699 5.95324C0.0922333 5.8777 0.039368 5.78258 0.0150625 5.67861C-0.00924303 5.57463 -0.00402231 5.46594 0.030136 5.36477C0.0621323 5.26323 0.122141 5.17278 0.203259 5.10383C0.284377 5.03488 0.383311 4.99023 0.488681 4.97501L4.63087 4.37126L6.48797 0.618832C6.54083 0.530159 6.61581 0.456732 6.70556 0.405741C6.79532 0.35475 6.89678 0.327942 7.00002 0.327942C7.10325 0.327942 7.20471 0.35475 7.29447 0.405741C7.38422 0.456732 7.4592 0.530159 7.51206 0.618832L9.36916 4.37126L13.5114 4.97501C13.6167 4.99023 13.7157 5.03488 13.7968 5.10383C13.8779 5.17278 13.9379 5.26323 13.9699 5.36477C14.0041 5.46594 14.0093 5.57463 13.985 5.67861C13.9607 5.78258 13.9078 5.8777 13.8323 5.95324L10.8212 8.87264L11.532 12.9995C11.55 13.1058 11.5381 13.215 11.4976 13.3148C11.4571 13.4147 11.3896 13.5014 11.3027 13.5651C11.2059 13.632 11.0917 13.6692 10.9741 13.6721ZM7.00002 10.4393C7.09251 10.4404 7.18371 10.4613 7.2675 10.5005L10.2098 12.029L9.65193 8.75036C9.6368 8.6584 9.64343 8.56418 9.6713 8.47526C9.69918 8.38633 9.74751 8.30518 9.81242 8.23832L12.1969 5.94559L8.90298 5.45648C8.81188 5.44198 8.72555 5.406 8.65113 5.35152C8.57671 5.29703 8.51633 5.2256 8.475 5.14314L7.00002 2.1626L5.52503 5.15078C5.4837 5.23324 5.42332 5.30467 5.3489 5.35916C5.27448 5.41365 5.18815 5.44963 5.09705 5.46412L1.80318 5.94559L4.18761 8.23832C4.25252 8.30518 4.30085 8.38633 4.32873 8.47526C4.3566 8.56418 4.36323 8.6584 4.3481 8.75036L3.7902 12.0519L6.73253 10.5234C6.81451 10.4762 6.9058 10.4475 7.00002 10.4393Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-starfill.mjs
var StarFillIcon;
var init_primeng_icons_starfill = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-starfill.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    StarFillIcon = class _StarFillIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _StarFillIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _StarFillIcon, isStandalone: true, selector: '[data-p-icon="star-fill"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M13.9718 5.36453C13.9398 5.26298 13.8798 5.17252 13.7986 5.10356C13.7175 5.0346 13.6186 4.98994 13.5132 4.97472L9.37043 4.37088L7.51307 0.617955C7.46021 0.529271 7.38522 0.455834 7.29545 0.404836C7.20568 0.353838 7.1042 0.327026 7.00096 0.327026C6.89771 0.327026 6.79624 0.353838 6.70647 0.404836C6.6167 0.455834 6.54171 0.529271 6.48885 0.617955L4.63149 4.37088L0.488746 4.97472C0.383363 4.98994 0.284416 5.0346 0.203286 5.10356C0.122157 5.17252 0.0621407 5.26298 0.03014 5.36453C-0.00402286 5.46571 -0.00924428 5.57442 0.0150645 5.67841C0.0393733 5.7824 0.0922457 5.87753 0.167722 5.95308L3.17924 8.87287L2.4684 13.0003C2.45038 13.1066 2.46229 13.2158 2.50278 13.3157C2.54328 13.4156 2.61077 13.5022 2.6977 13.5659C2.78477 13.628 2.88746 13.6644 2.99416 13.6712C3.10087 13.678 3.20733 13.6547 3.30153 13.6042L7.00096 11.6551L10.708 13.6042C10.79 13.6491 10.882 13.6728 10.9755 13.673C11.0958 13.6716 11.2129 13.6343 11.3119 13.5659C11.3988 13.5022 11.4663 13.4156 11.5068 13.3157C11.5473 13.2158 11.5592 13.1066 11.5412 13.0003L10.8227 8.87287L13.8266 5.95308C13.9033 5.87835 13.9577 5.7836 13.9833 5.67957C14.009 5.57554 14.005 5.4664 13.9718 5.36453Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: StarFillIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="star-fill"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                d="M13.9718 5.36453C13.9398 5.26298 13.8798 5.17252 13.7986 5.10356C13.7175 5.0346 13.6186 4.98994 13.5132 4.97472L9.37043 4.37088L7.51307 0.617955C7.46021 0.529271 7.38522 0.455834 7.29545 0.404836C7.20568 0.353838 7.1042 0.327026 7.00096 0.327026C6.89771 0.327026 6.79624 0.353838 6.70647 0.404836C6.6167 0.455834 6.54171 0.529271 6.48885 0.617955L4.63149 4.37088L0.488746 4.97472C0.383363 4.98994 0.284416 5.0346 0.203286 5.10356C0.122157 5.17252 0.0621407 5.26298 0.03014 5.36453C-0.00402286 5.46571 -0.00924428 5.57442 0.0150645 5.67841C0.0393733 5.7824 0.0922457 5.87753 0.167722 5.95308L3.17924 8.87287L2.4684 13.0003C2.45038 13.1066 2.46229 13.2158 2.50278 13.3157C2.54328 13.4156 2.61077 13.5022 2.6977 13.5659C2.78477 13.628 2.88746 13.6644 2.99416 13.6712C3.10087 13.678 3.20733 13.6547 3.30153 13.6042L7.00096 11.6551L10.708 13.6042C10.79 13.6491 10.882 13.6728 10.9755 13.673C11.0958 13.6716 11.2129 13.6343 11.3119 13.5659C11.3988 13.5022 11.4663 13.4156 11.5068 13.3157C11.5473 13.2158 11.5592 13.1066 11.5412 13.0003L10.8227 8.87287L13.8266 5.95308C13.9033 5.87835 13.9577 5.7836 13.9833 5.67957C14.009 5.57554 14.005 5.4664 13.9718 5.36453Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-thlarge.mjs
var ThLargeIcon;
var init_primeng_icons_thlarge = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-thlarge.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    ThLargeIcon = class _ThLargeIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ThLargeIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _ThLargeIcon, isStandalone: true, selector: '[data-p-icon="th-large"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M1.90909 6.36364H4.45455C4.96087 6.36364 5.44645 6.1625 5.80448 5.80448C6.1625 5.44645 6.36364 4.96087 6.36364 4.45455V1.90909C6.36364 1.40277 6.1625 0.917184 5.80448 0.55916C5.44645 0.201136 4.96087 0 4.45455 0H1.90909C1.40277 0 0.917184 0.201136 0.55916 0.55916C0.201136 0.917184 0 1.40277 0 1.90909V4.45455C0 4.96087 0.201136 5.44645 0.55916 5.80448C0.917184 6.1625 1.40277 6.36364 1.90909 6.36364ZM1.46154 1.46154C1.58041 1.34268 1.741 1.27492 1.90909 1.27273H4.45455C4.62264 1.27492 4.78322 1.34268 4.90209 1.46154C5.02096 1.58041 5.08871 1.741 5.09091 1.90909V4.45455C5.08871 4.62264 5.02096 4.78322 4.90209 4.90209C4.78322 5.02096 4.62264 5.08871 4.45455 5.09091H1.90909C1.741 5.08871 1.58041 5.02096 1.46154 4.90209C1.34268 4.78322 1.27492 4.62264 1.27273 4.45455V1.90909C1.27492 1.741 1.34268 1.58041 1.46154 1.46154ZM1.90909 14H4.45455C4.96087 14 5.44645 13.7989 5.80448 13.4408C6.1625 13.0828 6.36364 12.5972 6.36364 12.0909V9.54544C6.36364 9.03912 6.1625 8.55354 5.80448 8.19551C5.44645 7.83749 4.96087 7.63635 4.45455 7.63635H1.90909C1.40277 7.63635 0.917184 7.83749 0.55916 8.19551C0.201136 8.55354 0 9.03912 0 9.54544V12.0909C0 12.5972 0.201136 13.0828 0.55916 13.4408C0.917184 13.7989 1.40277 14 1.90909 14ZM1.46154 9.0979C1.58041 8.97903 1.741 8.91128 1.90909 8.90908H4.45455C4.62264 8.91128 4.78322 8.97903 4.90209 9.0979C5.02096 9.21677 5.08871 9.37735 5.09091 9.54544V12.0909C5.08871 12.259 5.02096 12.4196 4.90209 12.5384C4.78322 12.6573 4.62264 12.7251 4.45455 12.7273H1.90909C1.741 12.7251 1.58041 12.6573 1.46154 12.5384C1.34268 12.4196 1.27492 12.259 1.27273 12.0909V9.54544C1.27492 9.37735 1.34268 9.21677 1.46154 9.0979ZM12.0909 6.36364H9.54544C9.03912 6.36364 8.55354 6.1625 8.19551 5.80448C7.83749 5.44645 7.63635 4.96087 7.63635 4.45455V1.90909C7.63635 1.40277 7.83749 0.917184 8.19551 0.55916C8.55354 0.201136 9.03912 0 9.54544 0H12.0909C12.5972 0 13.0828 0.201136 13.4408 0.55916C13.7989 0.917184 14 1.40277 14 1.90909V4.45455C14 4.96087 13.7989 5.44645 13.4408 5.80448C13.0828 6.1625 12.5972 6.36364 12.0909 6.36364ZM9.54544 1.27273C9.37735 1.27492 9.21677 1.34268 9.0979 1.46154C8.97903 1.58041 8.91128 1.741 8.90908 1.90909V4.45455C8.91128 4.62264 8.97903 4.78322 9.0979 4.90209C9.21677 5.02096 9.37735 5.08871 9.54544 5.09091H12.0909C12.259 5.08871 12.4196 5.02096 12.5384 4.90209C12.6573 4.78322 12.7251 4.62264 12.7273 4.45455V1.90909C12.7251 1.741 12.6573 1.58041 12.5384 1.46154C12.4196 1.34268 12.259 1.27492 12.0909 1.27273H9.54544ZM9.54544 14H12.0909C12.5972 14 13.0828 13.7989 13.4408 13.4408C13.7989 13.0828 14 12.5972 14 12.0909V9.54544C14 9.03912 13.7989 8.55354 13.4408 8.19551C13.0828 7.83749 12.5972 7.63635 12.0909 7.63635H9.54544C9.03912 7.63635 8.55354 7.83749 8.19551 8.19551C7.83749 8.55354 7.63635 9.03912 7.63635 9.54544V12.0909C7.63635 12.5972 7.83749 13.0828 8.19551 13.4408C8.55354 13.7989 9.03912 14 9.54544 14ZM9.0979 9.0979C9.21677 8.97903 9.37735 8.91128 9.54544 8.90908H12.0909C12.259 8.91128 12.4196 8.97903 12.5384 9.0979C12.6573 9.21677 12.7251 9.37735 12.7273 9.54544V12.0909C12.7251 12.259 12.6573 12.4196 12.5384 12.5384C12.4196 12.6573 12.259 12.7251 12.0909 12.7273H9.54544C9.37735 12.7251 9.21677 12.6573 9.0979 12.5384C8.97903 12.4196 8.91128 12.259 8.90908 12.0909V9.54544C8.91128 9.37735 8.97903 9.21677 9.0979 9.0979Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ThLargeIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="th-large"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M1.90909 6.36364H4.45455C4.96087 6.36364 5.44645 6.1625 5.80448 5.80448C6.1625 5.44645 6.36364 4.96087 6.36364 4.45455V1.90909C6.36364 1.40277 6.1625 0.917184 5.80448 0.55916C5.44645 0.201136 4.96087 0 4.45455 0H1.90909C1.40277 0 0.917184 0.201136 0.55916 0.55916C0.201136 0.917184 0 1.40277 0 1.90909V4.45455C0 4.96087 0.201136 5.44645 0.55916 5.80448C0.917184 6.1625 1.40277 6.36364 1.90909 6.36364ZM1.46154 1.46154C1.58041 1.34268 1.741 1.27492 1.90909 1.27273H4.45455C4.62264 1.27492 4.78322 1.34268 4.90209 1.46154C5.02096 1.58041 5.08871 1.741 5.09091 1.90909V4.45455C5.08871 4.62264 5.02096 4.78322 4.90209 4.90209C4.78322 5.02096 4.62264 5.08871 4.45455 5.09091H1.90909C1.741 5.08871 1.58041 5.02096 1.46154 4.90209C1.34268 4.78322 1.27492 4.62264 1.27273 4.45455V1.90909C1.27492 1.741 1.34268 1.58041 1.46154 1.46154ZM1.90909 14H4.45455C4.96087 14 5.44645 13.7989 5.80448 13.4408C6.1625 13.0828 6.36364 12.5972 6.36364 12.0909V9.54544C6.36364 9.03912 6.1625 8.55354 5.80448 8.19551C5.44645 7.83749 4.96087 7.63635 4.45455 7.63635H1.90909C1.40277 7.63635 0.917184 7.83749 0.55916 8.19551C0.201136 8.55354 0 9.03912 0 9.54544V12.0909C0 12.5972 0.201136 13.0828 0.55916 13.4408C0.917184 13.7989 1.40277 14 1.90909 14ZM1.46154 9.0979C1.58041 8.97903 1.741 8.91128 1.90909 8.90908H4.45455C4.62264 8.91128 4.78322 8.97903 4.90209 9.0979C5.02096 9.21677 5.08871 9.37735 5.09091 9.54544V12.0909C5.08871 12.259 5.02096 12.4196 4.90209 12.5384C4.78322 12.6573 4.62264 12.7251 4.45455 12.7273H1.90909C1.741 12.7251 1.58041 12.6573 1.46154 12.5384C1.34268 12.4196 1.27492 12.259 1.27273 12.0909V9.54544C1.27492 9.37735 1.34268 9.21677 1.46154 9.0979ZM12.0909 6.36364H9.54544C9.03912 6.36364 8.55354 6.1625 8.19551 5.80448C7.83749 5.44645 7.63635 4.96087 7.63635 4.45455V1.90909C7.63635 1.40277 7.83749 0.917184 8.19551 0.55916C8.55354 0.201136 9.03912 0 9.54544 0H12.0909C12.5972 0 13.0828 0.201136 13.4408 0.55916C13.7989 0.917184 14 1.40277 14 1.90909V4.45455C14 4.96087 13.7989 5.44645 13.4408 5.80448C13.0828 6.1625 12.5972 6.36364 12.0909 6.36364ZM9.54544 1.27273C9.37735 1.27492 9.21677 1.34268 9.0979 1.46154C8.97903 1.58041 8.91128 1.741 8.90908 1.90909V4.45455C8.91128 4.62264 8.97903 4.78322 9.0979 4.90209C9.21677 5.02096 9.37735 5.08871 9.54544 5.09091H12.0909C12.259 5.08871 12.4196 5.02096 12.5384 4.90209C12.6573 4.78322 12.7251 4.62264 12.7273 4.45455V1.90909C12.7251 1.741 12.6573 1.58041 12.5384 1.46154C12.4196 1.34268 12.259 1.27492 12.0909 1.27273H9.54544ZM9.54544 14H12.0909C12.5972 14 13.0828 13.7989 13.4408 13.4408C13.7989 13.0828 14 12.5972 14 12.0909V9.54544C14 9.03912 13.7989 8.55354 13.4408 8.19551C13.0828 7.83749 12.5972 7.63635 12.0909 7.63635H9.54544C9.03912 7.63635 8.55354 7.83749 8.19551 8.19551C7.83749 8.55354 7.63635 9.03912 7.63635 9.54544V12.0909C7.63635 12.5972 7.83749 13.0828 8.19551 13.4408C8.55354 13.7989 9.03912 14 9.54544 14ZM9.0979 9.0979C9.21677 8.97903 9.37735 8.91128 9.54544 8.90908H12.0909C12.259 8.91128 12.4196 8.97903 12.5384 9.0979C12.6573 9.21677 12.7251 9.37735 12.7273 9.54544V12.0909C12.7251 12.259 12.6573 12.4196 12.5384 12.5384C12.4196 12.6573 12.259 12.7251 12.0909 12.7273H9.54544C9.37735 12.7251 9.21677 12.6573 9.0979 12.5384C8.97903 12.4196 8.91128 12.259 8.90908 12.0909V9.54544C8.91128 9.37735 8.97903 9.21677 9.0979 9.0979Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-times.mjs
var TimesIcon;
var init_primeng_icons_times = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-times.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_primeng_icons_baseicon();
    TimesIcon = class _TimesIcon extends BaseIcon {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _TimesIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _TimesIcon, isStandalone: true, selector: '[data-p-icon="times"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:path
            d="M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z"
            fill="currentColor"
        />
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: TimesIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="times"]',
        standalone: true,
        template: `
        <svg:path
            d="M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z"
            fill="currentColor"
        />
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-timescircle.mjs
var TimesCircleIcon;
var init_primeng_icons_timescircle = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-timescircle.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    TimesCircleIcon = class _TimesCircleIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _TimesCircleIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _TimesCircleIcon, isStandalone: true, selector: '[data-p-icon="times-circle"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M7 14C5.61553 14 4.26215 13.5895 3.11101 12.8203C1.95987 12.0511 1.06266 10.9579 0.532846 9.67879C0.00303296 8.3997 -0.13559 6.99224 0.134506 5.63437C0.404603 4.2765 1.07129 3.02922 2.05026 2.05026C3.02922 1.07129 4.2765 0.404603 5.63437 0.134506C6.99224 -0.13559 8.3997 0.00303296 9.67879 0.532846C10.9579 1.06266 12.0511 1.95987 12.8203 3.11101C13.5895 4.26215 14 5.61553 14 7C14 8.85652 13.2625 10.637 11.9497 11.9497C10.637 13.2625 8.85652 14 7 14ZM7 1.16667C5.84628 1.16667 4.71846 1.50879 3.75918 2.14976C2.79989 2.79074 2.05222 3.70178 1.61071 4.76768C1.16919 5.83358 1.05367 7.00647 1.27876 8.13803C1.50384 9.26958 2.05941 10.309 2.87521 11.1248C3.69102 11.9406 4.73042 12.4962 5.86198 12.7212C6.99353 12.9463 8.16642 12.8308 9.23232 12.3893C10.2982 11.9478 11.2093 11.2001 11.8502 10.2408C12.4912 9.28154 12.8333 8.15373 12.8333 7C12.8333 5.45291 12.2188 3.96918 11.1248 2.87521C10.0308 1.78125 8.5471 1.16667 7 1.16667ZM4.66662 9.91668C4.58998 9.91704 4.51404 9.90209 4.44325 9.87271C4.37246 9.84333 4.30826 9.8001 4.2544 9.74557C4.14516 9.6362 4.0838 9.48793 4.0838 9.33335C4.0838 9.17876 4.14516 9.0305 4.2544 8.92113L6.17553 7L4.25443 5.07891C4.15139 4.96832 4.09529 4.82207 4.09796 4.67094C4.10063 4.51982 4.16185 4.37563 4.26872 4.26876C4.3756 4.16188 4.51979 4.10066 4.67091 4.09799C4.82204 4.09532 4.96829 4.15142 5.07887 4.25446L6.99997 6.17556L8.92106 4.25446C9.03164 4.15142 9.1779 4.09532 9.32903 4.09799C9.48015 4.10066 9.62434 4.16188 9.73121 4.26876C9.83809 4.37563 9.89931 4.51982 9.90198 4.67094C9.90464 4.82207 9.84855 4.96832 9.74551 5.07891L7.82441 7L9.74554 8.92113C9.85478 9.0305 9.91614 9.17876 9.91614 9.33335C9.91614 9.48793 9.85478 9.6362 9.74554 9.74557C9.69168 9.8001 9.62748 9.84333 9.55669 9.87271C9.4859 9.90209 9.40996 9.91704 9.33332 9.91668C9.25668 9.91704 9.18073 9.90209 9.10995 9.87271C9.03916 9.84333 8.97495 9.8001 8.9211 9.74557L6.99997 7.82444L5.07884 9.74557C5.02499 9.8001 4.96078 9.84333 4.88999 9.87271C4.81921 9.90209 4.74326 9.91704 4.66662 9.91668Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: TimesCircleIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="times-circle"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M7 14C5.61553 14 4.26215 13.5895 3.11101 12.8203C1.95987 12.0511 1.06266 10.9579 0.532846 9.67879C0.00303296 8.3997 -0.13559 6.99224 0.134506 5.63437C0.404603 4.2765 1.07129 3.02922 2.05026 2.05026C3.02922 1.07129 4.2765 0.404603 5.63437 0.134506C6.99224 -0.13559 8.3997 0.00303296 9.67879 0.532846C10.9579 1.06266 12.0511 1.95987 12.8203 3.11101C13.5895 4.26215 14 5.61553 14 7C14 8.85652 13.2625 10.637 11.9497 11.9497C10.637 13.2625 8.85652 14 7 14ZM7 1.16667C5.84628 1.16667 4.71846 1.50879 3.75918 2.14976C2.79989 2.79074 2.05222 3.70178 1.61071 4.76768C1.16919 5.83358 1.05367 7.00647 1.27876 8.13803C1.50384 9.26958 2.05941 10.309 2.87521 11.1248C3.69102 11.9406 4.73042 12.4962 5.86198 12.7212C6.99353 12.9463 8.16642 12.8308 9.23232 12.3893C10.2982 11.9478 11.2093 11.2001 11.8502 10.2408C12.4912 9.28154 12.8333 8.15373 12.8333 7C12.8333 5.45291 12.2188 3.96918 11.1248 2.87521C10.0308 1.78125 8.5471 1.16667 7 1.16667ZM4.66662 9.91668C4.58998 9.91704 4.51404 9.90209 4.44325 9.87271C4.37246 9.84333 4.30826 9.8001 4.2544 9.74557C4.14516 9.6362 4.0838 9.48793 4.0838 9.33335C4.0838 9.17876 4.14516 9.0305 4.2544 8.92113L6.17553 7L4.25443 5.07891C4.15139 4.96832 4.09529 4.82207 4.09796 4.67094C4.10063 4.51982 4.16185 4.37563 4.26872 4.26876C4.3756 4.16188 4.51979 4.10066 4.67091 4.09799C4.82204 4.09532 4.96829 4.15142 5.07887 4.25446L6.99997 6.17556L8.92106 4.25446C9.03164 4.15142 9.1779 4.09532 9.32903 4.09799C9.48015 4.10066 9.62434 4.16188 9.73121 4.26876C9.83809 4.37563 9.89931 4.51982 9.90198 4.67094C9.90464 4.82207 9.84855 4.96832 9.74551 5.07891L7.82441 7L9.74554 8.92113C9.85478 9.0305 9.91614 9.17876 9.91614 9.33335C9.91614 9.48793 9.85478 9.6362 9.74554 9.74557C9.69168 9.8001 9.62748 9.84333 9.55669 9.87271C9.4859 9.90209 9.40996 9.91704 9.33332 9.91668C9.25668 9.91704 9.18073 9.90209 9.10995 9.87271C9.03916 9.84333 8.97495 9.8001 8.9211 9.74557L6.99997 7.82444L5.07884 9.74557C5.02499 9.8001 4.96078 9.84333 4.88999 9.87271C4.81921 9.90209 4.74326 9.91704 4.66662 9.91668Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-trash.mjs
var TrashIcon;
var init_primeng_icons_trash = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-trash.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    TrashIcon = class _TrashIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _TrashIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _TrashIcon, isStandalone: true, selector: '[data-p-icon="trash"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M3.44802 13.9955H10.552C10.8056 14.0129 11.06 13.9797 11.3006 13.898C11.5412 13.8163 11.7632 13.6877 11.9537 13.5196C12.1442 13.3515 12.2995 13.1473 12.4104 12.9188C12.5213 12.6903 12.5858 12.442 12.6 12.1884V4.36041H13.4C13.5591 4.36041 13.7117 4.29722 13.8243 4.18476C13.9368 4.07229 14 3.91976 14 3.76071C14 3.60166 13.9368 3.44912 13.8243 3.33666C13.7117 3.22419 13.5591 3.16101 13.4 3.16101H12.0537C12.0203 3.1557 11.9863 3.15299 11.952 3.15299C11.9178 3.15299 11.8838 3.1557 11.8503 3.16101H11.2285C11.2421 3.10893 11.2487 3.05513 11.248 3.00106V1.80966C11.2171 1.30262 10.9871 0.828306 10.608 0.48989C10.229 0.151475 9.73159 -0.0236625 9.22402 0.00257442H4.77602C4.27251 -0.0171866 3.78126 0.160868 3.40746 0.498617C3.03365 0.836366 2.807 1.30697 2.77602 1.80966V3.00106C2.77602 3.0556 2.78346 3.10936 2.79776 3.16101H0.6C0.521207 3.16101 0.443185 3.17652 0.37039 3.20666C0.297595 3.2368 0.231451 3.28097 0.175736 3.33666C0.120021 3.39235 0.0758251 3.45846 0.0456722 3.53121C0.0155194 3.60397 0 3.68196 0 3.76071C0 3.83946 0.0155194 3.91744 0.0456722 3.9902C0.0758251 4.06296 0.120021 4.12907 0.175736 4.18476C0.231451 4.24045 0.297595 4.28462 0.37039 4.31476C0.443185 4.3449 0.521207 4.36041 0.6 4.36041H1.40002V12.1884C1.41426 12.442 1.47871 12.6903 1.58965 12.9188C1.7006 13.1473 1.85582 13.3515 2.04633 13.5196C2.23683 13.6877 2.45882 13.8163 2.69944 13.898C2.94005 13.9797 3.1945 14.0129 3.44802 13.9955ZM2.60002 4.36041H11.304V12.1884C11.304 12.5163 10.952 12.7961 10.504 12.7961H3.40002C2.97602 12.7961 2.60002 12.5163 2.60002 12.1884V4.36041ZM3.95429 3.16101C3.96859 3.10936 3.97602 3.0556 3.97602 3.00106V1.80966C3.97602 1.48183 4.33602 1.20197 4.77602 1.20197H9.24802C9.66403 1.20197 10.048 1.48183 10.048 1.80966V3.00106C10.0473 3.05515 10.054 3.10896 10.0678 3.16101H3.95429ZM5.57571 10.997C5.41731 10.995 5.26597 10.9311 5.15395 10.8191C5.04193 10.7071 4.97808 10.5558 4.97601 10.3973V6.77517C4.97601 6.61612 5.0392 6.46359 5.15166 6.35112C5.26413 6.23866 5.41666 6.17548 5.57571 6.17548C5.73476 6.17548 5.8873 6.23866 5.99976 6.35112C6.11223 6.46359 6.17541 6.61612 6.17541 6.77517V10.3894C6.17647 10.4688 6.16174 10.5476 6.13208 10.6213C6.10241 10.695 6.05841 10.762 6.00261 10.8186C5.94682 10.8751 5.88035 10.92 5.80707 10.9506C5.73378 10.9813 5.65514 10.9971 5.57571 10.997ZM7.99968 10.8214C8.11215 10.9339 8.26468 10.997 8.42373 10.997C8.58351 10.9949 8.73604 10.93 8.84828 10.8163C8.96052 10.7025 9.02345 10.5491 9.02343 10.3894V6.77517C9.02343 6.61612 8.96025 6.46359 8.84778 6.35112C8.73532 6.23866 8.58278 6.17548 8.42373 6.17548C8.26468 6.17548 8.11215 6.23866 7.99968 6.35112C7.88722 6.46359 7.82404 6.61612 7.82404 6.77517V10.3973C7.82404 10.5564 7.88722 10.7089 7.99968 10.8214Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: TrashIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="trash"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M3.44802 13.9955H10.552C10.8056 14.0129 11.06 13.9797 11.3006 13.898C11.5412 13.8163 11.7632 13.6877 11.9537 13.5196C12.1442 13.3515 12.2995 13.1473 12.4104 12.9188C12.5213 12.6903 12.5858 12.442 12.6 12.1884V4.36041H13.4C13.5591 4.36041 13.7117 4.29722 13.8243 4.18476C13.9368 4.07229 14 3.91976 14 3.76071C14 3.60166 13.9368 3.44912 13.8243 3.33666C13.7117 3.22419 13.5591 3.16101 13.4 3.16101H12.0537C12.0203 3.1557 11.9863 3.15299 11.952 3.15299C11.9178 3.15299 11.8838 3.1557 11.8503 3.16101H11.2285C11.2421 3.10893 11.2487 3.05513 11.248 3.00106V1.80966C11.2171 1.30262 10.9871 0.828306 10.608 0.48989C10.229 0.151475 9.73159 -0.0236625 9.22402 0.00257442H4.77602C4.27251 -0.0171866 3.78126 0.160868 3.40746 0.498617C3.03365 0.836366 2.807 1.30697 2.77602 1.80966V3.00106C2.77602 3.0556 2.78346 3.10936 2.79776 3.16101H0.6C0.521207 3.16101 0.443185 3.17652 0.37039 3.20666C0.297595 3.2368 0.231451 3.28097 0.175736 3.33666C0.120021 3.39235 0.0758251 3.45846 0.0456722 3.53121C0.0155194 3.60397 0 3.68196 0 3.76071C0 3.83946 0.0155194 3.91744 0.0456722 3.9902C0.0758251 4.06296 0.120021 4.12907 0.175736 4.18476C0.231451 4.24045 0.297595 4.28462 0.37039 4.31476C0.443185 4.3449 0.521207 4.36041 0.6 4.36041H1.40002V12.1884C1.41426 12.442 1.47871 12.6903 1.58965 12.9188C1.7006 13.1473 1.85582 13.3515 2.04633 13.5196C2.23683 13.6877 2.45882 13.8163 2.69944 13.898C2.94005 13.9797 3.1945 14.0129 3.44802 13.9955ZM2.60002 4.36041H11.304V12.1884C11.304 12.5163 10.952 12.7961 10.504 12.7961H3.40002C2.97602 12.7961 2.60002 12.5163 2.60002 12.1884V4.36041ZM3.95429 3.16101C3.96859 3.10936 3.97602 3.0556 3.97602 3.00106V1.80966C3.97602 1.48183 4.33602 1.20197 4.77602 1.20197H9.24802C9.66403 1.20197 10.048 1.48183 10.048 1.80966V3.00106C10.0473 3.05515 10.054 3.10896 10.0678 3.16101H3.95429ZM5.57571 10.997C5.41731 10.995 5.26597 10.9311 5.15395 10.8191C5.04193 10.7071 4.97808 10.5558 4.97601 10.3973V6.77517C4.97601 6.61612 5.0392 6.46359 5.15166 6.35112C5.26413 6.23866 5.41666 6.17548 5.57571 6.17548C5.73476 6.17548 5.8873 6.23866 5.99976 6.35112C6.11223 6.46359 6.17541 6.61612 6.17541 6.77517V10.3894C6.17647 10.4688 6.16174 10.5476 6.13208 10.6213C6.10241 10.695 6.05841 10.762 6.00261 10.8186C5.94682 10.8751 5.88035 10.92 5.80707 10.9506C5.73378 10.9813 5.65514 10.9971 5.57571 10.997ZM7.99968 10.8214C8.11215 10.9339 8.26468 10.997 8.42373 10.997C8.58351 10.9949 8.73604 10.93 8.84828 10.8163C8.96052 10.7025 9.02345 10.5491 9.02343 10.3894V6.77517C9.02343 6.61612 8.96025 6.46359 8.84778 6.35112C8.73532 6.23866 8.58278 6.17548 8.42373 6.17548C8.26468 6.17548 8.11215 6.23866 7.99968 6.35112C7.88722 6.46359 7.82404 6.61612 7.82404 6.77517V10.3973C7.82404 10.5564 7.88722 10.7089 7.99968 10.8214Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-undo.mjs
var UndoIcon;
var init_primeng_icons_undo = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-undo.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    UndoIcon = class _UndoIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _UndoIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _UndoIcon, isStandalone: true, selector: '[data-p-icon="undo"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.77042 5.96336C6.84315 5.99355 6.92118 6.00891 6.99993 6.00854C7.07868 6.00891 7.15671 5.99355 7.22944 5.96336C7.30217 5.93317 7.36814 5.88876 7.42348 5.83273C7.53572 5.72035 7.59876 5.56801 7.59876 5.40918C7.59876 5.25035 7.53572 5.09802 7.42348 4.98564L6.04897 3.61113H6.99998C7.9088 3.61113 8.79722 3.88063 9.55288 4.38554C10.3085 4.89046 10.8975 5.60811 11.2453 6.44776C11.5931 7.2874 11.6841 8.21132 11.5068 9.10268C11.3295 9.99404 10.8918 10.8128 10.2492 11.4554C9.60657 12.0981 8.7878 12.5357 7.89644 12.713C7.00508 12.8903 6.08116 12.7993 5.24152 12.4515C4.40188 12.1037 3.68422 11.5148 3.17931 10.7591C2.67439 10.0035 2.4049 9.11504 2.4049 8.20622C2.4049 8.04726 2.34175 7.89481 2.22935 7.78241C2.11695 7.67001 1.9645 7.60686 1.80554 7.60686C1.64658 7.60686 1.49413 7.67001 1.38172 7.78241C1.26932 7.89481 1.20618 8.04726 1.20618 8.20622C1.20829 9.74218 1.81939 11.2146 2.90548 12.3007C3.99157 13.3868 5.46402 13.9979 6.99998 14C8.5366 14 10.0103 13.3896 11.0968 12.3031C12.1834 11.2165 12.7938 9.74283 12.7938 8.20622C12.7938 6.66961 12.1834 5.19593 11.0968 4.10938C10.0103 3.02283 8.5366 2.41241 6.99998 2.41241H6.04892L7.42348 1.03786C7.48236 0.982986 7.5296 0.916817 7.56235 0.843296C7.59511 0.769775 7.61273 0.690409 7.61415 0.609933C7.61557 0.529456 7.60076 0.449519 7.57062 0.374888C7.54047 0.300257 7.49561 0.232462 7.43869 0.175548C7.38178 0.118634 7.31398 0.0737664 7.23935 0.0436218C7.16472 0.0134773 7.08478 -0.00132663 7.00431 9.32772e-05C6.92383 0.00151319 6.84447 0.019128 6.77095 0.0518865C6.69742 0.0846451 6.63126 0.131876 6.57638 0.190763L4.17895 2.5882C4.06671 2.70058 4.00366 2.85292 4.00366 3.01175C4.00366 3.17058 4.06671 3.32291 4.17895 3.43529L6.57638 5.83273C6.63172 5.88876 6.69769 5.93317 6.77042 5.96336Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: UndoIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="undo"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.77042 5.96336C6.84315 5.99355 6.92118 6.00891 6.99993 6.00854C7.07868 6.00891 7.15671 5.99355 7.22944 5.96336C7.30217 5.93317 7.36814 5.88876 7.42348 5.83273C7.53572 5.72035 7.59876 5.56801 7.59876 5.40918C7.59876 5.25035 7.53572 5.09802 7.42348 4.98564L6.04897 3.61113H6.99998C7.9088 3.61113 8.79722 3.88063 9.55288 4.38554C10.3085 4.89046 10.8975 5.60811 11.2453 6.44776C11.5931 7.2874 11.6841 8.21132 11.5068 9.10268C11.3295 9.99404 10.8918 10.8128 10.2492 11.4554C9.60657 12.0981 8.7878 12.5357 7.89644 12.713C7.00508 12.8903 6.08116 12.7993 5.24152 12.4515C4.40188 12.1037 3.68422 11.5148 3.17931 10.7591C2.67439 10.0035 2.4049 9.11504 2.4049 8.20622C2.4049 8.04726 2.34175 7.89481 2.22935 7.78241C2.11695 7.67001 1.9645 7.60686 1.80554 7.60686C1.64658 7.60686 1.49413 7.67001 1.38172 7.78241C1.26932 7.89481 1.20618 8.04726 1.20618 8.20622C1.20829 9.74218 1.81939 11.2146 2.90548 12.3007C3.99157 13.3868 5.46402 13.9979 6.99998 14C8.5366 14 10.0103 13.3896 11.0968 12.3031C12.1834 11.2165 12.7938 9.74283 12.7938 8.20622C12.7938 6.66961 12.1834 5.19593 11.0968 4.10938C10.0103 3.02283 8.5366 2.41241 6.99998 2.41241H6.04892L7.42348 1.03786C7.48236 0.982986 7.5296 0.916817 7.56235 0.843296C7.59511 0.769775 7.61273 0.690409 7.61415 0.609933C7.61557 0.529456 7.60076 0.449519 7.57062 0.374888C7.54047 0.300257 7.49561 0.232462 7.43869 0.175548C7.38178 0.118634 7.31398 0.0737664 7.23935 0.0436218C7.16472 0.0134773 7.08478 -0.00132663 7.00431 9.32772e-05C6.92383 0.00151319 6.84447 0.019128 6.77095 0.0518865C6.69742 0.0846451 6.63126 0.131876 6.57638 0.190763L4.17895 2.5882C4.06671 2.70058 4.00366 2.85292 4.00366 3.01175C4.00366 3.17058 4.06671 3.32291 4.17895 3.43529L6.57638 5.83273C6.63172 5.88876 6.69769 5.93317 6.77042 5.96336Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-upload.mjs
var UploadIcon;
var init_primeng_icons_upload = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-upload.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    UploadIcon = class _UploadIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _UploadIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _UploadIcon, isStandalone: true, selector: '[data-p-icon="upload"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.58942 9.82197C6.70165 9.93405 6.85328 9.99793 7.012 10C7.17071 9.99793 7.32234 9.93405 7.43458 9.82197C7.54681 9.7099 7.61079 9.55849 7.61286 9.4V2.04798L9.79204 4.22402C9.84752 4.28011 9.91365 4.32457 9.98657 4.35479C10.0595 4.38502 10.1377 4.40039 10.2167 4.40002C10.2956 4.40039 10.3738 4.38502 10.4467 4.35479C10.5197 4.32457 10.5858 4.28011 10.6413 4.22402C10.7538 4.11152 10.817 3.95902 10.817 3.80002C10.817 3.64102 10.7538 3.48852 10.6413 3.37602L7.45127 0.190618C7.44656 0.185584 7.44176 0.180622 7.43687 0.175736C7.32419 0.063214 7.17136 0 7.012 0C6.85264 0 6.69981 0.063214 6.58712 0.175736C6.58181 0.181045 6.5766 0.186443 6.5715 0.191927L3.38282 3.37602C3.27669 3.48976 3.2189 3.6402 3.22165 3.79564C3.2244 3.95108 3.28746 4.09939 3.39755 4.20932C3.50764 4.31925 3.65616 4.38222 3.81182 4.38496C3.96749 4.3877 4.11814 4.33001 4.23204 4.22402L6.41113 2.04807V9.4C6.41321 9.55849 6.47718 9.7099 6.58942 9.82197ZM11.9952 14H2.02883C1.751 13.9887 1.47813 13.9228 1.22584 13.8061C0.973545 13.6894 0.746779 13.5241 0.558517 13.3197C0.370254 13.1154 0.22419 12.876 0.128681 12.6152C0.0331723 12.3545 -0.00990605 12.0775 0.0019109 11.8V9.40005C0.0019109 9.24092 0.065216 9.08831 0.1779 8.97579C0.290584 8.86326 0.443416 8.80005 0.602775 8.80005C0.762134 8.80005 0.914966 8.86326 1.02765 8.97579C1.14033 9.08831 1.20364 9.24092 1.20364 9.40005V11.8C1.18295 12.0376 1.25463 12.274 1.40379 12.4602C1.55296 12.6463 1.76817 12.7681 2.00479 12.8H11.9952C12.2318 12.7681 12.447 12.6463 12.5962 12.4602C12.7453 12.274 12.817 12.0376 12.7963 11.8V9.40005C12.7963 9.24092 12.8596 9.08831 12.9723 8.97579C13.085 8.86326 13.2378 8.80005 13.3972 8.80005C13.5565 8.80005 13.7094 8.86326 13.8221 8.97579C13.9347 9.08831 13.998 9.24092 13.998 9.40005V11.8C14.022 12.3563 13.8251 12.8996 13.45 13.3116C13.0749 13.7236 12.552 13.971 11.9952 14Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: UploadIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="upload"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.58942 9.82197C6.70165 9.93405 6.85328 9.99793 7.012 10C7.17071 9.99793 7.32234 9.93405 7.43458 9.82197C7.54681 9.7099 7.61079 9.55849 7.61286 9.4V2.04798L9.79204 4.22402C9.84752 4.28011 9.91365 4.32457 9.98657 4.35479C10.0595 4.38502 10.1377 4.40039 10.2167 4.40002C10.2956 4.40039 10.3738 4.38502 10.4467 4.35479C10.5197 4.32457 10.5858 4.28011 10.6413 4.22402C10.7538 4.11152 10.817 3.95902 10.817 3.80002C10.817 3.64102 10.7538 3.48852 10.6413 3.37602L7.45127 0.190618C7.44656 0.185584 7.44176 0.180622 7.43687 0.175736C7.32419 0.063214 7.17136 0 7.012 0C6.85264 0 6.69981 0.063214 6.58712 0.175736C6.58181 0.181045 6.5766 0.186443 6.5715 0.191927L3.38282 3.37602C3.27669 3.48976 3.2189 3.6402 3.22165 3.79564C3.2244 3.95108 3.28746 4.09939 3.39755 4.20932C3.50764 4.31925 3.65616 4.38222 3.81182 4.38496C3.96749 4.3877 4.11814 4.33001 4.23204 4.22402L6.41113 2.04807V9.4C6.41321 9.55849 6.47718 9.7099 6.58942 9.82197ZM11.9952 14H2.02883C1.751 13.9887 1.47813 13.9228 1.22584 13.8061C0.973545 13.6894 0.746779 13.5241 0.558517 13.3197C0.370254 13.1154 0.22419 12.876 0.128681 12.6152C0.0331723 12.3545 -0.00990605 12.0775 0.0019109 11.8V9.40005C0.0019109 9.24092 0.065216 9.08831 0.1779 8.97579C0.290584 8.86326 0.443416 8.80005 0.602775 8.80005C0.762134 8.80005 0.914966 8.86326 1.02765 8.97579C1.14033 9.08831 1.20364 9.24092 1.20364 9.40005V11.8C1.18295 12.0376 1.25463 12.274 1.40379 12.4602C1.55296 12.6463 1.76817 12.7681 2.00479 12.8H11.9952C12.2318 12.7681 12.447 12.6463 12.5962 12.4602C12.7453 12.274 12.817 12.0376 12.7963 11.8V9.40005C12.7963 9.24092 12.8596 9.08831 12.9723 8.97579C13.085 8.86326 13.2378 8.80005 13.3972 8.80005C13.5565 8.80005 13.7094 8.86326 13.8221 8.97579C13.9347 9.08831 13.998 9.24092 13.998 9.40005V11.8C14.022 12.3563 13.8251 12.8996 13.45 13.3116C13.0749 13.7236 12.552 13.971 11.9952 14Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-windowmaximize.mjs
var WindowMaximizeIcon;
var init_primeng_icons_windowmaximize = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-windowmaximize.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    WindowMaximizeIcon = class _WindowMaximizeIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _WindowMaximizeIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _WindowMaximizeIcon, isStandalone: true, selector: '[data-p-icon="window-maximize"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: WindowMaximizeIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="window-maximize"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons-windowminimize.mjs
var WindowMinimizeIcon;
var init_primeng_icons_windowminimize = __esm({
  "node_modules/primeng/fesm2022/primeng-icons-windowminimize.mjs"() {
    "use strict";
    init_core();
    init_core();
    init_dist();
    init_primeng_icons_baseicon();
    WindowMinimizeIcon = class _WindowMinimizeIcon extends BaseIcon {
      pathId;
      onInit() {
        this.pathId = "url(#" + s3() + ")";
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _WindowMinimizeIcon, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "14.0.0", version: "20.3.24", type: _WindowMinimizeIcon, isStandalone: true, selector: '[data-p-icon="window-minimize"]', usesInheritance: true, ngImport: core_exports, template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `, isInline: true });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: WindowMinimizeIcon, decorators: [{
      type: Component,
      args: [{
        selector: '[data-p-icon="window-minimize"]',
        standalone: true,
        template: `
        <svg:g [attr.clip-path]="pathId">
            <svg:path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z"
                fill="currentColor"
            />
        </svg:g>
        <svg:defs>
            <svg:clipPath [id]="pathId">
                <svg:rect width="14" height="14" fill="white" />
            </svg:clipPath>
        </svg:defs>
    `
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-icons.mjs
var init_primeng_icons = __esm({
  "node_modules/primeng/fesm2022/primeng-icons.mjs"() {
    "use strict";
    init_primeng_icons_angledoubledown();
    init_primeng_icons_angledoubleleft();
    init_primeng_icons_angledoubleright();
    init_primeng_icons_angledoubleup();
    init_primeng_icons_angledown();
    init_primeng_icons_angleleft();
    init_primeng_icons_angleright();
    init_primeng_icons_angleup();
    init_primeng_icons_arrowdown();
    init_primeng_icons_arrowdownleft();
    init_primeng_icons_arrowdownright();
    init_primeng_icons_arrowleft();
    init_primeng_icons_arrowright();
    init_primeng_icons_arrowup();
    init_primeng_icons_ban();
    init_primeng_icons_bars();
    init_primeng_icons_blank();
    init_primeng_icons_calendar();
    init_primeng_icons_caretleft();
    init_primeng_icons_caretright();
    init_primeng_icons_check();
    init_primeng_icons_chevrondown();
    init_primeng_icons_chevronleft();
    init_primeng_icons_chevronright();
    init_primeng_icons_chevronup();
    init_primeng_icons_exclamationtriangle();
    init_primeng_icons_eye();
    init_primeng_icons_eyeslash();
    init_primeng_icons_filter();
    init_primeng_icons_filterslash();
    init_primeng_icons_home();
    init_primeng_icons_infocircle();
    init_primeng_icons_minus();
    init_primeng_icons_pencil();
    init_primeng_icons_plus();
    init_primeng_icons_refresh();
    init_primeng_icons_search();
    init_primeng_icons_searchminus();
    init_primeng_icons_searchplus();
    init_primeng_icons_sortalt();
    init_primeng_icons_sortamountdown();
    init_primeng_icons_sortamountupalt();
    init_primeng_icons_spinner();
    init_primeng_icons_star();
    init_primeng_icons_starfill();
    init_primeng_icons_thlarge();
    init_primeng_icons_times();
    init_primeng_icons_timescircle();
    init_primeng_icons_trash();
    init_primeng_icons_undo();
    init_primeng_icons_upload();
    init_primeng_icons_windowmaximize();
    init_primeng_icons_windowminimize();
  }
});

// node_modules/@primeuix/styles/dist/ripple/index.mjs
var style5;
var init_ripple = __esm({
  "node_modules/@primeuix/styles/dist/ripple/index.mjs"() {
    "use strict";
    style5 = "\n    .p-ink {\n        display: block;\n        position: absolute;\n        background: dt('ripple.background');\n        border-radius: 100%;\n        transform: scale(0);\n        pointer-events: none;\n    }\n\n    .p-ink-active {\n        animation: ripple 0.4s linear;\n    }\n\n    @keyframes ripple {\n        100% {\n            opacity: 0;\n            transform: scale(2.5);\n        }\n    }\n";
  }
});

// node_modules/primeng/fesm2022/primeng-ripple.mjs
var style6, classes3, RippleStyle, RippleClasses, Ripple, RippleModule;
var init_primeng_ripple = __esm({
  "node_modules/primeng/fesm2022/primeng-ripple.mjs"() {
    "use strict";
    init_common();
    init_core();
    init_core();
    init_dist();
    init_primeng_basecomponent();
    init_ripple();
    init_primeng_base();
    style6 = /*css*/
    `
    ${style5}

    /* For PrimeNG */
    .p-ripple {
        overflow: hidden;
        position: relative;
    }

    .p-ripple-disabled .p-ink {
        display: none !important;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`;
    classes3 = {
      root: "p-ink"
    };
    RippleStyle = class _RippleStyle extends BaseStyle {
      name = "ripple";
      style = style6;
      classes = classes3;
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _RippleStyle, deps: null, target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _RippleStyle });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: RippleStyle, decorators: [{
      type: Injectable
    }] });
    (function(RippleClasses2) {
      RippleClasses2["root"] = "p-ink";
    })(RippleClasses || (RippleClasses = {}));
    Ripple = class _Ripple extends BaseComponent {
      componentName = "Ripple";
      zone = inject(NgZone);
      _componentStyle = inject(RippleStyle);
      animationListener;
      mouseDownListener;
      timeout;
      constructor() {
        super();
        effect(() => {
          if (isPlatformBrowser(this.platformId)) {
            if (this.config.ripple()) {
              this.zone.runOutsideAngular(() => {
                this.create();
                this.mouseDownListener = this.renderer.listen(this.el.nativeElement, "mousedown", this.onMouseDown.bind(this));
              });
            } else {
              this.remove();
            }
          }
        });
      }
      onAfterViewInit() {
      }
      onMouseDown(event) {
        let ink = this.getInk();
        if (!ink || this.document.defaultView?.getComputedStyle(ink, null).display === "none") {
          return;
        }
        P(ink, "p-ink-active");
        if (!Tt(ink) && !Rt(ink)) {
          let d2 = Math.max(v(this.el.nativeElement), C(this.el.nativeElement));
          ink.style.height = d2 + "px";
          ink.style.width = d2 + "px";
        }
        let offset = K(this.el.nativeElement);
        let x4 = event.pageX - offset.left + this.document.body.scrollTop - Rt(ink) / 2;
        let y4 = event.pageY - offset.top + this.document.body.scrollLeft - Tt(ink) / 2;
        this.renderer.setStyle(ink, "top", y4 + "px");
        this.renderer.setStyle(ink, "left", x4 + "px");
        W(ink, "p-ink-active");
        this.timeout = setTimeout(() => {
          let ink2 = this.getInk();
          if (ink2) {
            P(ink2, "p-ink-active");
          }
        }, 401);
      }
      getInk() {
        const children = this.el.nativeElement.children;
        for (let i3 = 0; i3 < children.length; i3++) {
          if (typeof children[i3].className === "string" && children[i3].className.indexOf("p-ink") !== -1) {
            return children[i3];
          }
        }
        return null;
      }
      resetInk() {
        let ink = this.getInk();
        if (ink) {
          P(ink, "p-ink-active");
        }
      }
      onAnimationEnd(event) {
        if (this.timeout) {
          clearTimeout(this.timeout);
        }
        P(event.currentTarget, "p-ink-active");
      }
      create() {
        let ink = this.renderer.createElement("span");
        this.renderer.addClass(ink, "p-ink");
        this.renderer.appendChild(this.el.nativeElement, ink);
        this.renderer.setAttribute(ink, "aria-hidden", "true");
        this.renderer.setAttribute(ink, "role", "presentation");
        if (!this.animationListener) {
          this.animationListener = this.renderer.listen(ink, "animationend", this.onAnimationEnd.bind(this));
        }
      }
      remove() {
        let ink = this.getInk();
        if (ink) {
          this.mouseDownListener && this.mouseDownListener();
          this.animationListener && this.animationListener();
          this.mouseDownListener = null;
          this.animationListener = null;
          Zt(ink);
        }
      }
      onDestroy() {
        if (this.config && this.config.ripple()) {
          this.remove();
        }
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _Ripple, deps: [], target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "14.0.0", version: "20.3.24", type: _Ripple, isStandalone: true, selector: "[pRipple]", host: { classAttribute: "p-ripple" }, providers: [RippleStyle], usesInheritance: true, ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: Ripple, decorators: [{
      type: Directive,
      args: [{
        selector: "[pRipple]",
        host: {
          class: "p-ripple"
        },
        standalone: true,
        providers: [RippleStyle]
      }]
    }], ctorParameters: () => [] });
    RippleModule = class _RippleModule {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _RippleModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.3.24", ngImport: core_exports, type: _RippleModule, imports: [Ripple], exports: [Ripple] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _RippleModule });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: RippleModule, decorators: [{
      type: NgModule,
      args: [{
        imports: [Ripple],
        exports: [Ripple]
      }]
    }] });
  }
});

// node_modules/@primeuix/styles/dist/button/index.mjs
var style7;
var init_button = __esm({
  "node_modules/@primeuix/styles/dist/button/index.mjs"() {
    "use strict";
    style7 = `
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: "\0A0";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;
  }
});

// node_modules/primeng/fesm2022/primeng-button.mjs
var classes4, ButtonStyle, ButtonClasses, BUTTON_INSTANCE, BUTTON_DIRECTIVE_INSTANCE, BUTTON_LABEL_INSTANCE, BUTTON_ICON_INSTANCE, INTERNAL_BUTTON_CLASSES, ButtonLabel, ButtonIcon, ButtonDirective, Button, ButtonModule;
var init_primeng_button = __esm({
  "node_modules/primeng/fesm2022/primeng-button.mjs"() {
    "use strict";
    init_primeng_types_button();
    init_common();
    init_common();
    init_core();
    init_core();
    init_dist();
    init_primeng_api();
    init_primeng_autofocus();
    init_primeng_badge();
    init_primeng_badge();
    init_primeng_basecomponent();
    init_primeng_bind();
    init_primeng_bind();
    init_primeng_fluid();
    init_primeng_icons();
    init_primeng_ripple();
    init_button();
    init_primeng_base();
    classes4 = {
      root: ({ instance }) => [
        "p-button p-component",
        {
          "p-button-icon-only": (instance.icon || instance.buttonProps?.icon || instance.iconTemplate || instance._iconTemplate || instance.loadingIcon || instance.loadingIconTemplate || instance._loadingIconTemplate) && !instance.label && !instance.buttonProps?.label,
          "p-button-vertical": (instance.iconPos === "top" || instance.iconPos === "bottom") && instance.label,
          "p-button-loading": instance.loading || instance.buttonProps?.loading,
          "p-button-link": instance.link || instance.buttonProps?.link,
          [`p-button-${instance.severity || instance.buttonProps?.severity}`]: instance.severity || instance.buttonProps?.severity,
          "p-button-raised": instance.raised || instance.buttonProps?.raised,
          "p-button-rounded": instance.rounded || instance.buttonProps?.rounded,
          "p-button-text": instance.text || instance.variant === "text" || instance.buttonProps?.text || instance.buttonProps?.variant === "text",
          "p-button-outlined": instance.outlined || instance.variant === "outlined" || instance.buttonProps?.outlined || instance.buttonProps?.variant === "outlined",
          "p-button-sm": instance.size === "small" || instance.buttonProps?.size === "small",
          "p-button-lg": instance.size === "large" || instance.buttonProps?.size === "large",
          "p-button-plain": instance.plain || instance.buttonProps?.plain,
          "p-button-fluid": instance.hasFluid
        }
      ],
      loadingIcon: "p-button-loading-icon",
      icon: ({ instance }) => [
        "p-button-icon",
        {
          [`p-button-icon-${instance.iconPos || instance.buttonProps?.iconPos}`]: instance.label || instance.buttonProps?.label,
          "p-button-icon-left": (instance.iconPos === "left" || instance.buttonProps?.iconPos === "left") && instance.label || instance.buttonProps?.label,
          "p-button-icon-right": (instance.iconPos === "right" || instance.buttonProps?.iconPos === "right") && instance.label || instance.buttonProps?.label
        },
        instance.icon,
        instance.buttonProps?.icon
      ],
      spinnerIcon: ({ instance }) => {
        return Object.entries(instance.iconClass()).filter(([, value]) => !!value).reduce((acc, [key]) => acc + ` ${key}`, "p-button-loading-icon");
      },
      label: "p-button-label"
    };
    ButtonStyle = class _ButtonStyle extends BaseStyle {
      name = "button";
      style = style7;
      classes = classes4;
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ButtonStyle, deps: null, target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ButtonStyle });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ButtonStyle, decorators: [{
      type: Injectable
    }] });
    (function(ButtonClasses2) {
      ButtonClasses2["root"] = "p-button";
      ButtonClasses2["loadingIcon"] = "p-button-loading-icon";
      ButtonClasses2["icon"] = "p-button-icon";
      ButtonClasses2["label"] = "p-button-label";
    })(ButtonClasses || (ButtonClasses = {}));
    BUTTON_INSTANCE = new InjectionToken("BUTTON_INSTANCE");
    BUTTON_DIRECTIVE_INSTANCE = new InjectionToken("BUTTON_DIRECTIVE_INSTANCE");
    BUTTON_LABEL_INSTANCE = new InjectionToken("BUTTON_LABEL_INSTANCE");
    BUTTON_ICON_INSTANCE = new InjectionToken("BUTTON_ICON_INSTANCE");
    INTERNAL_BUTTON_CLASSES = {
      button: "p-button",
      component: "p-component",
      iconOnly: "p-button-icon-only",
      disabled: "p-disabled",
      loading: "p-button-loading",
      labelOnly: "p-button-loading-label-only"
    };
    ButtonLabel = class _ButtonLabel extends BaseComponent {
      componentName = "ButtonLabel";
      ptButtonLabel = input(...ngDevMode ? [void 0, { debugName: "ptButtonLabel" }] : []);
      $pcButtonLabel = inject(BUTTON_LABEL_INSTANCE, { optional: true, skipSelf: true }) ?? void 0;
      bindDirectiveInstance = inject(Bind, { self: true });
      constructor() {
        super();
        effect(() => {
          this.ptButtonLabel() && this.directivePT.set(this.ptButtonLabel());
        });
      }
      onAfterViewChecked() {
        this.bindDirectiveInstance.setAttrs(this.ptms(["host", "root"]));
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ButtonLabel, deps: [], target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "17.1.0", version: "20.3.24", type: _ButtonLabel, isStandalone: true, selector: "[pButtonLabel]", inputs: { ptButtonLabel: { classPropertyName: "ptButtonLabel", publicName: "ptButtonLabel", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class.p-button-label": "true" } }, providers: [ButtonStyle, { provide: BUTTON_LABEL_INSTANCE, useExisting: _ButtonLabel }, { provide: PARENT_INSTANCE, useExisting: _ButtonLabel }], usesInheritance: true, hostDirectives: [{ directive: Bind }], ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ButtonLabel, decorators: [{
      type: Directive,
      args: [{
        selector: "[pButtonLabel]",
        providers: [ButtonStyle, { provide: BUTTON_LABEL_INSTANCE, useExisting: ButtonLabel }, { provide: PARENT_INSTANCE, useExisting: ButtonLabel }],
        standalone: true,
        host: {
          "[class.p-button-label]": "true"
        },
        hostDirectives: [Bind]
      }]
    }], ctorParameters: () => [], propDecorators: { ptButtonLabel: [{ type: Input, args: [{ isSignal: true, alias: "ptButtonLabel", required: false }] }] } });
    ButtonIcon = class _ButtonIcon extends BaseComponent {
      componentName = "ButtonIcon";
      ptButtonIcon = input(...ngDevMode ? [void 0, { debugName: "ptButtonIcon" }] : []);
      $pcButtonIcon = inject(BUTTON_ICON_INSTANCE, { optional: true, skipSelf: true }) ?? void 0;
      bindDirectiveInstance = inject(Bind, { self: true });
      constructor() {
        super();
        effect(() => {
          this.ptButtonIcon() && this.directivePT.set(this.ptButtonIcon());
        });
      }
      onAfterViewChecked() {
        this.bindDirectiveInstance.setAttrs(this.ptms(["host", "root"]));
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ButtonIcon, deps: [], target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "17.1.0", version: "20.3.24", type: _ButtonIcon, isStandalone: true, selector: "[pButtonIcon]", inputs: { ptButtonIcon: { classPropertyName: "ptButtonIcon", publicName: "ptButtonIcon", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class.p-button-icon": "true" } }, providers: [ButtonStyle, { provide: BUTTON_ICON_INSTANCE, useExisting: _ButtonIcon }, { provide: PARENT_INSTANCE, useExisting: _ButtonIcon }], usesInheritance: true, hostDirectives: [{ directive: Bind }], ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ButtonIcon, decorators: [{
      type: Directive,
      args: [{
        selector: "[pButtonIcon]",
        providers: [ButtonStyle, { provide: BUTTON_ICON_INSTANCE, useExisting: ButtonIcon }, { provide: PARENT_INSTANCE, useExisting: ButtonIcon }],
        standalone: true,
        host: {
          "[class.p-button-icon]": "true"
        },
        hostDirectives: [Bind]
      }]
    }], ctorParameters: () => [], propDecorators: { ptButtonIcon: [{ type: Input, args: [{ isSignal: true, alias: "ptButtonIcon", required: false }] }] } });
    ButtonDirective = class _ButtonDirective extends BaseComponent {
      componentName = "Button";
      $pcButtonDirective = inject(BUTTON_DIRECTIVE_INSTANCE, { optional: true, skipSelf: true }) ?? void 0;
      bindDirectiveInstance = inject(Bind, { self: true });
      _componentStyle = inject(ButtonStyle);
      ptButtonDirective = input(...ngDevMode ? [void 0, { debugName: "ptButtonDirective" }] : []);
      hostName = "";
      onAfterViewChecked() {
        this.bindDirectiveInstance.setAttrs(this.ptm("root"));
      }
      constructor() {
        super();
        effect(() => {
          this.ptButtonDirective() && this.directivePT.set(this.ptButtonDirective());
        });
      }
      /**
       * Add a textual class to the button without a background initially.
       * @group Props
       */
      text = false;
      /**
       * Add a plain textual class to the button without a background initially.
       * @group Props
       */
      plain = false;
      /**
       * Add a shadow to indicate elevation.
       * @group Props
       */
      raised = false;
      /**
       * Defines the size of the button.
       * @group Props
       */
      size;
      /**
       * Add a border class without a background initially.
       * @group Props
       */
      outlined = false;
      /**
       * Add a circular border radius to the button.
       * @group Props
       */
      rounded = false;
      /**
       * Position of the icon.
       * @group Props
       */
      iconPos = "left";
      /**
       * Icon to display in loading state.
       * @group Props
       */
      loadingIcon;
      /**
       * Spans 100% width of the container when enabled.
       * @defaultValue undefined
       * @group Props
       */
      fluid = input(void 0, ...ngDevMode ? [{ debugName: "fluid", transform: booleanAttribute }] : [{ transform: booleanAttribute }]);
      iconSignal = contentChild(ButtonIcon, ...ngDevMode ? [{ debugName: "iconSignal" }] : []);
      labelSignal = contentChild(ButtonLabel, ...ngDevMode ? [{ debugName: "labelSignal" }] : []);
      isIconOnly = computed(() => !!(!this.labelSignal() && this.iconSignal()), ...ngDevMode ? [{ debugName: "isIconOnly" }] : []);
      _label;
      _icon;
      _loading = false;
      _severity;
      _buttonProps;
      initialized;
      get htmlElement() {
        return this.el.nativeElement;
      }
      _internalClasses = Object.values(INTERNAL_BUTTON_CLASSES);
      pcFluid = inject(Fluid, { optional: true, host: true, skipSelf: true });
      isTextButton = computed(() => !!(!this.iconSignal() && this.labelSignal() && this.text), ...ngDevMode ? [{ debugName: "isTextButton" }] : []);
      /**
       * Text of the button.
       * @deprecated use pButtonLabel directive instead.
       * @group Props
       */
      get label() {
        return this._label;
      }
      set label(val) {
        this._label = val;
        if (this.initialized) {
          this.updateLabel();
          this.updateIcon();
          this.setStyleClass();
        }
      }
      /**
       * Name of the icon.
       * @deprecated use pButtonIcon directive instead
       * @group Props
       */
      get icon() {
        return this._icon;
      }
      set icon(val) {
        this._icon = val;
        if (this.initialized) {
          this.updateIcon();
          this.setStyleClass();
        }
      }
      /**
       * Whether the button is in loading state.
       * @group Props
       */
      get loading() {
        return this._loading;
      }
      set loading(val) {
        this._loading = val;
        if (this.initialized) {
          this.updateIcon();
          this.setStyleClass();
        }
      }
      /**
       * Used to pass all properties of the ButtonProps to the Button component.
       * @deprecated assign props directly to the button element.
       * @group Props
       */
      get buttonProps() {
        return this._buttonProps;
      }
      set buttonProps(val) {
        this._buttonProps = val;
        if (val && typeof val === "object") {
          Object.entries(val).forEach(([k3, v3]) => this[`_${k3}`] !== v3 && (this[`_${k3}`] = v3));
        }
      }
      /**
       * Defines the style of the button.
       * @group Props
       */
      get severity() {
        return this._severity;
      }
      set severity(value) {
        this._severity = value;
        if (this.initialized) {
          this.setStyleClass();
        }
      }
      spinnerIcon = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" class="p-icon-spin">
        <g clip-path="url(#clip0_417_21408)">
            <path
                d="M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z"
                fill="currentColor"
            />
        </g>
        <defs>
            <clipPath id="clip0_417_21408">
                <rect width="14" height="14" fill="white" />
            </clipPath>
        </defs>
    </svg>`;
      onAfterViewInit() {
        W(this.htmlElement, this.getStyleClass().join(" "));
        if (isPlatformBrowser(this.platformId)) {
          this.createIcon();
          this.createLabel();
          this.initialized = true;
        }
      }
      getStyleClass() {
        const styleClass = [INTERNAL_BUTTON_CLASSES.button, INTERNAL_BUTTON_CLASSES.component];
        if (this.icon && !this.label && l2(this.htmlElement.textContent)) {
          styleClass.push(INTERNAL_BUTTON_CLASSES.iconOnly);
        }
        if (this.loading) {
          styleClass.push(INTERNAL_BUTTON_CLASSES.disabled, INTERNAL_BUTTON_CLASSES.loading);
          if (!this.icon && this.label) {
            styleClass.push(INTERNAL_BUTTON_CLASSES.labelOnly);
          }
          if (this.icon && !this.label && !l2(this.htmlElement.textContent)) {
            styleClass.push(INTERNAL_BUTTON_CLASSES.iconOnly);
          }
        }
        if (this.text) {
          styleClass.push("p-button-text");
        }
        if (this.severity) {
          styleClass.push(`p-button-${this.severity}`);
        }
        if (this.plain) {
          styleClass.push("p-button-plain");
        }
        if (this.raised) {
          styleClass.push("p-button-raised");
        }
        if (this.size) {
          styleClass.push(`p-button-${this.size}`);
        }
        if (this.outlined) {
          styleClass.push("p-button-outlined");
        }
        if (this.rounded) {
          styleClass.push("p-button-rounded");
        }
        if (this.size === "small") {
          styleClass.push("p-button-sm");
        }
        if (this.size === "large") {
          styleClass.push("p-button-lg");
        }
        if (this.hasFluid) {
          styleClass.push("p-button-fluid");
        }
        return styleClass;
      }
      get hasFluid() {
        return this.fluid() ?? !!this.pcFluid;
      }
      setStyleClass() {
        const styleClass = this.getStyleClass();
        this.removeExistingSeverityClass();
        this.htmlElement.classList.remove(...this._internalClasses);
        this.htmlElement.classList.add(...styleClass);
      }
      removeExistingSeverityClass() {
        const severityArray = ["success", "info", "warn", "danger", "help", "primary", "secondary", "contrast"];
        const existingSeverityClass = this.htmlElement.classList.value.split(" ").find((cls) => severityArray.some((severity) => cls === `p-button-${severity}`));
        if (existingSeverityClass) {
          this.htmlElement.classList.remove(existingSeverityClass);
        }
      }
      createLabel() {
        const created = z(this.htmlElement, ".p-button-label");
        if (!created && this.label) {
          let labelElement = U("span", { class: this.cx("label"), "p-bind": this.ptm("label"), "aria-hidden": this.icon && !this.label ? "true" : null });
          labelElement.appendChild(this.document.createTextNode(this.label));
          this.htmlElement.appendChild(labelElement);
        }
      }
      createIcon() {
        const created = z(this.htmlElement, ".p-button-icon");
        if (!created && (this.icon || this.loading)) {
          let iconPosClass = this.label ? "p-button-icon-" + this.iconPos : null;
          let iconClass = this.getIconClass();
          let iconElement = U("span", { class: this.cn(this.cx("icon"), iconPosClass, iconClass), "aria-hidden": "true", "p-bind": this.ptm("icon") });
          if (!this.loadingIcon && this.loading) {
            iconElement.innerHTML = this.spinnerIcon;
          }
          this.htmlElement.insertBefore(iconElement, this.htmlElement.firstChild);
        }
      }
      updateLabel() {
        let labelElement = z(this.htmlElement, ".p-button-label");
        if (!this.label) {
          labelElement && this.htmlElement.removeChild(labelElement);
          return;
        }
        labelElement ? labelElement.textContent = this.label : this.createLabel();
      }
      updateIcon() {
        let iconElement = z(this.htmlElement, ".p-button-icon");
        let labelElement = z(this.htmlElement, ".p-button-label");
        if (this.loading && !this.loadingIcon && iconElement) {
          iconElement.innerHTML = this.spinnerIcon;
        } else if (iconElement?.innerHTML) {
          iconElement.innerHTML = "";
        }
        if (iconElement) {
          if (this.iconPos) {
            iconElement.className = "p-button-icon " + (labelElement ? "p-button-icon-" + this.iconPos : "") + " " + this.getIconClass();
          } else {
            iconElement.className = "p-button-icon " + this.getIconClass();
          }
        } else {
          this.createIcon();
        }
      }
      getIconClass() {
        return this.loading ? "p-button-loading-icon " + (this.loadingIcon ? this.loadingIcon : "p-icon") : this.icon || "p-hidden";
      }
      onDestroy() {
        this.initialized = false;
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ButtonDirective, deps: [], target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "17.2.0", version: "20.3.24", type: _ButtonDirective, isStandalone: true, selector: "[pButton]", inputs: { ptButtonDirective: { classPropertyName: "ptButtonDirective", publicName: "ptButtonDirective", isSignal: true, isRequired: false, transformFunction: null }, hostName: { classPropertyName: "hostName", publicName: "hostName", isSignal: false, isRequired: false, transformFunction: null }, text: { classPropertyName: "text", publicName: "text", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, plain: { classPropertyName: "plain", publicName: "plain", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, raised: { classPropertyName: "raised", publicName: "raised", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, size: { classPropertyName: "size", publicName: "size", isSignal: false, isRequired: false, transformFunction: null }, outlined: { classPropertyName: "outlined", publicName: "outlined", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, rounded: { classPropertyName: "rounded", publicName: "rounded", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, iconPos: { classPropertyName: "iconPos", publicName: "iconPos", isSignal: false, isRequired: false, transformFunction: null }, loadingIcon: { classPropertyName: "loadingIcon", publicName: "loadingIcon", isSignal: false, isRequired: false, transformFunction: null }, fluid: { classPropertyName: "fluid", publicName: "fluid", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: false, isRequired: false, transformFunction: null }, icon: { classPropertyName: "icon", publicName: "icon", isSignal: false, isRequired: false, transformFunction: null }, loading: { classPropertyName: "loading", publicName: "loading", isSignal: false, isRequired: false, transformFunction: null }, buttonProps: { classPropertyName: "buttonProps", publicName: "buttonProps", isSignal: false, isRequired: false, transformFunction: null }, severity: { classPropertyName: "severity", publicName: "severity", isSignal: false, isRequired: false, transformFunction: null } }, host: { properties: { "class.p-button-icon-only": "isIconOnly()", "class.p-button-text": "isTextButton()" } }, providers: [ButtonStyle, { provide: BUTTON_DIRECTIVE_INSTANCE, useExisting: _ButtonDirective }, { provide: PARENT_INSTANCE, useExisting: _ButtonDirective }], queries: [{ propertyName: "iconSignal", first: true, predicate: ButtonIcon, descendants: true, isSignal: true }, { propertyName: "labelSignal", first: true, predicate: ButtonLabel, descendants: true, isSignal: true }], usesInheritance: true, hostDirectives: [{ directive: Bind }], ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ButtonDirective, decorators: [{
      type: Directive,
      args: [{
        selector: "[pButton]",
        standalone: true,
        providers: [ButtonStyle, { provide: BUTTON_DIRECTIVE_INSTANCE, useExisting: ButtonDirective }, { provide: PARENT_INSTANCE, useExisting: ButtonDirective }],
        host: {
          "[class.p-button-icon-only]": "isIconOnly()",
          "[class.p-button-text]": "isTextButton()"
        },
        hostDirectives: [Bind]
      }]
    }], ctorParameters: () => [], propDecorators: { ptButtonDirective: [{ type: Input, args: [{ isSignal: true, alias: "ptButtonDirective", required: false }] }], hostName: [{
      type: Input
    }], text: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], plain: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], raised: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], size: [{
      type: Input
    }], outlined: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], rounded: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], iconPos: [{
      type: Input
    }], loadingIcon: [{
      type: Input
    }], fluid: [{ type: Input, args: [{ isSignal: true, alias: "fluid", required: false }] }], iconSignal: [{ type: ContentChild, args: [forwardRef(() => ButtonIcon), { isSignal: true }] }], labelSignal: [{ type: ContentChild, args: [forwardRef(() => ButtonLabel), { isSignal: true }] }], label: [{
      type: Input
    }], icon: [{
      type: Input
    }], loading: [{
      type: Input
    }], buttonProps: [{
      type: Input
    }], severity: [{
      type: Input
    }] } });
    Button = class _Button extends BaseComponent {
      componentName = "Button";
      hostName = "";
      $pcButton = inject(BUTTON_INSTANCE, { optional: true, skipSelf: true }) ?? void 0;
      bindDirectiveInstance = inject(Bind, { self: true });
      _componentStyle = inject(ButtonStyle);
      onAfterViewChecked() {
        this.bindDirectiveInstance.setAttrs(this.ptm("host"));
      }
      /**
       * Type of the button.
       * @group Props
       */
      type = "button";
      /**
       * Value of the badge.
       * @group Props
       */
      badge;
      /**
       * When present, it specifies that the component should be disabled.
       * @group Props
       */
      disabled;
      /**
       * Add a shadow to indicate elevation.
       * @group Props
       */
      raised = false;
      /**
       * Add a circular border radius to the button.
       * @group Props
       */
      rounded = false;
      /**
       * Add a textual class to the button without a background initially.
       * @group Props
       */
      text = false;
      /**
       * Add a plain textual class to the button without a background initially.
       * @group Props
       */
      plain = false;
      /**
       * Add a border class without a background initially.
       * @group Props
       */
      outlined = false;
      /**
       * Add a link style to the button.
       * @group Props
       */
      link = false;
      /**
       * Add a tabindex to the button.
       * @group Props
       */
      tabindex;
      /**
       * Defines the size of the button.
       * @group Props
       */
      size;
      /**
       * Specifies the variant of the component.
       * @group Props
       */
      variant;
      /**
       * Inline style of the element.
       * @group Props
       */
      style;
      /**
       * Class of the element.
       * @group Props
       */
      styleClass;
      /**
       * Style class of the badge.
       * @group Props
       * @deprecated use badgeSeverity instead.
       */
      badgeClass;
      /**
       * Severity type of the badge.
       * @group Props
       * @defaultValue secondary
       */
      badgeSeverity = "secondary";
      /**
       * Used to define a string that autocomplete attribute the current element.
       * @group Props
       */
      ariaLabel;
      /**
       * When present, it specifies that the component should automatically get focus on load.
       * @group Props
       */
      autofocus;
      /**
       * Position of the icon.
       * @group Props
       */
      iconPos = "left";
      /**
       * Name of the icon.
       * @group Props
       */
      icon;
      /**
       * Text of the button.
       * @group Props
       */
      label;
      /**
       * Whether the button is in loading state.
       * @group Props
       */
      loading = false;
      /**
       * Icon to display in loading state.
       * @group Props
       */
      loadingIcon;
      /**
       * Defines the style of the button.
       * @group Props
       */
      severity;
      /**
       * Used to pass all properties of the ButtonProps to the Button component.
       * @group Props
       */
      buttonProps;
      /**
       * Spans 100% width of the container when enabled.
       * @defaultValue undefined
       * @group Props
       */
      fluid = input(void 0, ...ngDevMode ? [{ debugName: "fluid", transform: booleanAttribute }] : [{ transform: booleanAttribute }]);
      /**
       * Callback to execute when button is clicked.
       * This event is intended to be used with the <p-button> component. Using a regular <button> element, use (click).
       * @param {MouseEvent} event - Mouse event.
       * @group Emits
       */
      onClick = new EventEmitter();
      /**
       * Callback to execute when button is focused.
       * This event is intended to be used with the <p-button> component. Using a regular <button> element, use (focus).
       * @param {FocusEvent} event - Focus event.
       * @group Emits
       */
      onFocus = new EventEmitter();
      /**
       * Callback to execute when button loses focus.
       * This event is intended to be used with the <p-button> component. Using a regular <button> element, use (blur).
       * @param {FocusEvent} event - Focus event.
       * @group Emits
       */
      onBlur = new EventEmitter();
      /**
       * Template of the content.
       * @group Templates
       **/
      contentTemplate;
      /**
       * Template of the loading.
       * @group Templates
       **/
      loadingIconTemplate;
      /**
       * Template of the icon.
       * @group Templates
       **/
      iconTemplate;
      templates;
      pcFluid = inject(Fluid, { optional: true, host: true, skipSelf: true });
      get hasFluid() {
        return this.fluid() ?? !!this.pcFluid;
      }
      _contentTemplate;
      _iconTemplate;
      _loadingIconTemplate;
      onAfterContentInit() {
        this.templates?.forEach((item) => {
          switch (item.getType()) {
            case "content":
              this._contentTemplate = item.template;
              break;
            case "icon":
              this._iconTemplate = item.template;
              break;
            case "loadingicon":
              this._loadingIconTemplate = item.template;
              break;
            default:
              this._contentTemplate = item.template;
              break;
          }
        });
      }
      spinnerIconClass() {
        return Object.entries(this.iconClass()).filter(([, value]) => !!value).reduce((acc, [key]) => acc + ` ${key}`, "p-button-loading-icon");
      }
      iconClass() {
        return {
          [`p-button-loading-icon pi-spin ${this.loadingIcon ?? ""}`]: this.loading,
          "p-button-icon": true,
          [this.icon]: true,
          "p-button-icon-left": this.iconPos === "left" && this.label,
          "p-button-icon-right": this.iconPos === "right" && this.label,
          "p-button-icon-top": this.iconPos === "top" && this.label,
          "p-button-icon-bottom": this.iconPos === "bottom" && this.label
        };
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _Button, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "17.1.0", version: "20.3.24", type: _Button, isStandalone: true, selector: "p-button", inputs: { hostName: { classPropertyName: "hostName", publicName: "hostName", isSignal: false, isRequired: false, transformFunction: null }, type: { classPropertyName: "type", publicName: "type", isSignal: false, isRequired: false, transformFunction: null }, badge: { classPropertyName: "badge", publicName: "badge", isSignal: false, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, raised: { classPropertyName: "raised", publicName: "raised", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, rounded: { classPropertyName: "rounded", publicName: "rounded", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, text: { classPropertyName: "text", publicName: "text", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, plain: { classPropertyName: "plain", publicName: "plain", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, outlined: { classPropertyName: "outlined", publicName: "outlined", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, link: { classPropertyName: "link", publicName: "link", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, tabindex: { classPropertyName: "tabindex", publicName: "tabindex", isSignal: false, isRequired: false, transformFunction: numberAttribute }, size: { classPropertyName: "size", publicName: "size", isSignal: false, isRequired: false, transformFunction: null }, variant: { classPropertyName: "variant", publicName: "variant", isSignal: false, isRequired: false, transformFunction: null }, style: { classPropertyName: "style", publicName: "style", isSignal: false, isRequired: false, transformFunction: null }, styleClass: { classPropertyName: "styleClass", publicName: "styleClass", isSignal: false, isRequired: false, transformFunction: null }, badgeClass: { classPropertyName: "badgeClass", publicName: "badgeClass", isSignal: false, isRequired: false, transformFunction: null }, badgeSeverity: { classPropertyName: "badgeSeverity", publicName: "badgeSeverity", isSignal: false, isRequired: false, transformFunction: null }, ariaLabel: { classPropertyName: "ariaLabel", publicName: "ariaLabel", isSignal: false, isRequired: false, transformFunction: null }, autofocus: { classPropertyName: "autofocus", publicName: "autofocus", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, iconPos: { classPropertyName: "iconPos", publicName: "iconPos", isSignal: false, isRequired: false, transformFunction: null }, icon: { classPropertyName: "icon", publicName: "icon", isSignal: false, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: false, isRequired: false, transformFunction: null }, loading: { classPropertyName: "loading", publicName: "loading", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, loadingIcon: { classPropertyName: "loadingIcon", publicName: "loadingIcon", isSignal: false, isRequired: false, transformFunction: null }, severity: { classPropertyName: "severity", publicName: "severity", isSignal: false, isRequired: false, transformFunction: null }, buttonProps: { classPropertyName: "buttonProps", publicName: "buttonProps", isSignal: false, isRequired: false, transformFunction: null }, fluid: { classPropertyName: "fluid", publicName: "fluid", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onClick: "onClick", onFocus: "onFocus", onBlur: "onBlur" }, providers: [ButtonStyle, { provide: BUTTON_INSTANCE, useExisting: _Button }, { provide: PARENT_INSTANCE, useExisting: _Button }], queries: [{ propertyName: "contentTemplate", first: true, predicate: ["content"], descendants: true }, { propertyName: "loadingIconTemplate", first: true, predicate: ["loadingicon"], descendants: true }, { propertyName: "iconTemplate", first: true, predicate: ["icon"], descendants: true }, { propertyName: "templates", predicate: PrimeTemplate }], usesInheritance: true, hostDirectives: [{ directive: Bind }], ngImport: core_exports, template: `
        <button
            [attr.type]="type || buttonProps?.type"
            [attr.aria-label]="ariaLabel || buttonProps?.ariaLabel"
            [ngStyle]="style || buttonProps?.style"
            [disabled]="disabled || loading || buttonProps?.disabled"
            [class]="cn(cx('root'), styleClass, buttonProps?.styleClass)"
            (click)="onClick.emit($event)"
            (focus)="onFocus.emit($event)"
            (blur)="onBlur.emit($event)"
            pRipple
            [attr.tabindex]="tabindex || buttonProps?.tabindex"
            [pAutoFocus]="autofocus || buttonProps?.autofocus"
            [pBind]="ptm('root')"
        >
            <ng-content></ng-content>
            <ng-container *ngTemplateOutlet="contentTemplate || _contentTemplate"></ng-container>
            <ng-container *ngIf="loading">
                <ng-container *ngIf="!loadingIconTemplate && !_loadingIconTemplate">
                    <span *ngIf="loadingIcon" [class]="cn(cx('loadingIcon'), 'pi-spin', loadingIcon)" [pBind]="ptm('loadingIcon')" [attr.aria-hidden]="true"></span>
                    <svg data-p-icon="spinner" *ngIf="!loadingIcon" [class]="cn(cx('loadingIcon'), spinnerIconClass())" [pBind]="ptm('loadingIcon')" [spin]="true" [attr.aria-hidden]="true" />
                </ng-container>
                <ng-template [ngIf]="loadingIconTemplate || _loadingIconTemplate" *ngTemplateOutlet="loadingIconTemplate || _loadingIconTemplate; context: { class: cx('loadingIcon'), pt: ptm('loadingIcon') }"></ng-template>
            </ng-container>
            <ng-container *ngIf="!loading">
                <span *ngIf="icon && !iconTemplate && !_iconTemplate" [class]="cn('icon', iconClass())" [pBind]="ptm('icon')"></span>
                <ng-template [ngIf]="!icon && (iconTemplate || _iconTemplate)" *ngTemplateOutlet="iconTemplate || _iconTemplate; context: { class: cx('icon'), pt: ptm('icon') }"></ng-template>
            </ng-container>
            <span [class]="cx('label')" [attr.aria-hidden]="icon && !label" *ngIf="!contentTemplate && !_contentTemplate && label" [pBind]="ptm('label')">{{ label }}</span>
            <p-badge *ngIf="!contentTemplate && !_contentTemplate && badge" [value]="badge" [severity]="badgeSeverity" [pt]="ptm('pcBadge')"></p-badge>
        </button>
    `, isInline: true, dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: NgIf, selector: "[ngIf]", inputs: ["ngIf", "ngIfThen", "ngIfElse"] }, { kind: "directive", type: NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }, { kind: "directive", type: NgStyle, selector: "[ngStyle]", inputs: ["ngStyle"] }, { kind: "directive", type: Ripple, selector: "[pRipple]" }, { kind: "directive", type: AutoFocus, selector: "[pAutoFocus]", inputs: ["pAutoFocus"] }, { kind: "component", type: SpinnerIcon, selector: '[data-p-icon="spinner"]' }, { kind: "ngmodule", type: BadgeModule }, { kind: "component", type: Badge, selector: "p-badge", inputs: ["styleClass", "badgeSize", "size", "severity", "value", "badgeDisabled"] }, { kind: "ngmodule", type: SharedModule }, { kind: "directive", type: Bind, selector: "[pBind]", inputs: ["pBind"] }], changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: Button, decorators: [{
      type: Component,
      args: [{
        selector: "p-button",
        standalone: true,
        imports: [CommonModule, Ripple, AutoFocus, SpinnerIcon, BadgeModule, SharedModule, Bind],
        template: `
        <button
            [attr.type]="type || buttonProps?.type"
            [attr.aria-label]="ariaLabel || buttonProps?.ariaLabel"
            [ngStyle]="style || buttonProps?.style"
            [disabled]="disabled || loading || buttonProps?.disabled"
            [class]="cn(cx('root'), styleClass, buttonProps?.styleClass)"
            (click)="onClick.emit($event)"
            (focus)="onFocus.emit($event)"
            (blur)="onBlur.emit($event)"
            pRipple
            [attr.tabindex]="tabindex || buttonProps?.tabindex"
            [pAutoFocus]="autofocus || buttonProps?.autofocus"
            [pBind]="ptm('root')"
        >
            <ng-content></ng-content>
            <ng-container *ngTemplateOutlet="contentTemplate || _contentTemplate"></ng-container>
            <ng-container *ngIf="loading">
                <ng-container *ngIf="!loadingIconTemplate && !_loadingIconTemplate">
                    <span *ngIf="loadingIcon" [class]="cn(cx('loadingIcon'), 'pi-spin', loadingIcon)" [pBind]="ptm('loadingIcon')" [attr.aria-hidden]="true"></span>
                    <svg data-p-icon="spinner" *ngIf="!loadingIcon" [class]="cn(cx('loadingIcon'), spinnerIconClass())" [pBind]="ptm('loadingIcon')" [spin]="true" [attr.aria-hidden]="true" />
                </ng-container>
                <ng-template [ngIf]="loadingIconTemplate || _loadingIconTemplate" *ngTemplateOutlet="loadingIconTemplate || _loadingIconTemplate; context: { class: cx('loadingIcon'), pt: ptm('loadingIcon') }"></ng-template>
            </ng-container>
            <ng-container *ngIf="!loading">
                <span *ngIf="icon && !iconTemplate && !_iconTemplate" [class]="cn('icon', iconClass())" [pBind]="ptm('icon')"></span>
                <ng-template [ngIf]="!icon && (iconTemplate || _iconTemplate)" *ngTemplateOutlet="iconTemplate || _iconTemplate; context: { class: cx('icon'), pt: ptm('icon') }"></ng-template>
            </ng-container>
            <span [class]="cx('label')" [attr.aria-hidden]="icon && !label" *ngIf="!contentTemplate && !_contentTemplate && label" [pBind]="ptm('label')">{{ label }}</span>
            <p-badge *ngIf="!contentTemplate && !_contentTemplate && badge" [value]="badge" [severity]="badgeSeverity" [pt]="ptm('pcBadge')"></p-badge>
        </button>
    `,
        changeDetection: ChangeDetectionStrategy.OnPush,
        encapsulation: ViewEncapsulation.None,
        providers: [ButtonStyle, { provide: BUTTON_INSTANCE, useExisting: Button }, { provide: PARENT_INSTANCE, useExisting: Button }],
        hostDirectives: [Bind]
      }]
    }], propDecorators: { hostName: [{
      type: Input
    }], type: [{
      type: Input
    }], badge: [{
      type: Input
    }], disabled: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], raised: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], rounded: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], text: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], plain: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], outlined: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], link: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], tabindex: [{
      type: Input,
      args: [{ transform: numberAttribute }]
    }], size: [{
      type: Input
    }], variant: [{
      type: Input
    }], style: [{
      type: Input
    }], styleClass: [{
      type: Input
    }], badgeClass: [{
      type: Input
    }], badgeSeverity: [{
      type: Input
    }], ariaLabel: [{
      type: Input
    }], autofocus: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], iconPos: [{
      type: Input
    }], icon: [{
      type: Input
    }], label: [{
      type: Input
    }], loading: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], loadingIcon: [{
      type: Input
    }], severity: [{
      type: Input
    }], buttonProps: [{
      type: Input
    }], fluid: [{ type: Input, args: [{ isSignal: true, alias: "fluid", required: false }] }], onClick: [{
      type: Output
    }], onFocus: [{
      type: Output
    }], onBlur: [{
      type: Output
    }], contentTemplate: [{
      type: ContentChild,
      args: ["content"]
    }], loadingIconTemplate: [{
      type: ContentChild,
      args: ["loadingicon"]
    }], iconTemplate: [{
      type: ContentChild,
      args: ["icon"]
    }], templates: [{
      type: ContentChildren,
      args: [PrimeTemplate]
    }] } });
    ButtonModule = class _ButtonModule {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ButtonModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.3.24", ngImport: core_exports, type: _ButtonModule, imports: [CommonModule, ButtonDirective, Button, SharedModule, ButtonLabel, ButtonIcon], exports: [ButtonDirective, Button, ButtonLabel, ButtonIcon, SharedModule] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _ButtonModule, imports: [CommonModule, Button, SharedModule, SharedModule] });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: ButtonModule, decorators: [{
      type: NgModule,
      args: [{
        imports: [CommonModule, ButtonDirective, Button, SharedModule, ButtonLabel, ButtonIcon],
        exports: [ButtonDirective, Button, ButtonLabel, ButtonIcon, SharedModule]
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-types-dialog.mjs
var init_primeng_types_dialog = __esm({
  "node_modules/primeng/fesm2022/primeng-types-dialog.mjs"() {
    "use strict";
  }
});

// node_modules/primeng/fesm2022/primeng-focustrap.mjs
var FocusTrap, FocusTrapModule;
var init_primeng_focustrap = __esm({
  "node_modules/primeng/fesm2022/primeng-focustrap.mjs"() {
    "use strict";
    init_common();
    init_core();
    init_core();
    init_dist();
    init_primeng_basecomponent();
    FocusTrap = class _FocusTrap extends BaseComponent {
      componentName = "FocusTrap";
      /**
       * When set as true, focus wouldn't be managed.
       * @group Props
       */
      pFocusTrapDisabled = false;
      platformId = inject(PLATFORM_ID);
      document = inject(DOCUMENT);
      firstHiddenFocusableElement;
      lastHiddenFocusableElement;
      onInit() {
        if (isPlatformBrowser(this.platformId) && !this.pFocusTrapDisabled) {
          !this.firstHiddenFocusableElement && !this.lastHiddenFocusableElement && this.createHiddenFocusableElements();
        }
      }
      onChanges(changes) {
        if (changes.pFocusTrapDisabled && isPlatformBrowser(this.platformId)) {
          if (changes.pFocusTrapDisabled.currentValue) {
            this.removeHiddenFocusableElements();
          } else {
            this.createHiddenFocusableElements();
          }
        }
      }
      removeHiddenFocusableElements() {
        if (this.firstHiddenFocusableElement && this.firstHiddenFocusableElement.parentNode) {
          this.firstHiddenFocusableElement.parentNode.removeChild(this.firstHiddenFocusableElement);
        }
        if (this.lastHiddenFocusableElement && this.lastHiddenFocusableElement.parentNode) {
          this.lastHiddenFocusableElement.parentNode.removeChild(this.lastHiddenFocusableElement);
        }
      }
      getComputedSelector(selector) {
        return `:not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])${selector ?? ""}`;
      }
      createHiddenFocusableElements() {
        const tabindex = "0";
        const createFocusableElement = (onFocus) => {
          return U("span", {
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex,
            role: "presentation",
            "aria-hidden": true,
            "data-p-hidden-accessible": true,
            "data-p-hidden-focusable": true,
            onFocus: onFocus?.bind(this)
          });
        };
        this.firstHiddenFocusableElement = createFocusableElement(this.onFirstHiddenElementFocus);
        this.lastHiddenFocusableElement = createFocusableElement(this.onLastHiddenElementFocus);
        this.firstHiddenFocusableElement.setAttribute("data-pc-section", "firstfocusableelement");
        this.lastHiddenFocusableElement.setAttribute("data-pc-section", "lastfocusableelement");
        this.el.nativeElement.prepend(this.firstHiddenFocusableElement);
        this.el.nativeElement.append(this.lastHiddenFocusableElement);
      }
      onFirstHiddenElementFocus(event) {
        const { currentTarget, relatedTarget } = event;
        const focusableElement = relatedTarget === this.lastHiddenFocusableElement || !this.el.nativeElement?.contains(relatedTarget) ? vt(currentTarget.parentElement, ":not(.p-hidden-focusable)") : this.lastHiddenFocusableElement;
        bt(focusableElement);
      }
      onLastHiddenElementFocus(event) {
        const { currentTarget, relatedTarget } = event;
        const focusableElement = relatedTarget === this.firstHiddenFocusableElement || !this.el.nativeElement?.contains(relatedTarget) ? Lt(currentTarget.parentElement, ":not(.p-hidden-focusable)") : this.firstHiddenFocusableElement;
        bt(focusableElement);
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FocusTrap, deps: null, target: FactoryTarget.Directive });
      static \u0275dir = \u0275\u0275ngDeclareDirective({ minVersion: "16.1.0", version: "20.3.24", type: _FocusTrap, isStandalone: true, selector: "[pFocusTrap]", inputs: { pFocusTrapDisabled: ["pFocusTrapDisabled", "pFocusTrapDisabled", booleanAttribute] }, usesInheritance: true, ngImport: core_exports });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: FocusTrap, decorators: [{
      type: Directive,
      args: [{
        selector: "[pFocusTrap]",
        standalone: true
      }]
    }], propDecorators: { pFocusTrapDisabled: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }] } });
    FocusTrapModule = class _FocusTrapModule {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FocusTrapModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.3.24", ngImport: core_exports, type: _FocusTrapModule, imports: [FocusTrap], exports: [FocusTrap] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _FocusTrapModule });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: FocusTrapModule, decorators: [{
      type: NgModule,
      args: [{
        imports: [FocusTrap],
        exports: [FocusTrap]
      }]
    }] });
  }
});

// node_modules/primeng/fesm2022/primeng-utils.mjs
function ZIndexUtils() {
  let zIndexes = [];
  const generateZIndex = (key, baseZIndex) => {
    let lastZIndex = zIndexes.length > 0 ? zIndexes[zIndexes.length - 1] : { key, value: baseZIndex };
    let newZIndex = lastZIndex.value + (lastZIndex.key === key ? 0 : baseZIndex) + 2;
    zIndexes.push({ key, value: newZIndex });
    return newZIndex;
  };
  const revertZIndex = (zIndex) => {
    zIndexes = zIndexes.filter((obj) => obj.value !== zIndex);
  };
  const getCurrentZIndex = () => {
    return zIndexes.length > 0 ? zIndexes[zIndexes.length - 1].value : 0;
  };
  const getZIndex = (el) => {
    return el ? parseInt(el.style.zIndex, 10) || 0 : 0;
  };
  return {
    get: getZIndex,
    set: (key, el, baseZIndex) => {
      if (el) {
        el.style.zIndex = String(generateZIndex(key, baseZIndex));
      }
    },
    clear: (el) => {
      if (el) {
        revertZIndex(getZIndex(el));
        el.style.zIndex = "";
      }
    },
    getCurrent: () => getCurrentZIndex(),
    generateZIndex,
    revertZIndex
  };
}
var zindexutils;
var init_primeng_utils = __esm({
  "node_modules/primeng/fesm2022/primeng-utils.mjs"() {
    "use strict";
    zindexutils = ZIndexUtils();
  }
});

// node_modules/@primeuix/styles/dist/dialog/index.mjs
var style8;
var init_dialog = __esm({
  "node_modules/@primeuix/styles/dist/dialog/index.mjs"() {
    "use strict";
    style8 = "\n    .p-dialog {\n        max-height: 90%;\n        transform: scale(1);\n        border-radius: dt('dialog.border.radius');\n        box-shadow: dt('dialog.shadow');\n        background: dt('dialog.background');\n        border: 1px solid dt('dialog.border.color');\n        color: dt('dialog.color');\n    }\n\n    .p-dialog-content {\n        overflow-y: auto;\n        padding: dt('dialog.content.padding');\n    }\n\n    .p-dialog-header {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        flex-shrink: 0;\n        padding: dt('dialog.header.padding');\n    }\n\n    .p-dialog-title {\n        font-weight: dt('dialog.title.font.weight');\n        font-size: dt('dialog.title.font.size');\n    }\n\n    .p-dialog-footer {\n        flex-shrink: 0;\n        padding: dt('dialog.footer.padding');\n        display: flex;\n        justify-content: flex-end;\n        gap: dt('dialog.footer.gap');\n    }\n\n    .p-dialog-header-actions {\n        display: flex;\n        align-items: center;\n        gap: dt('dialog.header.gap');\n    }\n\n    .p-dialog-enter-active {\n        transition: all 150ms cubic-bezier(0, 0, 0.2, 1);\n    }\n\n    .p-dialog-leave-active {\n        transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);\n    }\n\n    .p-dialog-enter-from,\n    .p-dialog-leave-to {\n        opacity: 0;\n        transform: scale(0.7);\n    }\n\n    .p-dialog-top .p-dialog,\n    .p-dialog-bottom .p-dialog,\n    .p-dialog-left .p-dialog,\n    .p-dialog-right .p-dialog,\n    .p-dialog-topleft .p-dialog,\n    .p-dialog-topright .p-dialog,\n    .p-dialog-bottomleft .p-dialog,\n    .p-dialog-bottomright .p-dialog {\n        margin: 0.75rem;\n        transform: translate3d(0px, 0px, 0px);\n    }\n\n    .p-dialog-top .p-dialog-enter-active,\n    .p-dialog-top .p-dialog-leave-active,\n    .p-dialog-bottom .p-dialog-enter-active,\n    .p-dialog-bottom .p-dialog-leave-active,\n    .p-dialog-left .p-dialog-enter-active,\n    .p-dialog-left .p-dialog-leave-active,\n    .p-dialog-right .p-dialog-enter-active,\n    .p-dialog-right .p-dialog-leave-active,\n    .p-dialog-topleft .p-dialog-enter-active,\n    .p-dialog-topleft .p-dialog-leave-active,\n    .p-dialog-topright .p-dialog-enter-active,\n    .p-dialog-topright .p-dialog-leave-active,\n    .p-dialog-bottomleft .p-dialog-enter-active,\n    .p-dialog-bottomleft .p-dialog-leave-active,\n    .p-dialog-bottomright .p-dialog-enter-active,\n    .p-dialog-bottomright .p-dialog-leave-active {\n        transition: all 0.3s ease-out;\n    }\n\n    .p-dialog-top .p-dialog-enter-from,\n    .p-dialog-top .p-dialog-leave-to {\n        transform: translate3d(0px, -100%, 0px);\n    }\n\n    .p-dialog-bottom .p-dialog-enter-from,\n    .p-dialog-bottom .p-dialog-leave-to {\n        transform: translate3d(0px, 100%, 0px);\n    }\n\n    .p-dialog-left .p-dialog-enter-from,\n    .p-dialog-left .p-dialog-leave-to,\n    .p-dialog-topleft .p-dialog-enter-from,\n    .p-dialog-topleft .p-dialog-leave-to,\n    .p-dialog-bottomleft .p-dialog-enter-from,\n    .p-dialog-bottomleft .p-dialog-leave-to {\n        transform: translate3d(-100%, 0px, 0px);\n    }\n\n    .p-dialog-right .p-dialog-enter-from,\n    .p-dialog-right .p-dialog-leave-to,\n    .p-dialog-topright .p-dialog-enter-from,\n    .p-dialog-topright .p-dialog-leave-to,\n    .p-dialog-bottomright .p-dialog-enter-from,\n    .p-dialog-bottomright .p-dialog-leave-to {\n        transform: translate3d(100%, 0px, 0px);\n    }\n\n    .p-dialog-left:dir(rtl) .p-dialog-enter-from,\n    .p-dialog-left:dir(rtl) .p-dialog-leave-to,\n    .p-dialog-topleft:dir(rtl) .p-dialog-enter-from,\n    .p-dialog-topleft:dir(rtl) .p-dialog-leave-to,\n    .p-dialog-bottomleft:dir(rtl) .p-dialog-enter-from,\n    .p-dialog-bottomleft:dir(rtl) .p-dialog-leave-to {\n        transform: translate3d(100%, 0px, 0px);\n    }\n\n    .p-dialog-right:dir(rtl) .p-dialog-enter-from,\n    .p-dialog-right:dir(rtl) .p-dialog-leave-to,\n    .p-dialog-topright:dir(rtl) .p-dialog-enter-from,\n    .p-dialog-topright:dir(rtl) .p-dialog-leave-to,\n    .p-dialog-bottomright:dir(rtl) .p-dialog-enter-from,\n    .p-dialog-bottomright:dir(rtl) .p-dialog-leave-to {\n        transform: translate3d(-100%, 0px, 0px);\n    }\n\n    .p-dialog-maximized {\n        width: 100vw !important;\n        height: 100vh !important;\n        top: 0px !important;\n        left: 0px !important;\n        max-height: 100%;\n        height: 100%;\n        border-radius: 0;\n    }\n\n    .p-dialog-maximized .p-dialog-content {\n        flex-grow: 1;\n    }\n\n    .p-dialog .p-resizable-handle {\n        position: absolute;\n        font-size: 0.1px;\n        display: block;\n        cursor: se-resize;\n        width: 12px;\n        height: 12px;\n        right: 1px;\n        bottom: 1px;\n    }\n";
  }
});

// node_modules/primeng/fesm2022/primeng-dialog.mjs
var inlineStyles, classes5, DialogStyle, DialogClasses, DIALOG_INSTANCE, showAnimation, hideAnimation, Dialog, DialogModule;
var init_primeng_dialog = __esm({
  "node_modules/primeng/fesm2022/primeng-dialog.mjs"() {
    "use strict";
    init_primeng_types_dialog();
    init_animations();
    init_common();
    init_common();
    init_core();
    init_core();
    init_dist();
    init_primeng_api();
    init_primeng_basecomponent();
    init_primeng_bind();
    init_primeng_bind();
    init_primeng_button();
    init_primeng_dom();
    init_primeng_focustrap();
    init_primeng_icons();
    init_primeng_utils();
    init_dialog();
    init_primeng_base();
    inlineStyles = {
      mask: ({ instance }) => ({
        position: "fixed",
        height: "100%",
        width: "100%",
        left: 0,
        top: 0,
        display: "flex",
        justifyContent: instance.position === "left" || instance.position === "topleft" || instance.position === "bottomleft" ? "flex-start" : instance.position === "right" || instance.position === "topright" || instance.position === "bottomright" ? "flex-end" : "center",
        alignItems: instance.position === "top" || instance.position === "topleft" || instance.position === "topright" ? "flex-start" : instance.position === "bottom" || instance.position === "bottomleft" || instance.position === "bottomright" ? "flex-end" : "center",
        pointerEvents: instance.modal ? "auto" : "none"
      }),
      root: {
        display: "flex",
        flexDirection: "column",
        pointerEvents: "auto"
      }
    };
    classes5 = {
      mask: ({ instance }) => {
        const positions = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"];
        const pos = positions.find((item) => item === instance.position);
        return ["p-dialog-mask", { "p-overlay-mask p-overlay-mask-enter": instance.modal }, pos ? `p-dialog-${pos}` : ""];
      },
      root: ({ instance }) => [
        "p-dialog p-component",
        {
          "p-dialog-maximized": instance.maximizable && instance.maximized
        }
      ],
      header: "p-dialog-header",
      title: "p-dialog-title",
      resizeHandle: "p-resizable-handle",
      headerActions: "p-dialog-header-actions",
      pcMaximizeButton: "p-dialog-maximize-button",
      pcCloseButton: "p-dialog-close-button",
      content: () => ["p-dialog-content"],
      footer: "p-dialog-footer"
    };
    DialogStyle = class _DialogStyle extends BaseStyle {
      name = "dialog";
      style = style8;
      classes = classes5;
      inlineStyles = inlineStyles;
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _DialogStyle, deps: null, target: FactoryTarget.Injectable });
      static \u0275prov = \u0275\u0275ngDeclareInjectable({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _DialogStyle });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: DialogStyle, decorators: [{
      type: Injectable
    }] });
    (function(DialogClasses2) {
      DialogClasses2["mask"] = "p-dialog-mask";
      DialogClasses2["root"] = "p-dialog";
      DialogClasses2["header"] = "p-dialog-header";
      DialogClasses2["title"] = "p-dialog-title";
      DialogClasses2["headerActions"] = "p-dialog-header-actions";
      DialogClasses2["pcMaximizeButton"] = "p-dialog-maximize-button";
      DialogClasses2["pcCloseButton"] = "p-dialog-close-button";
      DialogClasses2["content"] = "p-dialog-content";
      DialogClasses2["footer"] = "p-dialog-footer";
    })(DialogClasses || (DialogClasses = {}));
    DIALOG_INSTANCE = new InjectionToken("DIALOG_INSTANCE");
    showAnimation = animation([style({ transform: "{{transform}}", opacity: 0 }), animate("{{transition}}")]);
    hideAnimation = animation([animate("{{transition}}", style({ transform: "{{transform}}", opacity: 0 }))]);
    Dialog = class _Dialog extends BaseComponent {
      componentName = "Dialog";
      hostName = "";
      $pcDialog = inject(DIALOG_INSTANCE, { optional: true, skipSelf: true }) ?? void 0;
      bindDirectiveInstance = inject(Bind, { self: true });
      onAfterViewChecked() {
        this.bindDirectiveInstance.setAttrs(this.ptm("host"));
      }
      /**
       * Title text of the dialog.
       * @group Props
       */
      header;
      /**
       * Enables dragging to change the position using header.
       * @group Props
       */
      draggable = true;
      /**
       * Enables resizing of the content.
       * @group Props
       */
      resizable = true;
      /**
       * Style of the content section.
       * @group Props
       */
      contentStyle;
      /**
       * Style class of the content.
       * @group Props
       */
      contentStyleClass;
      /**
       * Defines if background should be blocked when dialog is displayed.
       * @group Props
       */
      modal = false;
      /**
       * Specifies if pressing escape key should hide the dialog.
       * @group Props
       */
      closeOnEscape = true;
      /**
       * Specifies if clicking the modal background should hide the dialog.
       * @group Props
       */
      dismissableMask = false;
      /**
       * When enabled dialog is displayed in RTL direction.
       * @group Props
       */
      rtl = false;
      /**
       * Adds a close icon to the header to hide the dialog.
       * @group Props
       */
      closable = true;
      /**
       * Object literal to define widths per screen size.
       * @group Props
       */
      breakpoints;
      /**
       * Style class of the component.
       * @group Props
       */
      styleClass;
      /**
       * Style class of the mask.
       * @group Props
       */
      maskStyleClass;
      /**
       * Style of the mask.
       * @group Props
       */
      maskStyle;
      /**
       * Whether to show the header or not.
       * @group Props
       */
      showHeader = true;
      /**
       * Whether background scroll should be blocked when dialog is visible.
       * @group Props
       */
      blockScroll = false;
      /**
       * Whether to automatically manage layering.
       * @group Props
       */
      autoZIndex = true;
      /**
       * Base zIndex value to use in layering.
       * @group Props
       */
      baseZIndex = 0;
      /**
       * Minimum value for the left coordinate of dialog in dragging.
       * @group Props
       */
      minX = 0;
      /**
       * Minimum value for the top coordinate of dialog in dragging.
       * @group Props
       */
      minY = 0;
      /**
       * When enabled, first focusable element receives focus on show.
       * @group Props
       */
      focusOnShow = true;
      /**
       * Whether the dialog can be displayed full screen.
       * @group Props
       */
      maximizable = false;
      /**
       * Keeps dialog in the viewport.
       * @group Props
       */
      keepInViewport = true;
      /**
       * When enabled, can only focus on elements inside the dialog.
       * @group Props
       */
      focusTrap = true;
      /**
       * Transition options of the animation.
       * @group Props
       */
      transitionOptions = "150ms cubic-bezier(0, 0, 0.2, 1)";
      /**
       * Name of the close icon.
       * @group Props
       */
      closeIcon;
      /**
       * Defines a string that labels the close button for accessibility.
       * @group Props
       */
      closeAriaLabel;
      /**
       * Index of the close button in tabbing order.
       * @group Props
       */
      closeTabindex = "0";
      /**
       * Name of the minimize icon.
       * @group Props
       */
      minimizeIcon;
      /**
       * Name of the maximize icon.
       * @group Props
       */
      maximizeIcon;
      /**
       * Used to pass all properties of the ButtonProps to the Button component.
       * @group Props
       */
      closeButtonProps = {
        severity: "secondary",
        variant: "text",
        rounded: true
      };
      /**
       * Used to pass all properties of the ButtonProps to the Button component.
       * @group Props
       */
      maximizeButtonProps = {
        severity: "secondary",
        variant: "text",
        rounded: true
      };
      /**
       * Specifies the visibility of the dialog.
       * @group Props
       */
      get visible() {
        return this._visible;
      }
      set visible(value) {
        this._visible = value;
        if (this._visible && !this.maskVisible) {
          this.maskVisible = true;
        }
      }
      /**
       * Inline style of the component.
       * @group Props
       */
      get style() {
        return this._style;
      }
      set style(value) {
        if (value) {
          this._style = __spreadValues({}, value);
          this.originalStyle = value;
        }
      }
      /**
       * Position of the dialog.
       * @group Props
       */
      get position() {
        return this._position;
      }
      set position(value) {
        this._position = value;
        switch (value) {
          case "topleft":
          case "bottomleft":
          case "left":
            this.transformOptions = "translate3d(-100%, 0px, 0px)";
            break;
          case "topright":
          case "bottomright":
          case "right":
            this.transformOptions = "translate3d(100%, 0px, 0px)";
            break;
          case "bottom":
            this.transformOptions = "translate3d(0px, 100%, 0px)";
            break;
          case "top":
            this.transformOptions = "translate3d(0px, -100%, 0px)";
            break;
          default:
            this.transformOptions = "scale(0.7)";
            break;
        }
      }
      /**
       * Role attribute of html element.
       * @group Emits
       */
      role = "dialog";
      /**
       * Target element to attach the overlay, valid values are "body" or a local ng-template variable of another element (note: use binding with brackets for template variables, e.g. [appendTo]="mydiv" for a div element having #mydiv as variable name).
       * @defaultValue 'self'
       * @group Props
       */
      appendTo = input(void 0, ...ngDevMode ? [{ debugName: "appendTo" }] : []);
      /**
       * Callback to invoke when dialog is shown.
       * @group Emits
       */
      onShow = new EventEmitter();
      /**
       * Callback to invoke when dialog is hidden.
       * @group Emits
       */
      onHide = new EventEmitter();
      /**
       * This EventEmitter is used to notify changes in the visibility state of a component.
       * @param {boolean} value - New value.
       * @group Emits
       */
      visibleChange = new EventEmitter();
      /**
       * Callback to invoke when dialog resizing is initiated.
       * @param {MouseEvent} event - Mouse event.
       * @group Emits
       */
      onResizeInit = new EventEmitter();
      /**
       * Callback to invoke when dialog resizing is completed.
       * @param {MouseEvent} event - Mouse event.
       * @group Emits
       */
      onResizeEnd = new EventEmitter();
      /**
       * Callback to invoke when dialog dragging is completed.
       * @param {DragEvent} event - Drag event.
       * @group Emits
       */
      onDragEnd = new EventEmitter();
      /**
       * Callback to invoke when dialog maximized or unmaximized.
       * @group Emits
       */
      onMaximize = new EventEmitter();
      headerViewChild;
      contentViewChild;
      footerViewChild;
      /**
       * Header template.
       * @group Props
       */
      headerTemplate;
      /**
       * Content template.
       * @group Props
       */
      contentTemplate;
      /**
       * Footer template.
       * @group Props
       */
      footerTemplate;
      /**
       * Close icon template.
       * @group Props
       */
      closeIconTemplate;
      /**
       * Maximize icon template.
       * @group Props
       */
      maximizeIconTemplate;
      /**
       * Minimize icon template.
       * @group Props
       */
      minimizeIconTemplate;
      /**
       * Headless template.
       * @group Props
       */
      headlessTemplate;
      _headerTemplate;
      _contentTemplate;
      _footerTemplate;
      _closeiconTemplate;
      _maximizeiconTemplate;
      _minimizeiconTemplate;
      _headlessTemplate;
      $appendTo = computed(() => this.appendTo() || this.config.overlayAppendTo(), ...ngDevMode ? [{ debugName: "$appendTo" }] : []);
      _visible = false;
      maskVisible;
      container;
      wrapper;
      dragging;
      ariaLabelledBy = this.getAriaLabelledBy();
      documentDragListener;
      documentDragEndListener;
      resizing;
      documentResizeListener;
      documentResizeEndListener;
      documentEscapeListener;
      maskClickListener;
      lastPageX;
      lastPageY;
      preventVisibleChangePropagation;
      maximized;
      preMaximizeContentHeight;
      preMaximizeContainerWidth;
      preMaximizeContainerHeight;
      preMaximizePageX;
      preMaximizePageY;
      id = s3("pn_id_");
      _style = {};
      _position = "center";
      originalStyle;
      transformOptions = "scale(0.7)";
      styleElement;
      window;
      _componentStyle = inject(DialogStyle);
      headerT;
      contentT;
      footerT;
      closeIconT;
      maximizeIconT;
      minimizeIconT;
      headlessT;
      zIndexForLayering;
      get maximizeLabel() {
        return this.config.getTranslation(TranslationKeys.ARIA)["maximizeLabel"];
      }
      get minimizeLabel() {
        return this.config.getTranslation(TranslationKeys.ARIA)["minimizeLabel"];
      }
      zone = inject(NgZone);
      get maskClass() {
        const positions = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"];
        const pos = positions.find((item) => item === this.position);
        return {
          "p-dialog-mask": true,
          "p-overlay-mask p-overlay-mask-enter": this.modal || this.dismissableMask,
          [`p-dialog-${pos}`]: pos
        };
      }
      onInit() {
        if (this.breakpoints) {
          this.createStyle();
        }
      }
      templates;
      onAfterContentInit() {
        this.templates?.forEach((item) => {
          switch (item.getType()) {
            case "header":
              this.headerT = item.template;
              break;
            case "content":
              this.contentT = item.template;
              break;
            case "footer":
              this.footerT = item.template;
              break;
            case "closeicon":
              this.closeIconT = item.template;
              break;
            case "maximizeicon":
              this.maximizeIconT = item.template;
              break;
            case "minimizeicon":
              this.minimizeIconT = item.template;
              break;
            case "headless":
              this.headlessT = item.template;
              break;
            default:
              this.contentT = item.template;
              break;
          }
        });
      }
      getAriaLabelledBy() {
        return this.header !== null ? s3("pn_id_") + "_header" : null;
      }
      parseDurationToMilliseconds(durationString) {
        const transitionTimeRegex = /([\d\.]+)(ms|s)\b/g;
        let totalMilliseconds = 0;
        let match;
        while ((match = transitionTimeRegex.exec(durationString)) !== null) {
          const value = parseFloat(match[1]);
          const unit = match[2];
          if (unit === "ms") {
            totalMilliseconds += value;
          } else if (unit === "s") {
            totalMilliseconds += value * 1e3;
          }
        }
        if (totalMilliseconds === 0) {
          return void 0;
        }
        return totalMilliseconds;
      }
      _focus(focusParentElement) {
        if (focusParentElement) {
          const timeoutDuration = this.parseDurationToMilliseconds(this.transitionOptions);
          let _focusableElements = DomHandler.getFocusableElements(focusParentElement);
          if (_focusableElements && _focusableElements.length > 0) {
            this.zone.runOutsideAngular(() => {
              setTimeout(() => _focusableElements[0].focus(), timeoutDuration || 5);
            });
            return true;
          }
        }
        return false;
      }
      focus(focusParentElement = this.contentViewChild?.nativeElement) {
        let focused = this._focus(focusParentElement);
        if (!focused) {
          focused = this._focus(this.footerViewChild?.nativeElement);
          if (!focused) {
            focused = this._focus(this.headerViewChild?.nativeElement);
            if (!focused) {
              this._focus(this.contentViewChild?.nativeElement);
            }
          }
        }
      }
      close(event) {
        this.visibleChange.emit(false);
        event.preventDefault();
      }
      enableModality() {
        if (this.closable && this.dismissableMask) {
          this.maskClickListener = this.renderer.listen(this.wrapper, "mousedown", (event) => {
            if (this.wrapper && this.wrapper.isSameNode(event.target)) {
              this.close(event);
            }
          });
        }
        if (this.modal) {
          blockBodyScroll();
        }
      }
      disableModality() {
        if (this.wrapper) {
          if (this.dismissableMask) {
            this.unbindMaskClickListener();
          }
          const scrollBlockers = document.querySelectorAll(".p-dialog-mask-scrollblocker");
          if (this.modal && scrollBlockers && scrollBlockers.length == 1) {
            unblockBodyScroll();
          }
          if (!this.cd.destroyed) {
            this.cd.detectChanges();
          }
        }
      }
      maximize() {
        this.maximized = !this.maximized;
        if (!this.modal && !this.blockScroll) {
          if (this.maximized) {
            blockBodyScroll();
          } else {
            unblockBodyScroll();
          }
        }
        this.onMaximize.emit({ maximized: this.maximized });
      }
      unbindMaskClickListener() {
        if (this.maskClickListener) {
          this.maskClickListener();
          this.maskClickListener = null;
        }
      }
      moveOnTop() {
        if (this.autoZIndex) {
          zindexutils.set("modal", this.container, this.baseZIndex + this.config.zIndex.modal);
          this.wrapper.style.zIndex = String(parseInt(this.container.style.zIndex, 10) - 1);
        } else {
          this.zIndexForLayering = zindexutils.generateZIndex("modal", (this.baseZIndex ?? 0) + this.config.zIndex.modal);
        }
      }
      createStyle() {
        if (isPlatformBrowser(this.platformId)) {
          if (!this.styleElement) {
            this.styleElement = this.renderer.createElement("style");
            this.styleElement.type = "text/css";
            _t(this.styleElement, "nonce", this.config?.csp()?.nonce);
            this.renderer.appendChild(this.document.head, this.styleElement);
            let innerHTML = "";
            for (let breakpoint in this.breakpoints) {
              innerHTML += `
                        @media screen and (max-width: ${breakpoint}) {
                            .p-dialog[${this.id}]:not(.p-dialog-maximized) {
                                width: ${this.breakpoints[breakpoint]} !important;
                            }
                        }
                    `;
            }
            this.renderer.setProperty(this.styleElement, "innerHTML", innerHTML);
            _t(this.styleElement, "nonce", this.config?.csp()?.nonce);
          }
        }
      }
      initDrag(event) {
        if (R(event.target, "p-dialog-maximize-icon") || R(event.target, "p-dialog-header-close-icon") || R(event.target?.parentElement, "p-dialog-header-icon")) {
          return;
        }
        if (this.draggable) {
          this.dragging = true;
          this.lastPageX = event.pageX;
          this.lastPageY = event.pageY;
          this.container.style.margin = "0";
          W(this.document.body, "p-unselectable-text");
        }
      }
      onDrag(event) {
        if (this.dragging && this.container) {
          const containerWidth = v(this.container);
          const containerHeight = C(this.container);
          const deltaX = event.pageX - this.lastPageX;
          const deltaY = event.pageY - this.lastPageY;
          const offset = this.container.getBoundingClientRect();
          const containerComputedStyle = getComputedStyle(this.container);
          const leftMargin = parseFloat(containerComputedStyle.marginLeft);
          const topMargin = parseFloat(containerComputedStyle.marginTop);
          const leftPos = offset.left + deltaX - leftMargin;
          const topPos = offset.top + deltaY - topMargin;
          const viewport = h();
          this.container.style.position = "fixed";
          if (this.keepInViewport) {
            if (leftPos >= this.minX && leftPos + containerWidth < viewport.width) {
              this._style.left = `${leftPos}px`;
              this.lastPageX = event.pageX;
              this.container.style.left = `${leftPos}px`;
            }
            if (topPos >= this.minY && topPos + containerHeight < viewport.height) {
              this._style.top = `${topPos}px`;
              this.lastPageY = event.pageY;
              this.container.style.top = `${topPos}px`;
            }
          } else {
            this.lastPageX = event.pageX;
            this.container.style.left = `${leftPos}px`;
            this.lastPageY = event.pageY;
            this.container.style.top = `${topPos}px`;
          }
        }
      }
      endDrag(event) {
        if (this.dragging) {
          this.dragging = false;
          P(this.document.body, "p-unselectable-text");
          this.cd.detectChanges();
          this.onDragEnd.emit(event);
        }
      }
      resetPosition() {
        this.container.style.position = "";
        this.container.style.left = "";
        this.container.style.top = "";
        this.container.style.margin = "";
      }
      //backward compatibility
      center() {
        this.resetPosition();
      }
      initResize(event) {
        if (this.resizable) {
          this.resizing = true;
          this.lastPageX = event.pageX;
          this.lastPageY = event.pageY;
          W(this.document.body, "p-unselectable-text");
          this.onResizeInit.emit(event);
        }
      }
      onResize(event) {
        if (this.resizing) {
          let deltaX = event.pageX - this.lastPageX;
          let deltaY = event.pageY - this.lastPageY;
          let containerWidth = v(this.container);
          let containerHeight = C(this.container);
          let contentHeight = C(this.contentViewChild?.nativeElement);
          let newWidth = containerWidth + deltaX;
          let newHeight = containerHeight + deltaY;
          let minWidth = this.container.style.minWidth;
          let minHeight = this.container.style.minHeight;
          let offset = this.container.getBoundingClientRect();
          let viewport = h();
          let hasBeenDragged = !parseInt(this.container.style.top) || !parseInt(this.container.style.left);
          if (hasBeenDragged) {
            newWidth += deltaX;
            newHeight += deltaY;
          }
          if ((!minWidth || newWidth > parseInt(minWidth)) && offset.left + newWidth < viewport.width) {
            this._style.width = newWidth + "px";
            this.container.style.width = this._style.width;
          }
          if ((!minHeight || newHeight > parseInt(minHeight)) && offset.top + newHeight < viewport.height) {
            this.contentViewChild.nativeElement.style.height = contentHeight + newHeight - containerHeight + "px";
            if (this._style.height) {
              this._style.height = newHeight + "px";
              this.container.style.height = this._style.height;
            }
          }
          this.lastPageX = event.pageX;
          this.lastPageY = event.pageY;
        }
      }
      resizeEnd(event) {
        if (this.resizing) {
          this.resizing = false;
          P(this.document.body, "p-unselectable-text");
          this.onResizeEnd.emit(event);
        }
      }
      bindGlobalListeners() {
        if (this.draggable) {
          this.bindDocumentDragListener();
          this.bindDocumentDragEndListener();
        }
        if (this.resizable) {
          this.bindDocumentResizeListeners();
        }
        if (this.closeOnEscape && this.closable) {
          this.bindDocumentEscapeListener();
        }
      }
      unbindGlobalListeners() {
        this.unbindDocumentDragListener();
        this.unbindDocumentDragEndListener();
        this.unbindDocumentResizeListeners();
        this.unbindDocumentEscapeListener();
      }
      bindDocumentDragListener() {
        if (!this.documentDragListener) {
          this.zone.runOutsideAngular(() => {
            this.documentDragListener = this.renderer.listen(this.document.defaultView, "mousemove", this.onDrag.bind(this));
          });
        }
      }
      unbindDocumentDragListener() {
        if (this.documentDragListener) {
          this.documentDragListener();
          this.documentDragListener = null;
        }
      }
      bindDocumentDragEndListener() {
        if (!this.documentDragEndListener) {
          this.zone.runOutsideAngular(() => {
            this.documentDragEndListener = this.renderer.listen(this.document.defaultView, "mouseup", this.endDrag.bind(this));
          });
        }
      }
      unbindDocumentDragEndListener() {
        if (this.documentDragEndListener) {
          this.documentDragEndListener();
          this.documentDragEndListener = null;
        }
      }
      bindDocumentResizeListeners() {
        if (!this.documentResizeListener && !this.documentResizeEndListener) {
          this.zone.runOutsideAngular(() => {
            this.documentResizeListener = this.renderer.listen(this.document.defaultView, "mousemove", this.onResize.bind(this));
            this.documentResizeEndListener = this.renderer.listen(this.document.defaultView, "mouseup", this.resizeEnd.bind(this));
          });
        }
      }
      unbindDocumentResizeListeners() {
        if (this.documentResizeListener && this.documentResizeEndListener) {
          this.documentResizeListener();
          this.documentResizeEndListener();
          this.documentResizeListener = null;
          this.documentResizeEndListener = null;
        }
      }
      bindDocumentEscapeListener() {
        const documentTarget = this.el ? this.el.nativeElement.ownerDocument : "document";
        this.documentEscapeListener = this.renderer.listen(documentTarget, "keydown", (event) => {
          if (event.key == "Escape") {
            const currentZIndex = zindexutils.getCurrent();
            if (parseInt(this.container.style.zIndex) == currentZIndex || this.zIndexForLayering == currentZIndex) {
              this.close(event);
            }
          }
        });
      }
      unbindDocumentEscapeListener() {
        if (this.documentEscapeListener) {
          this.documentEscapeListener();
          this.documentEscapeListener = null;
        }
      }
      appendContainer() {
        if (this.$appendTo() && this.$appendTo() !== "self") {
          if (this.$appendTo() === "body")
            this.renderer.appendChild(this.document.body, this.wrapper);
          else
            ut(this.$appendTo(), this.wrapper);
        }
      }
      restoreAppend() {
        if (this.container && this.$appendTo() !== "self") {
          this.renderer.appendChild(this.el.nativeElement, this.wrapper);
        }
      }
      onAnimationStart(event) {
        switch (event.toState) {
          case "visible":
            this.container = event.element;
            this.wrapper = this.container?.parentElement;
            this.$attrSelector && this.container?.setAttribute(this.$attrSelector, "");
            this.appendContainer();
            this.moveOnTop();
            this.bindGlobalListeners();
            this.container?.setAttribute(this.id, "");
            if (this.modal) {
              this.enableModality();
            }
            if (this.focusOnShow) {
              this.focus();
            }
            break;
          case "void":
            if (this.wrapper && this.modal) {
              W(this.wrapper, "p-overlay-mask-leave");
            }
            break;
        }
      }
      onAnimationEnd(event) {
        switch (event.toState) {
          case "void":
            this.onContainerDestroy();
            this.onHide.emit({});
            this.cd.markForCheck();
            if (this.maskVisible !== this.visible) {
              this.maskVisible = this.visible;
            }
            break;
          case "visible":
            this.onShow.emit({});
            break;
        }
      }
      onContainerDestroy() {
        this.unbindGlobalListeners();
        this.dragging = false;
        this.maskVisible = false;
        if (this.maximized) {
          this.document.body.style.removeProperty("--scrollbar;-width");
          this.maximized = false;
        }
        if (this.modal) {
          this.disableModality();
        }
        if (R(this.document.body, "p-overflow-hidden")) {
          P(this.document.body, "p-overflow-hidden");
        }
        if (this.container && this.autoZIndex) {
          zindexutils.clear(this.container);
        }
        if (this.zIndexForLayering) {
          zindexutils.revertZIndex(this.zIndexForLayering);
        }
        this.container = null;
        this.wrapper = null;
        this._style = this.originalStyle ? __spreadValues({}, this.originalStyle) : {};
      }
      destroyStyle() {
        if (this.styleElement) {
          this.renderer.removeChild(this.document.head, this.styleElement);
          this.styleElement = null;
        }
      }
      onDestroy() {
        if (this.container) {
          this.restoreAppend();
          this.onContainerDestroy();
        }
        this.destroyStyle();
      }
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _Dialog, deps: null, target: FactoryTarget.Component });
      static \u0275cmp = \u0275\u0275ngDeclareComponent({ minVersion: "17.1.0", version: "20.3.24", type: _Dialog, isStandalone: true, selector: "p-dialog", inputs: { hostName: { classPropertyName: "hostName", publicName: "hostName", isSignal: false, isRequired: false, transformFunction: null }, header: { classPropertyName: "header", publicName: "header", isSignal: false, isRequired: false, transformFunction: null }, draggable: { classPropertyName: "draggable", publicName: "draggable", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, resizable: { classPropertyName: "resizable", publicName: "resizable", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, contentStyle: { classPropertyName: "contentStyle", publicName: "contentStyle", isSignal: false, isRequired: false, transformFunction: null }, contentStyleClass: { classPropertyName: "contentStyleClass", publicName: "contentStyleClass", isSignal: false, isRequired: false, transformFunction: null }, modal: { classPropertyName: "modal", publicName: "modal", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, closeOnEscape: { classPropertyName: "closeOnEscape", publicName: "closeOnEscape", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, dismissableMask: { classPropertyName: "dismissableMask", publicName: "dismissableMask", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, rtl: { classPropertyName: "rtl", publicName: "rtl", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, closable: { classPropertyName: "closable", publicName: "closable", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, breakpoints: { classPropertyName: "breakpoints", publicName: "breakpoints", isSignal: false, isRequired: false, transformFunction: null }, styleClass: { classPropertyName: "styleClass", publicName: "styleClass", isSignal: false, isRequired: false, transformFunction: null }, maskStyleClass: { classPropertyName: "maskStyleClass", publicName: "maskStyleClass", isSignal: false, isRequired: false, transformFunction: null }, maskStyle: { classPropertyName: "maskStyle", publicName: "maskStyle", isSignal: false, isRequired: false, transformFunction: null }, showHeader: { classPropertyName: "showHeader", publicName: "showHeader", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, blockScroll: { classPropertyName: "blockScroll", publicName: "blockScroll", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, autoZIndex: { classPropertyName: "autoZIndex", publicName: "autoZIndex", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, baseZIndex: { classPropertyName: "baseZIndex", publicName: "baseZIndex", isSignal: false, isRequired: false, transformFunction: numberAttribute }, minX: { classPropertyName: "minX", publicName: "minX", isSignal: false, isRequired: false, transformFunction: numberAttribute }, minY: { classPropertyName: "minY", publicName: "minY", isSignal: false, isRequired: false, transformFunction: numberAttribute }, focusOnShow: { classPropertyName: "focusOnShow", publicName: "focusOnShow", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, maximizable: { classPropertyName: "maximizable", publicName: "maximizable", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, keepInViewport: { classPropertyName: "keepInViewport", publicName: "keepInViewport", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, focusTrap: { classPropertyName: "focusTrap", publicName: "focusTrap", isSignal: false, isRequired: false, transformFunction: booleanAttribute }, transitionOptions: { classPropertyName: "transitionOptions", publicName: "transitionOptions", isSignal: false, isRequired: false, transformFunction: null }, closeIcon: { classPropertyName: "closeIcon", publicName: "closeIcon", isSignal: false, isRequired: false, transformFunction: null }, closeAriaLabel: { classPropertyName: "closeAriaLabel", publicName: "closeAriaLabel", isSignal: false, isRequired: false, transformFunction: null }, closeTabindex: { classPropertyName: "closeTabindex", publicName: "closeTabindex", isSignal: false, isRequired: false, transformFunction: null }, minimizeIcon: { classPropertyName: "minimizeIcon", publicName: "minimizeIcon", isSignal: false, isRequired: false, transformFunction: null }, maximizeIcon: { classPropertyName: "maximizeIcon", publicName: "maximizeIcon", isSignal: false, isRequired: false, transformFunction: null }, closeButtonProps: { classPropertyName: "closeButtonProps", publicName: "closeButtonProps", isSignal: false, isRequired: false, transformFunction: null }, maximizeButtonProps: { classPropertyName: "maximizeButtonProps", publicName: "maximizeButtonProps", isSignal: false, isRequired: false, transformFunction: null }, visible: { classPropertyName: "visible", publicName: "visible", isSignal: false, isRequired: false, transformFunction: null }, style: { classPropertyName: "style", publicName: "style", isSignal: false, isRequired: false, transformFunction: null }, position: { classPropertyName: "position", publicName: "position", isSignal: false, isRequired: false, transformFunction: null }, role: { classPropertyName: "role", publicName: "role", isSignal: false, isRequired: false, transformFunction: null }, appendTo: { classPropertyName: "appendTo", publicName: "appendTo", isSignal: true, isRequired: false, transformFunction: null }, headerTemplate: { classPropertyName: "headerTemplate", publicName: "content", isSignal: false, isRequired: false, transformFunction: null }, contentTemplate: { classPropertyName: "contentTemplate", publicName: "contentTemplate", isSignal: false, isRequired: false, transformFunction: null }, footerTemplate: { classPropertyName: "footerTemplate", publicName: "footerTemplate", isSignal: false, isRequired: false, transformFunction: null }, closeIconTemplate: { classPropertyName: "closeIconTemplate", publicName: "closeIconTemplate", isSignal: false, isRequired: false, transformFunction: null }, maximizeIconTemplate: { classPropertyName: "maximizeIconTemplate", publicName: "maximizeIconTemplate", isSignal: false, isRequired: false, transformFunction: null }, minimizeIconTemplate: { classPropertyName: "minimizeIconTemplate", publicName: "minimizeIconTemplate", isSignal: false, isRequired: false, transformFunction: null }, headlessTemplate: { classPropertyName: "headlessTemplate", publicName: "headlessTemplate", isSignal: false, isRequired: false, transformFunction: null } }, outputs: { onShow: "onShow", onHide: "onHide", visibleChange: "visibleChange", onResizeInit: "onResizeInit", onResizeEnd: "onResizeEnd", onDragEnd: "onDragEnd", onMaximize: "onMaximize" }, providers: [DialogStyle, { provide: DIALOG_INSTANCE, useExisting: _Dialog }, { provide: PARENT_INSTANCE, useExisting: _Dialog }], queries: [{ propertyName: "_headerTemplate", first: true, predicate: ["header"] }, { propertyName: "_contentTemplate", first: true, predicate: ["content"] }, { propertyName: "_footerTemplate", first: true, predicate: ["footer"] }, { propertyName: "_closeiconTemplate", first: true, predicate: ["closeicon"] }, { propertyName: "_maximizeiconTemplate", first: true, predicate: ["maximizeicon"] }, { propertyName: "_minimizeiconTemplate", first: true, predicate: ["minimizeicon"] }, { propertyName: "_headlessTemplate", first: true, predicate: ["headless"] }, { propertyName: "templates", predicate: PrimeTemplate }], viewQueries: [{ propertyName: "headerViewChild", first: true, predicate: ["titlebar"], descendants: true }, { propertyName: "contentViewChild", first: true, predicate: ["content"], descendants: true }, { propertyName: "footerViewChild", first: true, predicate: ["footer"], descendants: true }], usesInheritance: true, hostDirectives: [{ directive: Bind }], ngImport: core_exports, template: `
        <div *ngIf="maskVisible" [class]="cn(cx('mask'), maskStyleClass)" [style]="sx('mask')" [ngStyle]="maskStyle" [pBind]="ptm('mask')">
            <div
                *ngIf="visible"
                #container
                [class]="cn(cx('root'), styleClass)"
                [style]="sx('root')"
                [ngStyle]="style"
                [pBind]="ptm('root')"
                pFocusTrap
                [pFocusTrapDisabled]="focusTrap === false"
                [@animation]="{
                    value: 'visible',
                    params: { transform: transformOptions, transition: transitionOptions }
                }"
                (@animation.start)="onAnimationStart($event)"
                (@animation.done)="onAnimationEnd($event)"
                [attr.role]="role"
                [attr.aria-labelledby]="ariaLabelledBy"
                [attr.aria-modal]="true"
            >
                <ng-container *ngIf="_headlessTemplate || headlessTemplate || headlessT; else notHeadless">
                    <ng-container *ngTemplateOutlet="_headlessTemplate || headlessTemplate || headlessT"></ng-container>
                </ng-container>

                <ng-template #notHeadless>
                    <div *ngIf="resizable" [class]="cx('resizeHandle')" [pBind]="ptm('resizeHandle')" [style.z-index]="90" (mousedown)="initResize($event)"></div>
                    <div #titlebar [class]="cx('header')" [pBind]="ptm('header')" (mousedown)="initDrag($event)" *ngIf="showHeader">
                        <span [id]="ariaLabelledBy" [class]="cx('title')" [pBind]="ptm('title')" *ngIf="!_headerTemplate && !headerTemplate && !headerT">{{ header }}</span>
                        <ng-container *ngTemplateOutlet="_headerTemplate || headerTemplate || headerT; context: { ariaLabelledBy: ariaLabelledBy }"></ng-container>
                        <div [class]="cx('headerActions')" [pBind]="ptm('headerActions')">
                            <p-button
                                [pt]="ptm('pcMaximizeButton')"
                                *ngIf="maximizable"
                                [styleClass]="cx('pcMaximizeButton')"
                                [ariaLabel]="maximized ? minimizeLabel : maximizeLabel"
                                (onClick)="maximize()"
                                (keydown.enter)="maximize()"
                                [tabindex]="maximizable ? '0' : '-1'"
                                [buttonProps]="maximizeButtonProps"
                            >
                                <ng-template #icon>
                                    <span *ngIf="maximizeIcon && !_maximizeiconTemplate && !_minimizeiconTemplate" [ngClass]="maximized ? minimizeIcon : maximizeIcon"></span>
                                    <ng-container *ngIf="!maximizeIcon && !maximizeButtonProps?.icon">
                                        <svg data-p-icon="window-maximize" *ngIf="!maximized && !_maximizeiconTemplate && !maximizeIconTemplate && !maximizeIconT" />
                                        <svg data-p-icon="window-minimize" *ngIf="maximized && !_minimizeiconTemplate && !minimizeIconTemplate && !minimizeIconT" />
                                    </ng-container>
                                    <ng-container *ngIf="!maximized">
                                        <ng-template *ngTemplateOutlet="_maximizeiconTemplate || maximizeIconTemplate || maximizeIconT"></ng-template>
                                    </ng-container>
                                    <ng-container *ngIf="maximized">
                                        <ng-template *ngTemplateOutlet="_minimizeiconTemplate || minimizeIconTemplate || minimizeIconT"></ng-template>
                                    </ng-container>
                                </ng-template>
                            </p-button>
                            <p-button
                                [pt]="ptm('pcCloseButton')"
                                *ngIf="closable"
                                [styleClass]="cx('pcCloseButton')"
                                [ariaLabel]="closeAriaLabel"
                                (onClick)="close($event)"
                                (keydown.enter)="close($event)"
                                [tabindex]="closeTabindex"
                                [buttonProps]="closeButtonProps"
                            >
                                <ng-template #icon>
                                    <ng-container *ngIf="!_closeiconTemplate && !closeIconTemplate && !closeIconT && !closeButtonProps?.icon">
                                        <span *ngIf="closeIcon" [class]="closeIcon"></span>
                                        <svg data-p-icon="times" *ngIf="!closeIcon" />
                                    </ng-container>
                                    <span *ngIf="_closeiconTemplate || closeIconTemplate || closeIconT">
                                        <ng-template *ngTemplateOutlet="_closeiconTemplate || closeIconTemplate || closeIconT"></ng-template>
                                    </span>
                                </ng-template>
                            </p-button>
                        </div>
                    </div>
                    <div #content [class]="cn(cx('content'), contentStyleClass)" [ngStyle]="contentStyle" [pBind]="ptm('content')">
                        <ng-content></ng-content>
                        <ng-container *ngTemplateOutlet="_contentTemplate || contentTemplate || contentT"></ng-container>
                    </div>
                    <div #footer [class]="cx('footer')" [pBind]="ptm('footer')" *ngIf="_footerTemplate || footerTemplate || footerT">
                        <ng-content select="p-footer"></ng-content>
                        <ng-container *ngTemplateOutlet="_footerTemplate || footerTemplate || footerT"></ng-container>
                    </div>
                </ng-template>
            </div>
        </div>
    `, isInline: true, dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "directive", type: NgIf, selector: "[ngIf]", inputs: ["ngIf", "ngIfThen", "ngIfElse"] }, { kind: "directive", type: NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }, { kind: "directive", type: NgStyle, selector: "[ngStyle]", inputs: ["ngStyle"] }, { kind: "component", type: Button, selector: "p-button", inputs: ["hostName", "type", "badge", "disabled", "raised", "rounded", "text", "plain", "outlined", "link", "tabindex", "size", "variant", "style", "styleClass", "badgeClass", "badgeSeverity", "ariaLabel", "autofocus", "iconPos", "icon", "label", "loading", "loadingIcon", "severity", "buttonProps", "fluid"], outputs: ["onClick", "onFocus", "onBlur"] }, { kind: "directive", type: FocusTrap, selector: "[pFocusTrap]", inputs: ["pFocusTrapDisabled"] }, { kind: "component", type: TimesIcon, selector: '[data-p-icon="times"]' }, { kind: "component", type: WindowMaximizeIcon, selector: '[data-p-icon="window-maximize"]' }, { kind: "component", type: WindowMinimizeIcon, selector: '[data-p-icon="window-minimize"]' }, { kind: "ngmodule", type: SharedModule }, { kind: "directive", type: Bind, selector: "[pBind]", inputs: ["pBind"] }], animations: [trigger("animation", [transition("void => visible", [useAnimation(showAnimation)]), transition("visible => void", [useAnimation(hideAnimation)])])], changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: Dialog, decorators: [{
      type: Component,
      args: [{
        selector: "p-dialog",
        standalone: true,
        imports: [CommonModule, Button, FocusTrap, TimesIcon, WindowMaximizeIcon, WindowMinimizeIcon, SharedModule, Bind],
        template: `
        <div *ngIf="maskVisible" [class]="cn(cx('mask'), maskStyleClass)" [style]="sx('mask')" [ngStyle]="maskStyle" [pBind]="ptm('mask')">
            <div
                *ngIf="visible"
                #container
                [class]="cn(cx('root'), styleClass)"
                [style]="sx('root')"
                [ngStyle]="style"
                [pBind]="ptm('root')"
                pFocusTrap
                [pFocusTrapDisabled]="focusTrap === false"
                [@animation]="{
                    value: 'visible',
                    params: { transform: transformOptions, transition: transitionOptions }
                }"
                (@animation.start)="onAnimationStart($event)"
                (@animation.done)="onAnimationEnd($event)"
                [attr.role]="role"
                [attr.aria-labelledby]="ariaLabelledBy"
                [attr.aria-modal]="true"
            >
                <ng-container *ngIf="_headlessTemplate || headlessTemplate || headlessT; else notHeadless">
                    <ng-container *ngTemplateOutlet="_headlessTemplate || headlessTemplate || headlessT"></ng-container>
                </ng-container>

                <ng-template #notHeadless>
                    <div *ngIf="resizable" [class]="cx('resizeHandle')" [pBind]="ptm('resizeHandle')" [style.z-index]="90" (mousedown)="initResize($event)"></div>
                    <div #titlebar [class]="cx('header')" [pBind]="ptm('header')" (mousedown)="initDrag($event)" *ngIf="showHeader">
                        <span [id]="ariaLabelledBy" [class]="cx('title')" [pBind]="ptm('title')" *ngIf="!_headerTemplate && !headerTemplate && !headerT">{{ header }}</span>
                        <ng-container *ngTemplateOutlet="_headerTemplate || headerTemplate || headerT; context: { ariaLabelledBy: ariaLabelledBy }"></ng-container>
                        <div [class]="cx('headerActions')" [pBind]="ptm('headerActions')">
                            <p-button
                                [pt]="ptm('pcMaximizeButton')"
                                *ngIf="maximizable"
                                [styleClass]="cx('pcMaximizeButton')"
                                [ariaLabel]="maximized ? minimizeLabel : maximizeLabel"
                                (onClick)="maximize()"
                                (keydown.enter)="maximize()"
                                [tabindex]="maximizable ? '0' : '-1'"
                                [buttonProps]="maximizeButtonProps"
                            >
                                <ng-template #icon>
                                    <span *ngIf="maximizeIcon && !_maximizeiconTemplate && !_minimizeiconTemplate" [ngClass]="maximized ? minimizeIcon : maximizeIcon"></span>
                                    <ng-container *ngIf="!maximizeIcon && !maximizeButtonProps?.icon">
                                        <svg data-p-icon="window-maximize" *ngIf="!maximized && !_maximizeiconTemplate && !maximizeIconTemplate && !maximizeIconT" />
                                        <svg data-p-icon="window-minimize" *ngIf="maximized && !_minimizeiconTemplate && !minimizeIconTemplate && !minimizeIconT" />
                                    </ng-container>
                                    <ng-container *ngIf="!maximized">
                                        <ng-template *ngTemplateOutlet="_maximizeiconTemplate || maximizeIconTemplate || maximizeIconT"></ng-template>
                                    </ng-container>
                                    <ng-container *ngIf="maximized">
                                        <ng-template *ngTemplateOutlet="_minimizeiconTemplate || minimizeIconTemplate || minimizeIconT"></ng-template>
                                    </ng-container>
                                </ng-template>
                            </p-button>
                            <p-button
                                [pt]="ptm('pcCloseButton')"
                                *ngIf="closable"
                                [styleClass]="cx('pcCloseButton')"
                                [ariaLabel]="closeAriaLabel"
                                (onClick)="close($event)"
                                (keydown.enter)="close($event)"
                                [tabindex]="closeTabindex"
                                [buttonProps]="closeButtonProps"
                            >
                                <ng-template #icon>
                                    <ng-container *ngIf="!_closeiconTemplate && !closeIconTemplate && !closeIconT && !closeButtonProps?.icon">
                                        <span *ngIf="closeIcon" [class]="closeIcon"></span>
                                        <svg data-p-icon="times" *ngIf="!closeIcon" />
                                    </ng-container>
                                    <span *ngIf="_closeiconTemplate || closeIconTemplate || closeIconT">
                                        <ng-template *ngTemplateOutlet="_closeiconTemplate || closeIconTemplate || closeIconT"></ng-template>
                                    </span>
                                </ng-template>
                            </p-button>
                        </div>
                    </div>
                    <div #content [class]="cn(cx('content'), contentStyleClass)" [ngStyle]="contentStyle" [pBind]="ptm('content')">
                        <ng-content></ng-content>
                        <ng-container *ngTemplateOutlet="_contentTemplate || contentTemplate || contentT"></ng-container>
                    </div>
                    <div #footer [class]="cx('footer')" [pBind]="ptm('footer')" *ngIf="_footerTemplate || footerTemplate || footerT">
                        <ng-content select="p-footer"></ng-content>
                        <ng-container *ngTemplateOutlet="_footerTemplate || footerTemplate || footerT"></ng-container>
                    </div>
                </ng-template>
            </div>
        </div>
    `,
        animations: [trigger("animation", [transition("void => visible", [useAnimation(showAnimation)]), transition("visible => void", [useAnimation(hideAnimation)])])],
        changeDetection: ChangeDetectionStrategy.OnPush,
        encapsulation: ViewEncapsulation.None,
        providers: [DialogStyle, { provide: DIALOG_INSTANCE, useExisting: Dialog }, { provide: PARENT_INSTANCE, useExisting: Dialog }],
        hostDirectives: [Bind]
      }]
    }], propDecorators: { hostName: [{
      type: Input
    }], header: [{
      type: Input
    }], draggable: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], resizable: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], contentStyle: [{
      type: Input
    }], contentStyleClass: [{
      type: Input
    }], modal: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], closeOnEscape: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], dismissableMask: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], rtl: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], closable: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], breakpoints: [{
      type: Input
    }], styleClass: [{
      type: Input
    }], maskStyleClass: [{
      type: Input
    }], maskStyle: [{
      type: Input
    }], showHeader: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], blockScroll: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], autoZIndex: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], baseZIndex: [{
      type: Input,
      args: [{ transform: numberAttribute }]
    }], minX: [{
      type: Input,
      args: [{ transform: numberAttribute }]
    }], minY: [{
      type: Input,
      args: [{ transform: numberAttribute }]
    }], focusOnShow: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], maximizable: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], keepInViewport: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], focusTrap: [{
      type: Input,
      args: [{ transform: booleanAttribute }]
    }], transitionOptions: [{
      type: Input
    }], closeIcon: [{
      type: Input
    }], closeAriaLabel: [{
      type: Input
    }], closeTabindex: [{
      type: Input
    }], minimizeIcon: [{
      type: Input
    }], maximizeIcon: [{
      type: Input
    }], closeButtonProps: [{
      type: Input
    }], maximizeButtonProps: [{
      type: Input
    }], visible: [{
      type: Input
    }], style: [{
      type: Input
    }], position: [{
      type: Input
    }], role: [{
      type: Input
    }], appendTo: [{ type: Input, args: [{ isSignal: true, alias: "appendTo", required: false }] }], onShow: [{
      type: Output
    }], onHide: [{
      type: Output
    }], visibleChange: [{
      type: Output
    }], onResizeInit: [{
      type: Output
    }], onResizeEnd: [{
      type: Output
    }], onDragEnd: [{
      type: Output
    }], onMaximize: [{
      type: Output
    }], headerViewChild: [{
      type: ViewChild,
      args: ["titlebar"]
    }], contentViewChild: [{
      type: ViewChild,
      args: ["content"]
    }], footerViewChild: [{
      type: ViewChild,
      args: ["footer"]
    }], headerTemplate: [{
      type: Input,
      args: ["content"]
    }], contentTemplate: [{
      type: Input
    }], footerTemplate: [{
      type: Input
    }], closeIconTemplate: [{
      type: Input
    }], maximizeIconTemplate: [{
      type: Input
    }], minimizeIconTemplate: [{
      type: Input
    }], headlessTemplate: [{
      type: Input
    }], _headerTemplate: [{
      type: ContentChild,
      args: ["header", { descendants: false }]
    }], _contentTemplate: [{
      type: ContentChild,
      args: ["content", { descendants: false }]
    }], _footerTemplate: [{
      type: ContentChild,
      args: ["footer", { descendants: false }]
    }], _closeiconTemplate: [{
      type: ContentChild,
      args: ["closeicon", { descendants: false }]
    }], _maximizeiconTemplate: [{
      type: ContentChild,
      args: ["maximizeicon", { descendants: false }]
    }], _minimizeiconTemplate: [{
      type: ContentChild,
      args: ["minimizeicon", { descendants: false }]
    }], _headlessTemplate: [{
      type: ContentChild,
      args: ["headless", { descendants: false }]
    }], templates: [{
      type: ContentChildren,
      args: [PrimeTemplate]
    }] } });
    DialogModule = class _DialogModule {
      static \u0275fac = \u0275\u0275ngDeclareFactory({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _DialogModule, deps: [], target: FactoryTarget.NgModule });
      static \u0275mod = \u0275\u0275ngDeclareNgModule({ minVersion: "14.0.0", version: "20.3.24", ngImport: core_exports, type: _DialogModule, imports: [Dialog, SharedModule], exports: [Dialog, SharedModule] });
      static \u0275inj = \u0275\u0275ngDeclareInjector({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: _DialogModule, imports: [Dialog, SharedModule, SharedModule] });
    };
    \u0275\u0275ngDeclareClassMetadata({ minVersion: "12.0.0", version: "20.3.24", ngImport: core_exports, type: DialogModule, decorators: [{
      type: NgModule,
      args: [{
        imports: [Dialog, SharedModule],
        exports: [Dialog, SharedModule]
      }]
    }] });
  }
});

// src/app/services/cloudinary-upload.service.ts
var CloudinaryUploadService;
var init_cloudinary_upload_service = __esm({
  "src/app/services/cloudinary-upload.service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_http();
    init_esm();
    init_environment();
    CloudinaryUploadService = class CloudinaryUploadService2 {
      http;
      uploadUrl = `https://api.cloudinary.com/v1_1/${environment.cloudinary.cloudName}/image/upload`;
      constructor(http) {
        this.http = http;
      }
      uploadImage(file) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", environment.cloudinary.uploadPreset);
        return this.http.post(this.uploadUrl, formData).pipe(map((res) => res.secure_url));
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    CloudinaryUploadService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], CloudinaryUploadService);
  }
});

// src/app/components/dashboard/dashboard.ts
var Dashboard;
var init_dashboard3 = __esm({
  "src/app/components/dashboard/dashboard.ts"() {
    "use strict";
    init_tslib_es6();
    init_dashboard();
    init_dashboard2();
    init_core();
    init_primeng_button();
    init_events_service();
    init_primeng_dialog();
    init_forms();
    init_ngx_toastr();
    init_router();
    init_common();
    init_cloudinary_upload_service();
    Dashboard = class Dashboard2 {
      eventsService;
      toastService;
      uploadService;
      route;
      posterInput;
      activateDashboard = true;
      activeEvents = false;
      activateOrders = false;
      activateLogout = false;
      isMobileMenuOpen = false;
      events = [];
      // Blank form template — reused for both create and edit
      blankForm() {
        return {
          name: "",
          description: "",
          event_date: "",
          venue: "",
          city: "",
          state: "",
          facebook_url: "",
          image_url: "",
          shareurl: "",
          location: "",
          host: "",
          ticket_types: [{ name: "General Admission", price: null, available: null, description: "" }]
        };
      }
      eventForm = this.blankForm();
      // Poster upload state
      posterPreview = null;
      isUploading = false;
      // Modal state
      isCreateModalOpen = false;
      isEditModalOpen = false;
      editingEventId = null;
      // Delete confirm state
      isDeleteConfirmOpen = false;
      deletingEventId = null;
      loading = true;
      isSaving = false;
      showExpiredMessage = false;
      constructor(eventsService, toastService, uploadService, route) {
        this.eventsService = eventsService;
        this.toastService = toastService;
        this.uploadService = uploadService;
        this.route = route;
      }
      get activeEventsCount() {
        return this.events.filter((e) => e.active).length;
      }
      ngOnInit() {
        this.route.queryParams.subscribe((params) => {
          if (params["sessionExpired"]) {
            this.showExpiredMessage = true;
          }
        });
        this.fetchEvents();
      }
      goTo(buttonType) {
        this.isMobileMenuOpen = false;
        switch (buttonType) {
          case "events":
            this.activeEvents = true;
            this.activateDashboard = false;
            this.activateOrders = false;
            this.activateLogout = false;
            break;
          case "orders":
            this.activateOrders = true;
            this.activateDashboard = false;
            this.activeEvents = false;
            this.activateLogout = false;
            break;
          case "logout":
            this.activateLogout = true;
            this.activateDashboard = false;
            this.activeEvents = false;
            this.activateOrders = false;
            break;
          default:
            this.activateDashboard = true;
            this.activateLogout = false;
            this.activateOrders = false;
            this.activeEvents = false;
        }
      }
      toggleMobileMenu() {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
      }
      closeMobileMenu() {
        this.isMobileMenuOpen = false;
      }
      fetchEvents() {
        this.loading = true;
        this.eventsService.getEvents().subscribe({
          next: (res) => {
            this.events = res;
            this.loading = false;
            this.isSaving = false;
          },
          error: (err) => {
            this.loading = false;
            this.toastService.error(err.error?.message || "Failed to load events");
            this.isSaving = false;
          }
        });
      }
      // ─── Create ───────────────────────────────────────────────
      openCreateModal() {
        this.eventForm = this.blankForm();
        this.resetPoster();
        this.editingEventId = null;
        this.isCreateModalOpen = true;
      }
      closeCreateModal() {
        this.isSaving = false;
      }
      saveEvent() {
        if (!this.eventForm.name || !this.eventForm.event_date) {
          this.toastService.error("Event name and date are required");
          return;
        }
        if (this.isUploading) {
          this.toastService.error("Please wait for the poster to finish uploading");
          return;
        }
        this.isSaving = true;
        this.eventsService.createEvent(this.eventForm).subscribe({
          next: () => {
            this.isSaving = false;
            this.toastService.success("Event created successfully");
            this.closeCreateModal();
            this.fetchEvents();
          },
          error: (err) => {
            this.toastService.error(err.error?.message || "Failed to create event");
            this.isSaving = false;
          }
        });
      }
      // ─── Edit ─────────────────────────────────────────────────
      openEditModal(event) {
        this.editingEventId = event.id;
        this.eventForm = {
          name: event.name,
          description: event.description,
          event_date: event.event_date,
          venue: event.venue,
          city: event.city,
          state: event.state,
          facebook_url: event.facebook_url,
          image_url: event.image_url,
          location: event.location,
          shareurl: event.shareurl,
          host: event.host,
          ticket_types: event.ticket_types.map((t2) => ({
            name: t2.name,
            price: t2.price,
            available: t2.available,
            description: t2.description
          }))
        };
        this.posterPreview = event.image_url || null;
        this.isEditModalOpen = true;
      }
      closeEditModal() {
        this.isEditModalOpen = false;
        this.editingEventId = null;
        this.resetPoster();
      }
      updateEvent() {
        if (!this.editingEventId)
          return;
        if (this.isUploading) {
          this.toastService.error("Please wait for the poster to finish uploading");
          return;
        }
        this.isSaving = true;
        this.eventsService.updateEvent(this.editingEventId, this.eventForm).subscribe({
          next: () => {
            this.toastService.success("Event updated successfully");
            this.closeEditModal();
            this.fetchEvents();
            this.isSaving = false;
          },
          error: (err) => {
            this.toastService.error(err.error?.message || "Failed to update event");
            this.isSaving = false;
          }
        });
      }
      // ─── Toggle active status ─────────────────────────────────
      toggleActive(event) {
        this.eventsService.updateEvent(event.id, { active: !event.active }).subscribe({
          next: () => {
            event.active = !event.active;
            this.toastService.success(`Event ${event.active ? "activated" : "deactivated"}`);
          },
          error: (err) => {
            this.toastService.error(err.error?.message || "Failed to update status");
          }
        });
      }
      // ─── Delete ───────────────────────────────────────────────
      confirmDelete(id) {
        this.deletingEventId = id;
        this.isDeleteConfirmOpen = true;
      }
      cancelDelete() {
        this.isDeleteConfirmOpen = false;
        this.deletingEventId = null;
      }
      deleteEvent() {
        if (!this.deletingEventId)
          return;
        this.eventsService.deleteEvent(this.deletingEventId).subscribe({
          next: () => {
            this.toastService.success("Event deleted");
            this.cancelDelete();
            this.fetchEvents();
          },
          error: (err) => {
            this.toastService.error(err.error?.message || "Failed to delete event");
            this.cancelDelete();
          }
        });
      }
      // ─── Ticket tiers ─────────────────────────────────────────
      addTicketTier() {
        this.eventForm.ticket_types.push({ name: "", price: null, available: null, description: "" });
      }
      removeTicketTier(index) {
        if (this.eventForm.ticket_types.length > 1) {
          this.eventForm.ticket_types.splice(index, 1);
        }
      }
      // ─── Poster upload ────────────────────────────────────────
      onPosterSelected(event) {
        const input2 = event.target;
        const file = input2.files?.[0];
        if (!file)
          return;
        if (!file.type.startsWith("image/")) {
          this.toastService.error("Please select an image file");
          return;
        }
        if (file.size > 5 * 1024 * 1024) {
          this.toastService.error("Image must be smaller than 5MB");
          return;
        }
        const reader = new FileReader();
        reader.onload = (e) => {
          this.posterPreview = e.target?.result;
        };
        reader.readAsDataURL(file);
        this.isUploading = true;
        this.uploadService.uploadImage(file).subscribe({
          next: (url) => {
            this.eventForm.image_url = url;
            this.isUploading = false;
            this.toastService.success("Poster uploaded");
          },
          error: () => {
            this.isUploading = false;
            this.posterPreview = null;
            this.toastService.error("Upload failed, please try again");
          }
        });
      }
      removePoster() {
        this.posterPreview = null;
        this.eventForm.image_url = "";
        if (this.posterInput?.nativeElement) {
          this.posterInput.nativeElement.value = "";
        }
      }
      resetPoster() {
        this.posterPreview = null;
        this.isUploading = false;
        if (this.posterInput?.nativeElement) {
          this.posterInput.nativeElement.value = "";
        }
      }
      static ctorParameters = () => [
        { type: EventsService },
        { type: ToastrService },
        { type: CloudinaryUploadService },
        { type: ActivatedRoute }
      ];
      static propDecorators = {
        posterInput: [{ type: ViewChild, args: ["posterInput"] }]
      };
    };
    Dashboard = __decorate([
      Component({
        selector: "app-dashboard",
        imports: [CommonModule, NgTemplateOutlet, ButtonModule, DatePipe, DialogModule, ReactiveFormsModule, FormsModule],
        template: dashboard_default,
        styles: [dashboard_default2]
      })
    ], Dashboard);
  }
});

// src/app/components/dashboard/dashboard.spec.ts
var require_dashboard_spec = __commonJS({
  "src/app/components/dashboard/dashboard.spec.ts"(exports) {
    init_core();
    init_testing();
    init_http();
    init_testing2();
    init_router();
    init_ngx_toastr();
    init_animations2();
    init_dashboard3();
    describe("Dashboard", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [Dashboard],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideRouter([]),
            provideAnimations(),
            provideToastr()
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(Dashboard);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_dashboard_spec();
//# sourceMappingURL=spec-dashboard.spec.js.map
