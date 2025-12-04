import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  canActivate(): boolean {
    if (this.authService.isAuthenticated()) {
      // Se estiver autenticado (tem token válido), permite o acesso
      return true;
    }

    // Se NÃO estiver autenticado, exibe um erro e redireciona para o login (Critério 3 e 4)
    this.toastr.error('Acesso negado! Faça o login para prosseguir.', 'Erro');
    this.router.navigate(['login']);
    return false;
  }
}