import { DialogService } from './dialog.service';
import { SharedService } from './services/shared.service';
import { UserService } from './services/user/user.service';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { MenuComponent } from './components/menu/menu.component';
import { LoginComponent } from './components/security/login/login.component';
import { routes } from './app.routes';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { HomeComponent } from './components/home/home.component';
import { AuthGuard } from './components/security/auth.guard';
import { UserNewComponent } from './components/user-new/user-new.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { AuthInterceptor } from './components/security/auth.interceptor';
import { NgxPaginationModule } from 'ngx-pagination';
import { ClientNewComponent } from './components/client-new/client-new.component';
import { ClientListComponent } from './components/client-list/client-list.component';
import { CheckListComponent } from './components/check-list/check-list.component';
import { CheckNewComponent } from './components/check-new/check-new.component';
import { CheckexchangeNewComponent } from './components/checkexchange-new/checkexchange-new.component';
import { CheckexchangeListComponent } from './components/checkexchange-list/checkexchange-list.component';
import { ClientService } from './services/client/client.service';
import { CheckExchangeService } from './services/checkExchange/checkexchange.service';

@NgModule({
	declarations: [
		AppComponent,
		HeaderComponent,
		FooterComponent,
		MenuComponent,
		LoginComponent,
		HomeComponent,
		UserNewComponent,
		UserListComponent,
		ClientNewComponent,
		ClientListComponent,
		CheckListComponent,
		CheckNewComponent,
		CheckexchangeNewComponent,
		CheckexchangeListComponent
	],
	imports: [
		BrowserModule,
		FormsModule,
		HttpClientModule,
		routes,
		NgxPaginationModule
	],
	providers: [
		UserService,
		ClientService,
		CheckExchangeService,
		AuthGuard,
		SharedService,
		DialogService,
		{
			provide: HTTP_INTERCEPTORS,
			useClass: AuthInterceptor,
			multi: true
		},
	],
	bootstrap: [AppComponent]
})
export class AppModule { }
