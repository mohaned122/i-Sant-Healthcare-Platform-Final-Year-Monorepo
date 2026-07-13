import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {SignMedecin1Component} from "./sign-medecin1.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: SignMedecin1Component }
    ])],
    exports: [RouterModule]
})
export class SignMedecin1RoutingModule { }
