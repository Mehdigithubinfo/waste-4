import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { StarterComponent } from './components/starter/starter.component';
import { HeaderComponent } from './components/header/header.component';
import { EnteremailComponent } from './components/otpverification/enteremail/enteremail.component';
import { VerifyComponent } from './components/otpverification/verify/verify.component';
import { enterverifycodeComponent } from './components/otpverification/enterverifycode/enterverifycode.component';
import { SignupComponent } from './components/account/signup/signup.component';
import { SigninComponent } from './components/account/signin/signin.component';

export const routes: Routes = [
  { path: '', component: StarterComponent },
  { path: 'home', component: HomeComponent },
  { path: 'header', component: HeaderComponent },
  {
    path: 'otpverification/enteremail',
    component: EnteremailComponent,
  },
  {
    path: 'otpverification/enterverifycode',
    component: enterverifycodeComponent,
  },
  {
    path: 'otpverification/verify',
    component: VerifyComponent,
  },
  {
    path: 'account/signup',
    component: SignupComponent,
  },
  {
    path: 'account/signin',
    component: SigninComponent,
  },
];
