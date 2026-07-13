import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {SignMedecin2Component} from "./sign-medecin2.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: SignMedecin2Component }
    ])],
    exports: [RouterModule]
})
export class SignMedecin2RoutingModule { }
