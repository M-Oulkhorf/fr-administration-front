import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { Login } from './login/login';
import { Layout } from './layout/layout';
import { UsersList } from './users-list/users-list';
import { UserCreate } from './user-create/user-create';
import { UserDetail } from './user-detail/user-detail';
import { Profile } from './profile/profile';
import { AssociationsList } from './associations-list/associations-list';
import { AssociationCreate } from './association-create/association-create';
import { AssociationDetail } from './association-detail/association-detail';
import { AssociationEdit } from './association-edit/association-edit';
import { Search } from './search/search';
import { Home } from './home/home';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: 'home', component: Home },
      { path: 'users', component: UsersList },
      { path: 'users/new', component: UserCreate },
      { path: 'users/:id', component: UserDetail },
      { path: 'profile', component: Profile },
      { path: 'associations', component: AssociationsList },
      { path: 'associations/new', component: AssociationCreate },
      { path: 'associations/:id', component: AssociationDetail },
      { path: 'associations/:id/edit', component: AssociationEdit },
      { path: 'search', component: Search },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: '' },
];