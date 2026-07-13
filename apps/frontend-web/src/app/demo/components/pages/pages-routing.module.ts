import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {doctorGuard} from "../../../Guards/doctor.guard";
import {patientGuard} from "../../../Guards/patient.guard";
import {adminGuard} from "../../../Guards/admin.guard";

@NgModule({
    imports: [RouterModule.forChild([
        { path: 'crud', loadChildren: () => import('./crud/crud.module').then(m => m.CrudModule),canActivate:[doctorGuard] },
        { path: 'crud2', loadChildren: () => import('./crud2/crud2.module').then(m => m.Crud2Module),canActivate:[patientGuard||adminGuard] },
        { path: 'crud3', loadChildren: () => import('./crud3/crud3.module').then(m => m.Crud3Module),canActivate:[adminGuard] },
        { path: '**', redirectTo: '/notfound' }
    ])],
    exports: [RouterModule]
})
export class PagesRoutingModule { }
