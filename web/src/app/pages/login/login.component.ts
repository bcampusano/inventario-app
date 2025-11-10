import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  template: `
  <div class="container">
    <div class="card login-card">
      <h2>Inventario</h2>
      <form (ngSubmit)="submit()" style="display:flex;flex-direction:column;gap:12px;">
        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput [(ngModel)]="email" name="email" required>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Password</mat-label>
          <input matInput [type]="hide?'password':'text'" [(ngModel)]="password" name="password" required>
          <button mat-icon-button matSuffix type="button" (click)="hide=!hide">
            <mat-icon fontSet="material-icons-outlined" [fontIcon]="hide?'visibility_off':'visibility'"></mat-icon>
          </button>
        </mat-form-field>
        <button mat-raised-button color="primary">Entrar</button>
      </form>
      <p style="opacity:.7;margin-top:8px">admin&#64;demo.com / admin123</p>
    </div>
  </div>
  `
})
export class LoginComponent {
  email = 'admin@demo.com';
  password = 'admin123';
  hide = true;
  api = 'http://localhost:3000';
  constructor(private http: HttpClient, private auth: AuthService, private router: Router) {}
  submit() {
    this.http.post<{token:string}>(`${this.api}/auth/login`, { email: this.email, password: this.password })
      .subscribe({
        next: (r) => { this.auth.login(r.token); this.router.navigateByUrl('/products'); },
        error: () => alert('Credenciales inválidas')
      });
  }
}
