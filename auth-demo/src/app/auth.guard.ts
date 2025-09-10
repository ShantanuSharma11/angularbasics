import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  canActivate(): boolean {
    // Check only if running in browser
    if (isPlatformBrowser(this.platformId)) {
      const isLoggedIn = this.getLocalStorageItem('isLoggedIn') === 'true';

      if (isLoggedIn) {
        // ✅ User logged in, allow access
        return true;
      } else {
        // ❌ Not logged in, redirect to login
        this.router.navigate(['/login']);
        return false;
      }
    }

    // SSR / server-side render: default deny
    return true;
  }

  // Safe localStorage access
  private getLocalStorageItem(key: string): string | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem(key);
    }
    return null;
  }
}
