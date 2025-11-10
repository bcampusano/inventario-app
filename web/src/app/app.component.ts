import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="app-shell">
      <mat-toolbar class="app-toolbar" color="primary">
        <div class="brand">
          <mat-icon>inventory_2</mat-icon>
          <div>
            <p class="brand-title">Inventario Pro</p>
            <p class="brand-subtitle">Dashboard de control</p>
          </div>
        </div>

        <nav class="nav-links" *ngIf="auth.isLogged">
          <a mat-button routerLink="/products" routerLinkActive="active">Productos</a>
          <a mat-button routerLink="/branches" routerLinkActive="active">Sucursales</a>
          <a mat-button routerLink="/stock" routerLinkActive="active">Stock</a>
        </nav>

        <div class="toolbar-actions">
          <div class="user-pill" *ngIf="auth.user as user">
            <mat-icon>verified_user</mat-icon>
            <span>{{ user.email || user.name || user.sub }}</span>
          </div>
          <button mat-stroked-button color="accent" *ngIf="auth.isLogged" (click)="logout()">
            <mat-icon>logout</mat-icon>
            Salir
          </button>
        </div>
      </mat-toolbar>

      <main class="app-main">
        <section class="page-shell mat-elevation-z2">
          <router-outlet></router-outlet>
        </section>
      </main>
    </div>
  `
})
export class AppComponent {
  constructor(public auth: AuthService, private router: Router) {}

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
