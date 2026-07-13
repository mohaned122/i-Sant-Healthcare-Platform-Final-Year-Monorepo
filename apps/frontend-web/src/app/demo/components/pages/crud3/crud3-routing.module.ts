import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {Crud3Component} from './crud3.component';

@NgModule({
	imports: [RouterModule.forChild([
		{ path: '', component: Crud3Component }
	])],
	exports: [RouterModule]
})
export class Crud3RoutingModule { }
