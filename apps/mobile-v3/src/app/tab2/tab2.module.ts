import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab2Page } from './tab2.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { Tab2PageRoutingModule } from './tab2-routing.module';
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
    Tab2PageRoutingModule
  ],providers:[JwtHelperService,{ provide: JWT_OPTIONS, useValue: JWT_OPTIONS },DoctorsService,PhotoService,RendezVousService],
  declarations: [Tab2Page]
})
export class Tab2PageModule {}
