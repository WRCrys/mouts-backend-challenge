import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideIcons } from '@ng-icons/core';
import {
  lucideEye,
  lucideEyeOff,
  lucideLock,
  lucideMail,
  lucideLogIn,
  lucideUser,
  lucideStore,
  lucideShieldCheck,
  lucideTrendingUp,
  lucideChevronLeft,
  lucideChevronRight,
  lucidePlus,
  lucideTrash2,
  lucidePencil,
  lucideXCircle,
  lucideCheckCircle,
  lucideBuilding2,
  lucidePackage,
  lucideCode,
  lucideLogOut
} from '@ng-icons/lucide';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { API_URL } from './core/tokens/api-url.token';
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: API_URL, useValue: environment.apiUrl },
    provideIcons({
      lucideEye,
      lucideEyeOff,
      lucideLock,
      lucideMail,
      lucideLogIn,
      lucideUser,
      lucideStore,
      lucideShieldCheck,
      lucideTrendingUp,
      lucideChevronLeft,
      lucideChevronRight,
      lucidePlus,
      lucideTrash2,
      lucidePencil,
      lucideXCircle,
      lucideCheckCircle,
      lucideBuilding2,
      lucidePackage,
      lucideCode,
      lucideLogOut
    }),
  ],
};
