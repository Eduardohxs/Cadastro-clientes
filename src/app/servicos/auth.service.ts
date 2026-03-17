import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { Router } from '@angular/router';

export interface Usuario {
  id: number;
  email: string;
  senha: string;
  role: 'admin' | 'user';
  nome: string;
  ativo: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/usuarios';
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';

  constructor(
    private http: HttpClient, 
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  login(email: string, senha: string): Observable<boolean> {
    return this.http.get<Usuario[]>(this.apiUrl).pipe(
      map((usuarios: Usuario[]) => {
        const usuario = usuarios.find(u => u.email === email && u.senha === senha && u.ativo);
        if (usuario && this.isBrowser()) {
          localStorage.setItem(this.TOKEN_KEY, 'token_' + usuario.id);
          localStorage.setItem(this.USER_KEY, JSON.stringify(usuario));
        }
        return !!usuario;
      }),
      catchError(() => of(false))
    );
  }

  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
    }
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    if (!this.isBrowser()) return false;
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  isAdmin(): boolean {
    if (!this.isBrowser()) return false;
    const user = localStorage.getItem(this.USER_KEY);
    if (user) {
      const parsed = JSON.parse(user) as Usuario;
      return parsed.role === 'admin';
    }
    return false;
  }

  getCurrentUser(): Usuario | null {
    if (!this.isBrowser()) return null;
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) as Usuario : null;
  }
}

