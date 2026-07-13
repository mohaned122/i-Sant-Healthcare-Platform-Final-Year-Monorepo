import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {ResetComponent} from "./reset/reset.component";
import {PayementComponent} from "./payement/payement.component";
import {ClearComponent} from "./clear/clear.component";
import {adminGuard} from "../../../Guards/admin.guard";
import {doctorPatientGuard} from "../../../Guards/doctor-patient.guard";
import {patientGuard} from "../../../Guards/patient.guard";
import {logedInGuard} from "../../../Guards/loged-in.guard";
import {visiterGuard} from "../../../Guards/visiter.guard";
import {ValidationEmailComponent} from "./validation-email/validation-email.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: 'error', loadChildren: () => import('./error/error.module').then(m => m.ErrorModule) },
        { path: 'access', loadChildren: () => import('./access/access.module').then(m => m.AccessModule) },
        { path: 'login', loadChildren: () => import('./login/login.module').then(m => m.LoginModule) },
        { path: 'sign-medecin1', loadChildren: () => import('./sign-medecin1/sign-medecin1.module').then(m => m.SignMedecin1Module)},
        { path: 'sign-medecin2', loadChildren: () => import('./sign-medecin2/sign-medecin2.module').then(m => m.SignMedecin2Module)},
        { path: 'sign-medecin3', loadChildren: () => import('./sign-medecin3/sign-medecin3.module').then(m => m.SignMedecin3Module)},
        { path: 'sign-patient', loadChildren: () => import('./sign-patient/sign-patient.module').then(m => m.SignPatientModule),canActivate:[visiterGuard] },
        { path: 'reset-password', component: ResetComponent },
        { path: 'validation', component: ValidationEmailComponent },
        { path: 'payement', component: PayementComponent ,canActivate:[doctorPatientGuard]},
        { path: 'clear', component: ClearComponent },
        { path: '**', redirectTo: '/notfound' }
    ])],
    exports: [RouterModule]
})
export class AuthRoutingModule { }
