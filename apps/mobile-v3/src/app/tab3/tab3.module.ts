import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab3Page } from './tab3.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { Tab3PageRoutingModule } from './tab3-routing.module';
import {JWT_OPTIONS, JwtHelperService} from "@auth0/angular-jwt";
import {DoctorsService} from "../services/doctors.service";
import {RendezVousService} from "../services/rendez-vous.service";

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    Tab3PageRoutingModule
  ],providers:[JwtHelperService,{ provide: JWT_OPTIONS, useValue: JWT_OPTIONS },RendezVousService],
  declarations: [Tab3Page]
})
export class Tab3PageModule {}
