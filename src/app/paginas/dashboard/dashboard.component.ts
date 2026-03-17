import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../../servicos/cliente.service';
import { Cliente } from '../../modelos/cliente.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
<div class="dashboard">
  <div class="dashboard-header">
    <h1>Dashboard</h1>
    <p>Visão geral do sistema de clientes</p>
  </div>
  
  <div class="stats-grid">
    <div class="stat-card total">
      <div class="stat-icon">👥</div>
      <div class="stat-info">
        <h2>{{ stats.totalClientes }}</h2>
        <p>Total de Clientes</p>
      </div>
    </div>
    
    <div class="stat-card active">
      <div class="stat-icon">✅</div>
      <div class="stat-info">
        <h2>{{ stats.clientesAtivos }}</h2>
        <p>Ativos</p>
      </div>
    </div>
    
    <div class="stat-card inactive">
      <div class="stat-icon">⏸️</div>
      <div class="stat-info">
        <h2>{{ stats.clientesInativos }}</h2>
        <p>Inativos</p>
      </div>
    </div>
    
    <div class="stat-card recent">
      <div class="stat-icon">📅</div>
      <div class="stat-info">
        <h2>{{ stats.clientesRecentes }}</h2>
        <p>Cadastrados este mês</p>
      </div>
    </div>
  </div>
  
  <div class="quick-actions">
    <a routerLink="/cadastrar" class="btn-primary">➕ Novo Cliente</a>
    <a routerLink="/listar" class="btn-secondary">📋 Ver Todos</a>
    <a routerLink="/consultar" class="btn-secondary">🔍 Buscar</a>
  </div>
  
  <div *ngIf="carregando" class="loading">Carregando dashboard...</div>
</div>
  `,
  styles: [`
.dashboard {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.dashboard-header {
  text-align: center;
  margin-bottom: 3rem;
}

.dashboard-header h1 {
  font-size: 2.5rem;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  display: flex;
  align-items: center;
  gap: 1.5rem;
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-icon {
  font-size: 3rem;
}

.stat-info h2 {
  font-size: 2.5rem;
  margin: 0;
  font-weight: 700;
}

.total h2 { color: #3b82f6; }
.active h2 { color: #10b981; }
.inactive h2 { color: #f59e0b; }
.recent h2 { color: #8b5cf6; }

.stat-info p {
  color: #64748b;
  margin: 0;
  font-size: 1rem;
}

.quick-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary, .btn-secondary {
  padding: 1rem 2rem;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  box-shadow: 0 4px 15px rgba(59,130,246,0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(59,130,246,0.4);
}

.btn-secondary {
  background: white;
  color: #1e293b;
  border: 2px solid #e2e8f0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.btn-secondary:hover {
  background: #f8fafc;
  transform: translateY(-2px);
}

.loading {
  text-align: center;
  padding: 3rem;
  font-size: 1.2rem;
  color: #64748b;
}

@media (max-width: 768px) {
  .dashboard {
    padding: 1rem;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
  `]
})
export class DashboardComponent implements OnInit {
  stats = {
    totalClientes: 0,
    clientesAtivos: 0,
    clientesInativos: 0,
    clientesRecentes: 0
  };
  carregando = true;

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.calcularEstatisticas();
  }

  calcularEstatisticas(): void {
    this.clienteService.getClientes().subscribe({
      next: (clientes) => {
        this.stats.totalClientes = clientes.length;
        this.stats.clientesAtivos = clientes.filter(c => c.status === 'ativo').length;
        this.stats.clientesInativos = clientes.filter(c => c.status === 'inativo').length;
        const hoje = new Date();
        const mesAtual = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
        this.stats.clientesRecentes = clientes.filter(c => new Date(c.dataCadastro) >= mesAtual).length;
        this.carregando = false;
      },
      error: () => this.carregando = false
    });
  }
}

