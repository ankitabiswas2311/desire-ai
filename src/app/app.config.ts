import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';

// No routing providers here
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
  ],
};