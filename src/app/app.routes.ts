import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing-component/landing-component';
import { LandingLayout } from './layouts/landing-layout/landing-layout';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { LoginComponent } from './pages/auth/login-component/login-component';

export const routes: Routes = [
  // public pages
  {
    path: '',
    component: LandingLayout,
    children: [
      {
        path: '',
        component: LandingComponent,
        title: 'Home - Task Manager',
      },
    ],
  },
  // auth pages
  {
    path: 'auth',
    component: AuthLayout, // Using your auth layout
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/auth/login-component/login-component').then((m) => m.LoginComponent),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/auth/register-component/register-component').then(
            (m) => m.RegisterComponent
          ),
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
  // dashboard and other protected routes can be added here
];
