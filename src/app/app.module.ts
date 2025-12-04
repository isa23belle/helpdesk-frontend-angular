import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// ********* MÓDULOS DE COMUNICAÇÃO *********
import { HttpClientModule } from '@angular/common/http'; 
import { AuthInterceptorProvider } from './interceptors/auth.interceptor'; // Para anexar o JWT (Critério 4)

// ********* MÓDULOS DE FORMULÁRIO *********
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 

// ********* MÓDULOS DE UX/FEEDBACK *********
import { ToastrModule } from 'ngx-toastr';

// ********* MÓDULOS DO ANGULAR MATERIAL *********
import { MatToolbarModule } from '@angular/material/toolbar'; 
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table'; // NOVO: Para Listagem de Técnicos (CRUD)
import { MatPaginatorModule } from '@angular/material/paginator'; // NOVO: Para Listagem de Técnicos (CRUD)
import { MatSelectModule } from '@angular/material/select'; // NOVO: Para Formulários (Criação/Edição)
import { MatCheckboxModule } from '@angular/material/checkbox'; // NOVO: Para Perfis (Criação/Edição)


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Importa os componentes criados
import { NavComponent } from './components/nav/nav.component'; 
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component'; 
import { TecnicoListComponent } from './components/tecnico/tecnico-list/tecnico-list.component';
import { TecnicoCreateComponent } from './components/tecnico/tecnico-create/tecnico-create.component';
import { TecnicoUpdateComponent } from './components/tecnico/tecnico-update/tecnico-update.component';
import { TecnicoDeleteComponent } from './components/tecnico/tecnico-delete/tecnico-delete.component';
import { ListComponent } from './components/tecnico/list/list.component';
import { CreateComponent } from './components/tecnico/create/create.component';
import { UpdateComponent } from './components/tecnico/update/update.component';


@NgModule({
  declarations: [
    AppComponent,
    // ********* DECLARAÇÕES *********
    NavComponent, 
    HomeComponent, 
    LoginComponent,
    TecnicoListComponent, 
    TecnicoCreateComponent,
    TecnicoUpdateComponent,
    TecnicoDeleteComponent,
    ListComponent,
    CreateComponent,
    UpdateComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    
    // ********* MÓDULOS DE COMUNICAÇÃO E UX *********
    HttpClientModule, // Necessário para AuthService e TecnicoService
    ToastrModule.forRoot({
      timeOut: 4000,
      closeButton: true,
      progressBar: true
    }),

    // ********* MÓDULOS DE FORMULÁRIO *********
    FormsModule,
    ReactiveFormsModule,

    // ********* MÓDULOS DO MATERIAL (Layout e CRUD) *********
    MatToolbarModule,
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    
    // Módulos CRUD
    MatTableModule, 
    MatPaginatorModule,
    MatSelectModule,
    MatCheckboxModule
  ],
  providers: [
    // Registra o Interceptor para segurança (Critério 4)
    AuthInterceptorProvider 
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }