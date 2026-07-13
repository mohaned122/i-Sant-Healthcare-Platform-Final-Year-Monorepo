import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { NotfoundComponent } from './demo/components/notfound/notfound.component';
import { AppLayoutComponent } from "./layout/app.layout.component";
import {ConsultationPatientComponent} from "./demo/components/consultation-patient/consultation-patient.component";
import {ConsultationMedecinComponent} from "./demo/components/consultation-medecin/consultation-medecin.component";
import {AdminProfileComponent} from "./demo/components/admin-profile/admin-profile.component";
import {AjouteAdminComponent} from "./demo/components/ajoute-admin/ajoute-admin.component";
import {CalendarComponent} from "./demo/components/calendar/calendar.component";
import {adminGuard} from "./Guards/admin.guard";
import {doctorGuard} from "./Guards/doctor.guard";
import {doctorPatientGuard} from "./Guards/doctor-patient.guard";
import {patientGuard} from "./Guards/patient.guard";
import {logedInGuard} from "./Guards/loged-in.guard";
import {DashbordPatientComponent} from "./demo/components/dashbord-patient/dashbord-patient.component";
import {ListAdminComponent} from "./demo/components/list-admin/list-admin.component";
import {NotificationComponent} from "./demo/components/notification/notification.component";
import {RoomComponent} from "./demo/components/room/room.component";

@NgModule({
    imports: [
        RouterModule.forRoot([
            { path: '', loadChildren: () => import('./demo/components/landing/landing.module').then(m => m.LandingModule) },
            {
                path: '', component: AppLayoutComponent,
                children: [
                    { path: 'dashbord', loadChildren: () => import('./demo/components/dashboard/dashboard.module').then(m => m.DashboardModule) ,canActivate:[doctorGuard]},
                    { path: 'uikit', loadChildren: () => import('./demo/components/uikit/uikit.module').then(m => m.UIkitModule) },
                    { path: 'documentation', loadChildren: () => import('./demo/components/documentation/documentation.module').then(m => m.DocumentationModule),canActivate:[logedInGuard] },
                    { path: 'pages', loadChildren: () => import('./demo/components/pages/pages.module').then(m => m.PagesModule) },
                    { path: 'consultation-patient', component:ConsultationPatientComponent ,canActivate:[patientGuard]},
                    { path: 'consultation-medecin', component:ConsultationMedecinComponent ,canActivate:[doctorGuard]},
                    { path: 'profileAdmin', component: AdminProfileComponent ,canActivate:[adminGuard]},
                    { path: 'ajoute-Admin', component: AjouteAdminComponent ,canActivate:[adminGuard]},
                    { path: 'dashbordPatient', component: DashbordPatientComponent ,canActivate:[patientGuard]},
                    { path: 'listAdmin', component: ListAdminComponent ,canActivate:[adminGuard]},
                    { path: 'Notification', component: NotificationComponent ,canActivate:[patientGuard]},
                    { path: 'calendar', component: CalendarComponent ,canActivate:[doctorPatientGuard]},
                    { path: 'room', component: RoomComponent ,canActivate:[patientGuard]},
                    { path: 'journaleAdmin', loadChildren: () => import('./demo/components/journaleAdmin/journaleAdmin.module').then(m => m.journaleAdminModule),canActivate:[adminGuard] }
                ]
            },
            { path: 'auth', loadChildren: () => import('./demo/components/auth/auth.module').then(m => m.AuthModule) },
            { path: 'landing', loadChildren: () => import('./demo/components/landing/landing.module').then(m => m.LandingModule) },
            { path: 'notfound', component: NotfoundComponent },
            { path: '**', redirectTo: '/notfound' },
        ], { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled', onSameUrlNavigation: 'reload' })
    ],
    exports: [RouterModule]
})
export class AppRoutingModule {
}
