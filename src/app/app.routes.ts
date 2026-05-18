import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard'; // Імпортуємо нашого захисника

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () => import('./components/register/register').then((m) => m.RegisterComponent),
  },
  {
    path: 'resume',
    loadComponent: () => import('./components/resume/resume').then((m) => m.ResumeComponent),
    canActivate: [authGuard],
  },
];
