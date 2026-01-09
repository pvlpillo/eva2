import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'gestionar-citas',
    loadComponent: () =>
      import('./pages/gestionar-citas/gestionar-citas.page').then(
        m => m.GestionarCitasPage
      ),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings/settings.page').then(
        m => m.SettingsPage
      ),
  },
];
