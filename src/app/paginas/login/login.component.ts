import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../servicos/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="login-container">
  <div class="login-card">
    <div class="logo">
      <span class="logo-icon">🔐</span>
      <h1>Login Admin</h1>
      <p>Acesse o painel administrativo</p>
    </div>
    
    <form (ngSubmit)="login()" #loginForm="ngForm">
      <div class="form-group">
        <label>Email</label>
        <input type="email" [(ngModel)]="email" name="email" required>
      </div>
      
      <div class="form-group">
        <label>Senha</label>
        <input type="password" [(ngModel)]="senha" name="senha" required>
      </div>
      
      <button type="submit" [disabled]="loginForm.invalid || carregando">
        {{ carregando ? 'Entrando...' : 'Entrar' }}
      </button>
    </form>
    
    <div *ngIf="erro" class="error-message">
      {{ erro }}
    </div>
    
    <div class="demo-info">
      <p><strong>Demo:</strong> admin&#64;admin.com / admin123</p>
    </div>
  </div>
</div>
  `,
  styles: [`
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  padding: 20px;
}

.login-card {
  background: white;
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  width: 100%;
  max-width: 400px;
}

.logo {
  text-align: center;
  margin-bottom: 32px;
}

.logo-icon {
  font-size: 64px;
  display: block;
  margin-bottom: 16px;
}

.login-card h1 {
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 8px;
}

.login-card p {
  color: #64748b;
  margin: 0;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #374151;
}

.form-group input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.2s ease;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

button {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

button:hover:not([disabled]) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

button[disabled] {
  opacity: 0.7;
  cursor: not-allowed;
}

.error-message {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 12px;
  padding: 16px;
  color: #ef4444;
  margin-top: 16px;
  text-align: center;
}

.demo-info {
  margin-top: 24px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
  text-align: center;
}

.demo-info p {
  margin: 0;
  font-size: 14px;
  color: #64748b;
  font-weight: 500;
}

@media (max-width: 480px) {
  .login-card {
    padding: 32px 24px;
    margin: 10px;
  }
}
  `]
})
export class LoginComponent {
  email = '';
  senha = '';
  carregando = false;
  erro = '';

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    this.carregando = true;
    this.erro = '';

    this.authService.login(this.email, this.senha).subscribe({
      next: (sucesso) => {
        this.carregando = false;
        if (sucesso) {
          this.router.navigate(['/dashboard']);
        } else {
          this.erro = 'Email ou senha inválidos';
        }
      },
      error: () => {
        this.carregando = false;
        this.erro = 'Erro no servidor. Tente novamente.';
      }
    });
  }
}

