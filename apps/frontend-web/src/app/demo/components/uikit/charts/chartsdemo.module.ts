import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartsDemoRoutingModule } from './chartsdemo-routing.module';
import { ChartModule } from 'primeng/chart'
import { ChartsDemoComponent } from './chartsdemo.component';
import {MessageModule} from "primeng/message";
import {MessageService} from "primeng/api";

@NgModule({
	imports: [
		CommonModule,
		ChartsDemoRoutingModule,
		ChartModule
	],providers:[MessageService],
	declarations: [ChartsDemoComponent]
})
export class ChartsDemoModule { }
