import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ClienteService } from '../../servicos/cliente.service';
import { Cliente } from '../../modelos/cliente.model';

@Component({
  selector: 'app-listar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './listar.component.html',
  styleUrl: './listar.component.css'
})
export class ListarComponent implements OnInit {
  clientes: Cliente[] = [];
  clientesFiltrados: Cliente[] = [];
  carregando = true;
  erro = '';

  // Paginação
  paginaAtual = 1;
  itensPorPagina = 10;
  totalPaginas = 0;

  // Sort
  sortColuna = 'nome';
  sortDirecao = 1; // 1 asc, -1 desc

  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarClientes();
  }

  carregarClientes(): void {
    this.clienteService.getClientes().subscribe({
      next: (dados) => {
        this.clientes = dados;
        this.aplicarSort();
        this.totalPaginas = Math.ceil(this.clientesFiltrados.length / this.itensPorPagina);
        this.carregando = false;
      },
      error: (err) => {
        this.erro = 'Erro ao carregar clientes. Verifique se o servidor está rodando.';
        this.carregando = false;
        console.error(err);
      }
    });
  }

  aplicarSort(): void {
    this.clientesFiltrados = [...this.clientes].sort((a, b) => {
      let valA = (a[this.sortColuna as keyof Cliente] as string || '').toString().toLowerCase();
      let valB = (b[this.sortColuna as keyof Cliente] as string || '').toString().toLowerCase();
      
      if (this.sortColuna === 'status') {
        valA = a.status === 'ativo' ? '0' : '1';
        valB = b.status === 'ativo' ? '0' : '1';
      }
      
      if (valA < valB) return -1 * this.sortDirecao;
      if (valA > valB) return 1 * this.sortDirecao;
      return 0;
    });
  }

  ordenar(coluna: string): void {
    if (this.sortColuna === coluna) {
      this.sortDirecao *= -1;
    } else {
      this.sortColuna = coluna;
      this.sortDirecao = 1;
    }
    this.aplicarSort();
  }

  get clientesPaginados(): Cliente[] {
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    return this.clientesFiltrados.slice(inicio, inicio + this.itensPorPagina);
  }

  irParaPagina(pagina: number): void {
    if (pagina >= 1 && pagina <= this.totalPaginas) {
      this.paginaAtual = pagina;
    }
  }

  paginaAnterior(): void {
    if (this.paginaAtual > 1) this.paginaAtual--;
  }

  proximaPagina(): void {
    if (this.paginaAtual < this.totalPaginas) this.paginaAtual++;
  }

  consultarCliente(id: number): void {
    this.router.navigate(['/consultar', id]);
  }

  excluirCliente(id: number): void {
    if (confirm('Tem certeza que deseja excluir este cliente?')) {
      this.clienteService.excluirCliente(id).subscribe({
        next: () => {
          this.clientes = this.clientes.filter(c => c.id !== id);
          this.aplicarSort();
          this.totalPaginas = Math.ceil(this.clientesFiltrados.length / this.itensPorPagina);
          if (this.paginaAtual > this.totalPaginas && this.totalPaginas > 0) {
            this.paginaAtual = this.totalPaginas;
          }
        },
        error: (err) => {
          alert('Erro ao excluir cliente');
          console.error(err);
        }
      });
    }
  }
}

