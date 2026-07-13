import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {SignPatientComponent} from "./sign-patient.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: SignPatientComponent }
    ])],
    exports: [RouterModule]
})
export class SignPatientRoutingModule { }
