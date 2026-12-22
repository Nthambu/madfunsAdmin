// This file is the entry point for Karma tests.
// Zone.js is intentionally NOT imported here because the app uses
// provideZonelessChangeDetection(). Importing zone.js would conflict
// with the zoneless setup and trigger NG0908.

import { getTestBed } from '@angular/core/testing';
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from '@angular/platform-browser/testing';

getTestBed().initTestEnvironment(
  BrowserTestingModule,
  platformBrowserTesting(),
);
