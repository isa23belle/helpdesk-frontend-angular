import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_CONFIG } from '../config/api-config';
import { Credenciais } from '../models/credenciais';
import { JwtHelperService } from '@auth0/angular-jwt'; 

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Instancia o serviço auxiliar de JWT para gerenciar o token
  jwtService: JwtHelperService = new JwtHelperService();

  constructor(private http: HttpClient) { }

  // 1. Envia as credenciais para o endpoint de login no Backend
  authenticate(creds: Credenciais) {
    return this.http.post(`${API_CONFIG.baseUrl}/login`, creds, {
      observe: 'response', // Necessário para ler o Header 'Authorization'
      responseType: 'text' // O token JWT é retornado como texto (string)
    });
  }

  // 2. Salva o token no Local Storage após login bem-sucedido (Critério 4)
  successfulLogin(authToken: string) {
    // A substring(7) remove o prefixo "Bearer " que o Spring Security envia
    localStorage.setItem('token', authToken.substring(7)); 
  }

  // 3. Verifica se o token existe e não está expirado (Critério 4)
  isAuthenticated(): boolean {
    let token = localStorage.getItem('token');
    if (token != null) {
      // Retorna true se o token existe e não está expirado
      return !this.jwtService.isTokenExpired(token);
    }
    return false;
  }
}