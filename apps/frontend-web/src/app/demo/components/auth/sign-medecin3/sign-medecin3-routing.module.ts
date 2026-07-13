import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {SignMedecin3Component} from "./sign-medecin3.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: SignMedecin3Component }
    ])],
    exports: [RouterModule]
})
export class SignMedecin3RoutingModule { }
