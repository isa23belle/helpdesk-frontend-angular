import { Component, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { Router } from '@angular/router'; 

// ⬅️ Caminho de importação do serviço (Verifique se a sua pasta é exatamente './services/')
import { AuthService } from './services/auth.service'; 

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Helpdesk';

  // Referência ao Sidenav no HTML (#drawer)
  @ViewChild('drawer') drawer!: MatSidenav;

  // ⬅️ Injeção do AuthService e Router no construtor
  constructor(
    private authService: AuthService, 
    private router: Router
  ) {}

  // Implementação do método de logout (chamado na Toolbar e no Nav)
  logout() {
    this.authService.logout(); // Limpa o token JWT
    this.router.navigate(['/login']); // Redireciona para a tela de login
  }
}