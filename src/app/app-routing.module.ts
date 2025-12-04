import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// 1. Componentes (Ajuste o caminho se sua pasta 'components' tiver outro nome)
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
// Importe outros componentes que você irá criar
// import { TecnicoListComponent } from './components/tecnico/tecnico-list/tecnico-list.component'; 

// 2. O Guard (Ajuste o caminho se a pasta 'core' for diferente)
import { AuthGuard } from './core/auth/auth.guard'; 

const routes: Routes = [
  // Rota Padrão: Redireciona para o login se o usuário tentar acessar a URL base
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  
  // Rota de Login (Não é protegida pelo Guard)
  { path: 'login', component: LoginComponent },
  
  // Rota Home (Página pós-login) - PROTEGIDA PELO GUARD
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] }, 

  // Rotas Futuras PROTEGIDAS (Critério 4: Proteção de Rotas)
  // { path: 'tecnicos', component: TecnicoListComponent, canActivate: [AuthGuard] },
  
  // Rota Curinga: Se nenhuma rota for encontrada, redireciona para a Home
  { path: '**', redirectTo: 'home' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }