import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {
  loginData = { email: '', password: '' };
  message = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSubmit(form: any) {
    if (form.valid) {
      this.authService.login(this.loginData).subscribe({
        next: (response) => {
          this.message = response.message;
          this.router.navigate(['/resume']);
        },
        error: (err) => {
          this.message = err.error.message;
        },
      });
    }
  }
}
