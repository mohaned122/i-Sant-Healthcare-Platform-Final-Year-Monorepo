import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UIkitRoutingModule } from './uikit-routing.module';
import {PatientService} from "../../service/patient.service";

@NgModule({
	imports: [
		CommonModule,
		UIkitRoutingModule
	],providers:[
        PatientService
    ]
})
export class UIkitModule { }
