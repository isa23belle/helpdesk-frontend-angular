import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Tecnico } from 'src/app/models/tecnico';
import { TecnicoService } from 'src/app/services/tecnico.service';

@Component({
  selector: 'app-tecnico-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class TecnicoUpdateComponent implements OnInit {

  tecnico: Tecnico = {
    id: 0,
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfis: [],
    dataCriacao: ''
  }

  // Definição dos FormControl para validação
  nome = new FormControl(null, Validators.required);
  cpf = new FormControl(null, Validators.required);
  email = new FormControl(null, [Validators.email, Validators.required]);
  senha = new FormControl(null, Validators.required);
  
  constructor(
    private service: TecnicoService,
    private toast: ToastrService,
    private router: Router,
    private route: ActivatedRoute // Para ler o ID da URL
  ) { }

  ngOnInit(): void { 
    // 1. Pega o ID da URL (necessário para a rota de edição)
    const idParam = this.route.snapshot.paramMap.get('id');
    this.tecnico.id = idParam ? +idParam : 0; // Converte para número

    // 2. Chama a função para carregar os dados
    if (this.tecnico.id) {
        this.findById();
    }
  }

  // Busca o técnico pelo ID (Critério 2)
  findById(): void {
    this.service.findById(this.tecnico.id).subscribe(resposta => {
      this.tecnico = resposta;
    })
  }

  // 1. Método para atualizar o técnico (Critério 2)
  update(): void {
    this.service.update(this.tecnico).subscribe(
      () => {
        this.toast.success('Técnico atualizado com sucesso!', 'Sucesso');
        this.router.navigate(['tecnicos']);
      },
      (ex) => {
        // Tratamento de erros (Critério 3)
        this.toast.error(ex.error.message);
      }
    )
  }

  // 2. Validação dos campos do formulário (Critério 2 e 3)
  validaCampos(): boolean {
    // A validação de senha é removida na edição se o campo estiver vazio
    if (this.tecnico.senha == '') {
        return this.nome.valid && this.cpf.valid && this.email.valid;
    }
    return this.nome.valid && this.cpf.valid && this.email.valid && this.senha.valid;
  }
}