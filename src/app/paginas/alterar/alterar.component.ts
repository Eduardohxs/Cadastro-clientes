import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../servicos/cliente.service';
import { Cliente } from '../../modelos/cliente.model';

@Component({
  selector: 'app-alterar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './alterar.component.html',
  styleUrl: './alterar.component.css'
})
export class AlterarComponent implements OnInit {
  cliente: Cliente = this.getEmptyCliente();
  id: number | null = null;
  modoEdicao = false;
  carregando = false;
  salvo = false;
  erro = '';

  constructor(
    private clienteService: ClienteService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.modoEdicao = true;
      this.carregarCliente();
    }
  }

  getEmptyCliente(): Cliente {
    return {
      nome: '',
      email: '',
      telefone: '',
      cpf: '',
      endereco: '',
      cidade: '',
      estado: '',
      cep: '',
      dataNascimento: '',
      observacoes: '',
      status: 'ativo',
      dataCadastro: new Date().toISOString().split('T')[0]
    };
  }

  carregarCliente(): void {
    if (!this.id) return;
    
    this.carregando = true;
    this.clienteService.getCliente(this.id).subscribe({
      next: (dados) => {
        this.cliente = dados;
        this.carregando = false;
      },
      error: (err) => {
        this.erro = 'Erro ao carregar cliente';
        this.carregando = false;
        console.error(err);
      }
    });
  }

  salvar(): void {
    this.erro = '';
    this.salvo = false;

    if (!this.validarCampos()) {
      return;
    }

    this.carregando = true;

    if (this.modoEdicao && this.id) {
      this.clienteService.atualizarCliente(this.id, this.cliente).subscribe({
        next: () => {
          this.salvo = true;
          this.carregando = false;
          setTimeout(() => {
            this.router.navigate(['/listar']);
          }, 1500);
        },
        error: (err) => {
          this.erro = 'Erro ao salvar cliente';
          this.carregando = false;
          console.error(err);
        }
      });
    } else {
      this.clienteService.criarCliente(this.cliente).subscribe({
        next: () => {
          this.salvo = true;
          this.carregando = false;
          setTimeout(() => {
            this.router.navigate(['/listar']);
          }, 1500);
        },
        error: (err) => {
          this.erro = 'Erro ao criar cliente';
          this.carregando = false;
          console.error(err);
        }
      });
    }
  }

  validarCampos(): boolean {
    if (!this.cliente.nome.trim()) {
      this.erro = 'Nome é obrigatório';
      return false;
    }
    if (!this.cliente.email.trim()) {
      this.erro = 'Email é obrigatório';
      return false;
    }
    if (!this.cliente.cpf.trim()) {
      this.erro = 'CPF é obrigatório';
      return false;
    }
    return true;
  }

  cancelar(): void {
    this.router.navigate(['/listar']);
  }
}

