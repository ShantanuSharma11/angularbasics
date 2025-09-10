import { Routes } from '@angular/router';
import {Home} from './home/home';
import {About}from './about/about';
import {Profile} from './profile/profile'
import {Login} from './login/login'
import { AuthGuard} from './auth.guard';
import { LoginGuard } from './auth.services';
export const routes: Routes = [
     { path: 'home', component:Home},
    { path:'about',component:About, canActivate: [AuthGuard]},
    { path:'profile',component:Profile, canActivate: [AuthGuard] },  
    {path:'login',component:Login, canActivate:[LoginGuard]} ,
     { path: '', redirectTo: 'login', pathMatch: 'full' },

];
