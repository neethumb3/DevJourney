import { Routes } from '@angular/router';

import { Landing } from './components/landing/landing';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';

export const routes: Routes = [

  {
    path:'',
    component:Landing
  },

  {
    path:'login',
    component:Login
  },

  {
    path:'dashboard',
    component:Dashboard
  }

];