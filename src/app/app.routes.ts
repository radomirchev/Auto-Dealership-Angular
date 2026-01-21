import { Routes } from '@angular/router';

import { PageNotFoundComponent } from './error-routing/not-found/not-found.component';
import { UncaughtErrorComponent } from './error-routing/error/uncaught-error.component';
import { HomeContentViewComponent } from './home-content-view/home-content-view.component';
import { NewCarsComponent } from './new-cars/new-cars.component';
import { UsedCarsComponent } from './used-cars/used-cars.component';
import { AccountComponent } from './account/account.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home-content-view', pathMatch: 'full' },
  { path: 'error', component: UncaughtErrorComponent },
  { path: 'home-content-view', component: HomeContentViewComponent, data: { text: 'Home-Content-View' } },
  { path: 'new-cars', component: NewCarsComponent, data: { text: 'New-Cars' } },
  { path: 'used-cars', component: UsedCarsComponent, data: { text: 'Used-Cars' } },
  { path: 'account', component: AccountComponent, data: { text: 'Account' } },
  { path: '**', component: PageNotFoundComponent } // must always be last
];
