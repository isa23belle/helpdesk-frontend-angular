// src/app/components/nav/nav.component.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service'; // Ajuste o caminho

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent {

  constructor(
    private router: Router, 
    private authService: AuthService // Injeta o AuthService
  ) { }

  logout(): void {
    // Chama o método que limpa o token
    this.authService.logout(); 
    // Redireciona o usuário para a tela de login
    this.router.navigate(['login']); 
  }
}