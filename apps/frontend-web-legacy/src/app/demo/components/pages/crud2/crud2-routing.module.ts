import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {Crud2Component} from './crud2.component';

@NgModule({
	imports: [RouterModule.forChild([
		{ path: '', component: Crud2Component }
	])],
	exports: [RouterModule]
})
export class Crud2RoutingModule { }
