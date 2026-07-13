import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { LayoutService } from './service/app.layout.service';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];

    constructor(public layoutService: LayoutService) { }

    ngOnInit() {
        this.model = [
            {
                label: 'Home',
                items: [
                    { label: 'Dashboard', icon: 'pi pi-fw pi-home', routerLink: ['/'] }
                ]
            },
            {
                label: 'Menu',
                items: [
                    { label: 'ProfileMedecin', icon: 'pi pi-fw pi-id-card', routerLink: ['/uikit/formlayout'] },
                    { label: 'profilePatients', icon: 'pi pi-fw pi-users', routerLink: ['/uikit/input'] },
                    { label: 'recharcher rendez-vous', icon: 'pi pi-search', routerLink: ['/uikit/list'] },
                    { label: 'Dossier medical', icon: 'pi pi-fw pi-file', routerLink: ['/uikit/file'] },
                    {label: 'List de patients',icon: 'pi pi-fw pi-pencil',routerLink: ['/pages/crud']},
                    { label: 'Messenger', icon: 'pi pi-fw pi-comment', routerLink: ['/messenger'] },
                    { label: 'list rendez-vous', icon: 'pi pi-fw pi-calendar', routerLink: ['/uikit/table'] },
                    { label: 'Analyses', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/uikit/charts'] },
                    { label: 'consultation patient', icon: 'pi pi-fw pi-heart', routerLink: ['/consultation-patient'] },
                    { label: 'consultation medecin', icon: 'pi pi-fw pi-book', routerLink: ['/consultation-medecin'] },
                    { label: 'consultation en ligne', icon: 'pi pi-fw pi-video', url: ['http://localhost:8080/index.html'] },
                    { label: 'list doctor', icon: 'pi pi-fw pi-users', routerLink: ['/pages/crud2'] },
                    { label: 'calendar', icon: 'pi pi-fw pi-calendar', routerLink: ['/calendar'] },
                    { label: 'profile admin', icon: 'pi pi-fw pi-user', routerLink: ['/profileAdmin'] },
                    { label: 'list demande docteur', icon: 'pi pi-fw pi-users', routerLink: ['/pages/crud3'] },
                    { label: 'journale admin', icon: 'pi pi-fw pi-users', routerLink: ['/journaleAdmin'] },
                    { label: 'ajoute admin', icon: 'pi pi-fw pi-user-plus', routerLink: ['/ajoute-Admin'] }
                ]
            },
            {
                label: 'Pages',
                icon: 'pi pi-fw pi-briefcase',
                items: [
                    {
                        label: 'Landing',
                        icon: 'pi pi-fw pi-globe',
                        routerLink: ['/landing']
                    },
                    {
                        label: 'Auth',
                        icon: 'pi pi-fw pi-user',
                        items: [
                            {
                                label: 'Log out',
                                icon: 'pi pi-fw pi-sign-out',
                                routerLink: ['/auth/login']
                            },
                            {
                                label: 'sign up medecin',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/auth/sign-medecin1']
                            },
                            {
                                label: 'sign up patient',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/auth/sign-patient']
                            },
                            {
                                label: 'reset password',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/auth/reset-password']
                            },
                            {
                                label: 'Error',
                                icon: 'pi pi-fw pi-times-circle',
                                routerLink: ['/auth/error']
                            },
                            {
                                label: 'payement',
                                icon: 'pi pi-fw pi-money-bill',
                                routerLink: ['/auth/payement']
                            },
                            {
                                label: 'Access Denied',
                                icon: 'pi pi-fw pi-lock',
                                routerLink: ['/auth/access']
                            }
                        ]
                    },
                    {
                        label: 'Not Found',
                        icon: 'pi pi-fw pi-exclamation-circle',
                        routerLink: ['/notfound']
                    }
                ]
            },
            {
                label: 'more I-way solution',
                items: [
                    {
                        label: 'about us', icon: 'pi pi-fw pi-question', routerLink: ['/documentation']
                    },
                    {
                        label: 'i-way home', icon: 'pi pi-fw pi-link', url: ['https://iway-tn.com/']
                    }
                ]
            }
        ];
    }
}
