import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  constructor(private router: Router) {}
onSubmit(formData: any) {
  console.log('Login data:', formData);

  // Example: Validate with API
  if (formData.username =='shantanu' && formData.password == 123) {
    // Save login info (you can use localStorage OR sessionStorage)
    localStorage.setItem('isLoggedIn', 'true');

    // Redirect to dashboard/home
    window.location.href = '/home';
  } else {
    alert('Invalid credentials');
  }
}
}
