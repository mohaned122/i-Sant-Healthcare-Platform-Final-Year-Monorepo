import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { InputTextModule } from 'primeng/inputtext';
import {SignMedecin1RoutingModule} from "./sign-medecin1-routing.module";
import {SignMedecin1Component} from "./sign-medecin1.component";

@NgModule({
    imports: [
        CommonModule,
        SignMedecin1RoutingModule,
        ButtonModule,
        CheckboxModule,
        InputTextModule,
        FormsModule,
        PasswordModule,
        SignMedecin1Component,
    ]
})
export class SignMedecin1Module { }
