// src/app/app.component.ts

import { Component, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { Router } from '@angular/router'; // Importar Router
import { AuthService } from './services/auth.service'; // Importar AuthService

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  // Para controlar a barra lateral (se o #drawer foi usado no HTML)
  @ViewChild('drawer') drawer!: MatSidenav;

  // Injetar o AuthService e o Router
  constructor(private authService: AuthService, private router: Router) {}

  // Implementação do método de logout
  logout() {
    this.authService.logout(); // Limpa o token JWT
    this.router.navigate(['/login']); // Redireciona para a tela de login
  }
}