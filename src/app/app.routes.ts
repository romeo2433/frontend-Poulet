import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'races', pathMatch: 'full' },
  { path: 'races', loadComponent: () => import('./pages/races/races.component').then(m => m.RacesComponent) },
  { path: 'lots', loadComponent: () => import('./pages/lots/lots.component').then(m => m.LotsComponent) },
  { path: 'suivi', loadComponent: () => import('./pages/suivi/suivi.component').then(m => m.SuiviComponent) },
  { path: 'evenements-poulet', loadComponent: () => import('./pages/evenements-poulet/evenements-poulet.component').then(m => m.EvenementsPouletComponent) },
  { path: 'evenements-oeuf', loadComponent: () => import('./pages/evenements-oeuf/evenements-oeuf.component').then(m => m.EvenementsOeufComponent) },
  { path: 'recap', loadComponent: () => import('./pages/recap/recap.component').then(m => m.RecapComponent) },
];
