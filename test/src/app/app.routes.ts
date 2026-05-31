import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', loadComponent: () => import('./features/sales/sales').then(m => m.Sales)},
];
