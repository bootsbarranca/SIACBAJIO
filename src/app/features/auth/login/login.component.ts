import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async onLogin() {
    if (!this.email || !this.password) {
      this.error = 'Por favor completa todos los campos';
      return;
    }

    this.loading = true;
    this.error = '';

    try {
      const { error } = await this.authService.signIn(this.email, this.password);
      
      if (error) {
        this.error = 'Credenciales inválidas';
      } else {
        this.router.navigate(['/dashboard']);
      }
    } catch (err) {
      this.error = 'Error de conexión. Intenta nuevamente.';
    } finally {
      this.loading = false;
    }
  }
}