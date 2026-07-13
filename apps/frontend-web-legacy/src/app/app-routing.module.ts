import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { NotfoundComponent } from './demo/components/notfound/notfound.component';
import { AppLayoutComponent } from "./layout/app.layout.component";
import {MessengerComponent} from "./demo/components/messenger/messenger.component";
import {ConsultationPatientComponent} from "./demo/components/consultation-patient/consultation-patient.component";
import {ConsultationMedecinComponent} from "./demo/components/consultation-medecin/consultation-medecin.component";
import {AdminProfileComponent} from "./demo/components/admin-profile/admin-profile.component";
import {AjouteAdminComponent} from "./demo/components/ajoute-admin/ajoute-admin.component";
import {CalendarComponent} from "./demo/components/calendar/calendar.component";

@NgModule({
    imports: [
        RouterModule.forRoot([
            {
                path: '', component: AppLayoutComponent,
                children: [
                    { path: '', loadChildren: () => import('./demo/components/dashboard/dashboard.module').then(m => m.DashboardModule) },
                    { path: 'uikit', loadChildren: () => import('./demo/components/uikit/uikit.module').then(m => m.UIkitModule) },
                    { path: 'documentation', loadChildren: () => import('./demo/components/documentation/documentation.module').then(m => m.DocumentationModule) },
                    { path: 'pages', loadChildren: () => import('./demo/components/pages/pages.module').then(m => m.PagesModule) },
                    { path: 'messenger', component:MessengerComponent },
                    { path: 'consultation-patient', component:ConsultationPatientComponent },
                    { path: 'consultation-medecin', component:ConsultationMedecinComponent },
                    { path: 'profileAdmin', component: AdminProfileComponent },
                    { path: 'ajoute-Admin', component: AjouteAdminComponent },
                    { path: 'calendar', component: CalendarComponent },
                    { path: 'journaleAdmin', loadChildren: () => import('./demo/components/journaleAdmin/journaleAdmin.module').then(m => m.journaleAdminModule) }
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
