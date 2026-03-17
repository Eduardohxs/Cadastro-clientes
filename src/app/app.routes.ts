import { Routes } from '@angular/router';
import { ListarComponent } from './paginas/listar/listar.component';
import { ConsultarComponent } from './paginas/consultar/consultar.component';
import { AlterarComponent } from './paginas/alterar/alterar.component';
import { DashboardComponent } from './paginas/dashboard/dashboard.component';
import { LoginComponent } from './paginas/login/login.component';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'listar', component: ListarComponent, canActivate: [authGuard] },
  { path: 'consultar', component: ConsultarComponent, canActivate: [authGuard] },
  { path: 'cadastrar', component: AlterarComponent, canActivate: [authGuard] },
  { path: 'alterar/:id', component: AlterarComponent, canActivate: [authGuard] },
{ path: 'admin', redirectTo: '/admin/usuarios', pathMatch: 'full' },
  { path: 'admin/usuarios', loadComponent: () => import('./paginas/admin/usuarios/usuarios.component').then(m => m.UsuariosComponent), canActivate: [adminGuard] },
  { path: '**', redirectTo: '/dashboard' }
];

