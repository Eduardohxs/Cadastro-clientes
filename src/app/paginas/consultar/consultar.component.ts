import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../../servicos/cliente.service';
import { Cliente } from '../../modelos/cliente.model';

@Component({
  selector: 'app-consultar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './consultar.component.html',
  styleUrl: './consultar.component.css'
})
export class ConsultarComponent implements OnInit {
  termoBusca = '';
  clientes: Cliente[] = [];
  clientesFiltrados: Cliente[] = [];
  carregando = false;
  buscaRealizada = false;

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.carregarTodosClientes();
  }

  carregarTodosClientes(): void {
    this.carregando = true;
    this.clienteService.getClientes().subscribe({
      next: (dados) => {
        this.clientes = dados;
        this.clientesFiltrados = dados;
        this.carregando = false;
      },
      error: (err) => {
        console.error(err);
        this.carregando = false;
      }
    });
  }

  buscar(): void {
    this.buscaRealizada = true;
    const termo = this.termoBusca.toLowerCase().trim();
    
    if (!termo) {
      this.clientesFiltrados = this.clientes;
      return;
    }

    this.clientesFiltrados = this.clientes.filter(cliente =>
      cliente.nome.toLowerCase().includes(termo) ||
      cliente.email.toLowerCase().includes(termo) ||
      cliente.cpf.includes(termo) ||
      cliente.telefone.includes(termo) ||
      cliente.cidade.toLowerCase().includes(termo) ||
      cliente.estado.toLowerCase().includes(termo)
    );
  }

  limparBusca(): void {
    this.termoBusca = '';
    this.clientesFiltrados = this.clientes;
    this.buscaRealizada = false;
  }
}

