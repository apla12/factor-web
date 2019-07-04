import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './components/security/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { ModuleWithProviders } from '@angular/core';
import { AuthGuard } from './components/security/auth.guard';
import { UserNewComponent } from './components/user-new/user-new.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { ClientNewComponent } from './components/client-new/client-new.component';
import { ClientListComponent } from './components/client-list/client-list.component';
import { CheckexchangeNewComponent } from './components/checkexchange-new/checkexchange-new.component';
import { CheckexchangeListComponent } from './components/checkexchange-list/checkexchange-list.component';
import { CheckListComponent } from './components/check-list/check-list.component';
import { CheckNewComponent } from './components/check-new/check-new.component';

export const ROUTES: Routes = [
	{ path: 'login', component: LoginComponent },
	{ path: '', component: HomeComponent, canActivate: [AuthGuard] },
	{ path: 'user-new', component: UserNewComponent, canActivate: [AuthGuard] },
	{ path: 'user-new/:id', component: UserNewComponent, canActivate: [AuthGuard] },
	{ path: 'user-list', component: UserListComponent, canActivate: [AuthGuard] },

	{ path: 'client-new', component: ClientNewComponent, canActivate: [AuthGuard] },
	{ path: 'client-new/:id', component: ClientNewComponent, canActivate: [AuthGuard] },
	{ path: 'client-list', component: ClientListComponent, canActivate: [AuthGuard] },

	{ path: 'checkexchange-new', component: CheckexchangeNewComponent, canActivate: [AuthGuard] },
	{ path: 'checkexchange-new/:id', component: CheckexchangeNewComponent, canActivate: [AuthGuard] },
	{ path: 'checkexchange-list', component: CheckexchangeListComponent, canActivate: [AuthGuard] },

	{ path: 'check-new', component: CheckNewComponent, canActivate: [AuthGuard] },
	{ path: 'check-new/:id', component: CheckNewComponent, canActivate: [AuthGuard] },
	{ path: 'check-list', component: CheckListComponent, canActivate: [AuthGuard] },
];

export const routes: ModuleWithProviders = RouterModule.forRoot(ROUTES);

