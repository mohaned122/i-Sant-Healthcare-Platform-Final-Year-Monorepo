import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Tab4PageRoutingModule } from './tab4-routing.module';

import { Tab4Page } from './tab4.page';
import {AuthService} from "../services/auth.service";
import {JWT_OPTIONS, JwtHelperService} from "@auth0/angular-jwt";
import {PatientService} from "../services/patient.service";
import {DoctorsService} from "../services/doctors.service";
import {PhotoService} from "../services/photo.service";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Tab4PageRoutingModule
  ],providers: [AuthService,JwtHelperService,{ provide: JWT_OPTIONS, useValue: JWT_OPTIONS },PatientService,PhotoService],
  declarations: [Tab4Page]
})
export class Tab4PageModule {}
