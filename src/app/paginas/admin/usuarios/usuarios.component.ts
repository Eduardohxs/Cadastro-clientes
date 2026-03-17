import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService, Usuario } from '../../../servicos/auth.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="admin-container">
  <div class="admin-header">
    <h1>👥 Gerenciar Usuários</h1>
    <button class="btn-add" (click)="novoUsuario = true">➕ Novo Admin</button>
  </div>
  
  <div *ngIf="novoUsuario" class="form-section">
    <h3>Novo Administrador</h3>
    <div class="form-grid">
      <input [(ngModel)]="novoUsuarioData.nome" placeholder="Nome" name="nome">
      <input [(ngModel)]="novoUsuarioData.email" placeholder="Email" name="email">
      <input [(ngModel)]="novoUsuarioData.senha" type="password" placeholder="Senha" name="senha">
      <div class="form-actions">
        <button (click)="criarUsuario()">Criar</button>
        <button type="button" class="btn-cancel" (click)="cancelarNovo()">Cancelar</button>
      </div>
    </div>
  </div>
  
  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Email</th>
          <th>Status</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let usuario of usuarios">
          <td>{{ usuario.id }}</td>
          <td>{{ usuario.nome }}</td>
          <td><span class="masked-email">{{ usuario.email }}</span></td>
          <td>
            <span class="status-badge" [class.active]="usuario.ativo" [class.inactive]="!usuario.ativo">
              {{ usuario.ativo ? 'Ativo' : 'Inativo' }}
            </span>
          </td>
          <td>
            <button class="btn-action" (click)="toggleStatus(usuario)" title="Alternar Status">⚡</button>
            <button class="btn-action danger" (click)="excluirUsuario(usuario)" title="Excluir">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
  `,
  styles: [`
.admin-container {
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  min-height: 100vh;
  color: #f1f5f9;
}

.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  padding: 24px;
  background: rgba(255,255,255,0.05);
  border-radius: 16px;
  backdrop-filter: blur(10px);
}

.admin-header h1 {
  font-size: 28px;
  color: #f8fafc;
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.btn-add {
  padding: 14px 28px;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
  transition: all 0.3s ease;
}

.btn-add:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.6);
}

.form-section {
  background: rgba(255,255,255,0.08);
  padding: 32px;
  border-radius: 16px;
  margin-bottom: 32px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.1);
}

.form-section h3 {
  color: #e2e8f0;
  margin-bottom: 24px;
  font-size: 20px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-grid input {
  padding: 16px;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 12px;
  background: rgba(255,255,255,0.1);
  color: #f1f5f9;
  font-size: 16px;
}

.form-grid input::placeholder {
  color: #94a3b8;
}

.form-actions {
  grid-column: 1 / -1;
  display: flex;
  gap: 16px;
  padding-top: 24px;
}

.btn-cancel {
  background: rgba(255,255,255,0.1);
  color: #f1f5f9;
  border: 1px solid rgba(255,255,255,0.2);
  padding: 14px 28px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-cancel:hover {
  background: rgba(255,255,255,0.2);
}

button:not(.btn-cancel):not(.btn-action) {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
  transition: all 0.3s ease;
}

button:not(.btn-cancel):not(.btn-action):hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.6);
}

.table-container {
  background: rgba(255,255,255,0.05);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.1);
}

table {
  width: 100%;
}

th {
  background: rgba(30,41,59,0.8);
  padding: 20px;
  text-align: left;
  font-weight: 600;
  color: #f1f5f9;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

td {
  padding: 20px;
  border-top: 1px solid rgba(255,255,255,0.05);
  color: #e2e8f0;
}

.masked-email {
  font-family: monospace;
  letter-spacing: 0.05em;
  color: #cbd5e1;
}

.status-badge {
  padding: 6px 16px;
  border-radius: 25px;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-badge.active {
  background: rgba(16,185,129,0.2);
  color: #10b981;
  border: 1px solid rgba(16,185,129,0.3);
}

.status-badge.inactive {
  background: rgba(239,68,68,0.2);
  color: #ef4444;
  border: 1px solid rgba(239,68,68,0.3);
}

.btn-action {
  background: rgba(255,255,255,0.1);
  border: none;
  padding: 12px;
  margin-right: 12px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 18px;
  color: #f1f5f9;
  transition: all 0.3s ease;
  border: 1px solid rgba(255,255,255,0.2);
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-action:hover {
  background: rgba(255,255,255,0.2);
  transform: scale(1.05);
}

.btn-action.danger {
  color: #fca5a5;
  border-color: rgba(239,68,68,0.4);
}

.btn-action.danger:hover {
  background: rgba(239,68,68,0.2);
  color: #ef4444;
}

@media (max-width: 768px) {
  .admin-container {
    padding: 16px;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
}
  `]
})
export class UsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];
  novoUsuario = false;
  novoUsuarioData: Partial<Usuario> = { role: 'admin', ativo: true };

  constructor(private http: HttpClient, private authService: AuthService) {}

  ngOnInit() {
    this.carregarUsuarios();
  }

  carregarUsuarios() {
    this.http.get<Usuario[]>('http://localhost:3000/usuarios').subscribe({
      next: (data) => this.usuarios = data.filter(u => u.role === 'admin'),
      error: (err) => console.error('Erro carregando usuários', err)
    });
  }

  toggleStatus(usuario: Usuario) {
    usuario.ativo = !usuario.ativo;
    this.http.patch(`http://localhost:3000/usuarios/${usuario.id}`, { ativo: usuario.ativo }).subscribe({
      next: () => console.log('Status atualizado'),
      error: (err) => console.error('Erro atualizando status', err)
    });
  }

  excluirUsuario(usuario: Usuario) {
    if (confirm('Confirmar exclusão do admin?')) {
      this.http.delete(`http://localhost:3000/usuarios/${usuario.id}`).subscribe({
        next: () => {
          this.usuarios = this.usuarios.filter(u => u.id !== usuario.id);
        },
        error: (err) => console.error('Erro excluindo', err)
      });
    }
  }

  criarUsuario() {
    const usuarioCompleto = {
      ...this.novoUsuarioData,
      role: 'admin',
      ativo: true
    } as Usuario;
    
    this.http.post<Usuario>('http://localhost:3000/usuarios', usuarioCompleto).subscribe({
      next: (novo) => {
        this.usuarios.push(novo);
        this.novoUsuario = false;
        this.novoUsuarioData = { role: 'admin', ativo: true };
      },
      error: (err) => console.error('Erro criando usuário', err)
    });
  }

  cancelarNovo() {
    this.novoUsuario = false;
    this.novoUsuarioData = { role: 'admin', ativo: true };
  }
}

