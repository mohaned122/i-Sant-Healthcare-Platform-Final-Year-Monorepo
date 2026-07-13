import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {doctorGuard} from "../../../Guards/doctor.guard";
import {adminGuard} from "../../../Guards/admin.guard";
import {patientGuard} from "../../../Guards/patient.guard";
import {doctorPatientGuard} from "../../../Guards/doctor-patient.guard";
import {logedInGuard} from "../../../Guards/loged-in.guard";

@NgModule({
    imports: [RouterModule.forChild([
        { path: 'charts', data: { breadcrumb: 'Charts' }, loadChildren: () => import('./charts/chartsdemo.module').then(m => m.ChartsDemoModule),canActivate:[logedInGuard] },
        { path: 'file', data: { breadcrumb: 'File' }, loadChildren: () => import('./file/filedemo.module').then(m => m.FileDemoModule) ,canActivate:[doctorGuard]},
        { path: 'formlayout', data: { breadcrumb: 'Form Layout' }, loadChildren: () => import('./formlayout/formlayoutdemo.module').then(m => m.FormLayoutDemoModule),canActivate:[logedInGuard] },
        { path: 'input', data: { breadcrumb: 'Input' }, loadChildren: () => import('./input/inputdemo.module').then(m => m.InputDemoModule) ,canActivate:[patientGuard]},
        { path: 'list', data: { breadcrumb: 'List' }, loadChildren: () => import('./list/listdemo.module').then(m => m.ListDemoModule),canActivate:[patientGuard] },
        { path: 'table', data: { breadcrumb: 'Table' }, loadChildren: () => import('./table/tabledemo.module').then(m => m.TableDemoModule) ,canActivate:[doctorPatientGuard]},
        { path: '**', redirectTo: '/notfound' }
    ])],
    exports: [RouterModule]
})
export class UIkitRoutingModule { }
