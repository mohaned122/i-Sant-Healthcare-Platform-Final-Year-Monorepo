import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LayoutService } from 'src/app/layout/service/app.layout.service';

@Component({
    selector: 'app-landing',
    templateUrl: './landing.component.html'
})
export class LandingComponent {
    items: any[] = [
        {
            label: 'Inscription Docteur',
            icon: 'pi pi-fw pi-sign-in',
            routerLink: ['/auth/sign-medecin1']
        },
        {
            label: 'Inscription patient',
            icon: 'pi pi-fw pi-sign-in',
            routerLink: ['/auth/sign-patient']
        }
    ];

    constructor(public layoutService: LayoutService, public router: Router) { }

}
