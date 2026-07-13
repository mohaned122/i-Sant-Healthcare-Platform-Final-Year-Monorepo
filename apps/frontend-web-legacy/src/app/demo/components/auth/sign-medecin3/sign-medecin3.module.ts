import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ButtonModule} from "primeng/button";
import {CheckboxModule} from "primeng/checkbox";
import {InputTextModule} from "primeng/inputtext";
import {FormsModule} from "@angular/forms";
import {PasswordModule} from "primeng/password";
import {SignMedecin3Component} from "./sign-medecin3.component";
import {SignMedecin3RoutingModule} from "./sign-medecin3-routing.module";



@NgModule({
  declarations: [],
  imports: [
      CommonModule,
      SignMedecin3RoutingModule,
      ButtonModule,
      CheckboxModule,
      InputTextModule,
      FormsModule,
      PasswordModule,
      SignMedecin3Component
  ]
})
export class SignMedecin3Module { }
