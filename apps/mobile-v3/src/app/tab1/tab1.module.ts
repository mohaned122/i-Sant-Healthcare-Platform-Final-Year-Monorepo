import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab1Page } from './tab1.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { Tab1PageRoutingModule } from './tab1-routing.module';
import {AuthService} from "../services/auth.service";
import {HttpClient, HttpClientModule} from "@angular/common/http";
import {JWT_OPTIONS, JwtHelperService} from "@auth0/angular-jwt";
import {PatientService} from "../services/patient.service";
import {DoctorsService} from "../services/doctors.service";
import {PhotoService} from "../services/photo.service";
import {RendezVousService} from "../services/rendez-vous.service";

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    Tab1PageRoutingModule,
    HttpClientModule
  ],providers: [AuthService,JwtHelperService,{ provide: JWT_OPTIONS, useValue: JWT_OPTIONS },PatientService,PhotoService,RendezVousService,DoctorsService],
  declarations: [Tab1Page]
})
export class Tab1PageModule {}
