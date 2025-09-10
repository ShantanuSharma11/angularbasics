// import { Component, Inject, PLATFORM_ID } from '@angular/core';
// import { isPlatformBrowser, CommonModule } from '@angular/common';
// import { Router, RouterLink } from '@angular/router';

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {Router} from '@angular/router'
@Component({
  selector: 'app-navbar',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  
// constructor(
//     private router: Router,
//     @Inject(PLATFORM_ID) private platformId: Object
//   ) {}

//   logout(event?: Event) {
//     // avoid default anchor behavior if present
//     if (event) {
//       event.preventDefault();
//       event.stopPropagation();
//     }

//     // only touch localStorage in browser (avoid SSR errors)
//     if (isPlatformBrowser(this.platformId)) {
//       localStorage.removeItem('isLoggedIn');
//       console.log('logged out: isLoggedIn removed');
//     }

//     // navigate to login
//     this.router.navigate(['/login']);
  // }



  constructor(private router: Router) {}

  logout() {
    // clear login state
    localStorage.removeItem('isLoggedIn');
    
    // navigate to login page
    console.log("logout is working properly")
    this.router.navigate(['/login']);
  }
}
