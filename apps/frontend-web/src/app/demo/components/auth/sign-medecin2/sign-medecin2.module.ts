import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ButtonModule} from "primeng/button";
import {CheckboxModule} from "primeng/checkbox";
import {InputTextModule} from "primeng/inputtext";
import {FormsModule} from "@angular/forms";
import {PasswordModule} from "primeng/password";
import {SignMedecin2RoutingModule} from "./sign-medecin2-routing.module";
import {SignMedecin2Component} from "../sign-medecin2/sign-medecin2.component";



@NgModule({
  declarations: [],
  imports: [
      CommonModule,
      SignMedecin2RoutingModule,
      ButtonModule,
      CheckboxModule,
      InputTextModule,
      FormsModule,
      PasswordModule,
      SignMedecin2Component
  ]
})
export class SignMedecin2Module { }
