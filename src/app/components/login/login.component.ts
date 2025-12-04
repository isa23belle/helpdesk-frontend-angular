import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router'; 
import { ToastrService } from 'ngx-toastr';

import { Credenciais } from 'src/app/models/credenciais';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  // Modelo de dados que será ligado ao formulário no HTML
  creds: Credenciais = {
    email: '',
    senha: ''
  };

  // FormControl e Validators para validação (Critério 2 e 3)
  email = new FormControl(null, Validators.email);
  senha = new FormControl(null, Validators.required);

  constructor(
    // Injeção dos serviços necessários (Critério 3 e 4)
    private toast: ToastrService, 
    private service: AuthService, 
    private router: Router
  ) { }

  ngOnInit(): void { 
    // Verifica se o usuário já está autenticado e redireciona para 'home'
    if (this.service.isAuthenticated()) {
        this.router.navigate(['home']);
    }
  }

  // Função que envia o formulário (Implementação de Autenticação - Critério 4)
  logar() {
    this.service.authenticate(this.creds).subscribe(
      (resposta) => {
        // SUCESSO: Pega o token do header, salva e redireciona (Critério 3 e 4)
        this.service.successfulLogin(resposta.headers.get('Authorization')!); 
        this.toast.success('Login realizado com sucesso!', 'Sucesso');
        this.router.navigate(['home']); 
      },
      (error) => {
        // ERRO: Exibe mensagem de falha (Critério 3)
        this.toast.error('Usuário e/ou senha inválidos!', 'Falha na Autenticação');
      }
    );
  }

  // Validação dos dados nos formulários (Critério 2 e 3)
  // Usado para habilitar/desabilitar o botão de Login
  validaCampos(): boolean {
    return this.email.valid && this.senha.valid;
  }
}