import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {SignMedecin1RoutingModule} from "../sign-medecin1/sign-medecin1-routing.module";
import {ButtonModule} from "primeng/button";
import {CheckboxModule} from "primeng/checkbox";
import {InputTextModule} from "primeng/inputtext";
import {FormsModule} from "@angular/forms";
import {PasswordModule} from "primeng/password";
import {SignPatientComponent} from "./sign-patient.component";
import {SignPatientRoutingModule} from "./sign-patient-routing.module";



@NgModule({
  declarations: [],
  imports: [
      CommonModule,
      SignPatientRoutingModule,
      ButtonModule,
      CheckboxModule,
      InputTextModule,
      FormsModule,
      PasswordModule,
      SignPatientComponent,
  ]
})
export class SignPatientModule { }
