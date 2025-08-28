import { Routes } from '@angular/router';
//import { LoginComponent } from './app/pages/login';
import { LoginComponent } from './pages/login/login';
import { SignupComponent } from './pages/signup/signup';
import { ClientInterface  } from './pages/client-interface/client-interface';
import { DetailsClientInterfaceComponent } from './pages/details-client-interface/details-client-interface';
import { AdminInterface } from './pages/admin-interface/admin-interface';
import { ClientFactures } from './pages/client-factures/client-factures';
import { AddAdmin } from './pages/add-admin/add-admin';
import { Logout } from './pages/logout/logout';
import { adminGuard } from './guards/guards/admin-guard';
import { clientGuard } from './guards/guards/client-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'signup', component: SignupComponent },
  { path: 'client-interface', component: ClientInterface },
  { path: 'admin-interface', component: AdminInterface },
  { path: 'details-client-interface', component: DetailsClientInterfaceComponent },
  { path: 'client-factures/:id', component: ClientFactures },
  { path: 'logout', component: Logout },
  { path: 'add-admin', component: AddAdmin },
  { path: 'details-client-interface/:id',component: DetailsClientInterfaceComponent, canActivate: [clientGuard]},
  { path: 'admin-guard', canActivate: [adminGuard], component: AdminInterface },
  { path: 'client-guard', canActivate: [clientGuard], component: ClientInterface }
];
