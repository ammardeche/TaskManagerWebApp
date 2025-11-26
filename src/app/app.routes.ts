import { Routes } from '@angular/router';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { PublicPage } from './pages/public/public-page/public-page';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: '',
        component: PublicPage,
        title: 'Home - Task Manager',
      },
    ],
  },
];
