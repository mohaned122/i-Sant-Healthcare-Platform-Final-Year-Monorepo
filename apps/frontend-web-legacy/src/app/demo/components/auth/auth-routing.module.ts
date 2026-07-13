import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {ResetComponent} from "./reset/reset.component";
import {PayementComponent} from "./payement/payement.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: 'error', loadChildren: () => import('./error/error.module').then(m => m.ErrorModule) },
        { path: 'access', loadChildren: () => import('./access/access.module').then(m => m.AccessModule) },
        { path: 'login', loadChildren: () => import('./login/login.module').then(m => m.LoginModule) },
        { path: 'sign-medecin1', loadChildren: () => import('./sign-medecin1/sign-medecin1.module').then(m => m.SignMedecin1Module) },
        { path: 'sign-medecin2', loadChildren: () => import('./sign-medecin2/sign-medecin2.module').then(m => m.SignMedecin2Module) },
        { path: 'sign-medecin3', loadChildren: () => import('./sign-medecin3/sign-medecin3.module').then(m => m.SignMedecin3Module) },
        { path: 'sign-patient', loadChildren: () => import('./sign-patient/sign-patient.module').then(m => m.SignPatientModule) },
        { path: 'reset-password', component: ResetComponent },
        { path: 'payement', component: PayementComponent },
        { path: '**', redirectTo: '/notfound' }
    ])],
    exports: [RouterModule]
})
export class AuthRoutingModule { }
