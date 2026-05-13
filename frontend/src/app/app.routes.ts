import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { ResumeLayoutComponent } from './components/resume-layout/resume-layout';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'resume', component: ResumeLayoutComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];
