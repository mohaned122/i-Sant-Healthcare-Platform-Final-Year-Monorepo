import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { LayoutService } from './service/app.layout.service';
import {AuthService} from "../demo/service/auth.service";

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];

    constructor(public layoutService: LayoutService,public authService:AuthService) { }

    ngOnInit() {
        this.model = [
            {
                label: 'Home',
                items: [
                    { label: 'Dashboard',job:this.authService.isDoctor(), icon: 'pi pi-fw pi-home', routerLink: ['/dashbord'] },
                    { label: 'Dashboard',job:this.authService.isPatient(), icon: 'pi pi-fw pi-home', routerLink: ['/dashbordPatient'] },
                    { label: 'Profil', icon: 'pi pi-fw pi-user',job:this.authService.isAdmin(), routerLink: ['/profileAdmin'] }
                ]
            },
            {
                label: 'Menu',
                items: [
                    { label: 'Profil',job:this.authService.isDoctor(), icon: 'pi pi-fw pi-id-card', routerLink: ['/uikit/formlayout'] },
                    { label: 'profil',job:this.authService.isPatient(), icon: 'pi pi-fw pi-users', routerLink: ['/uikit/input'] },
                    { label: 'Rechercher Rendez-vous',job:this.authService.isPatient(), icon: 'pi pi-search', routerLink: ['/uikit/list'] },
                    { label: 'Mes fichiers',job:this.authService.isDoctor(), icon: 'pi pi-fw pi-file', routerLink: ['/uikit/file'] },
                    {label: 'Liste des patients',job:this.authService.isDoctor(),icon: 'pi pi-fw pi-pencil',routerLink: ['/pages/crud']},
                    { label: 'Blog',job:this.authService.isDoctorPatient(), icon: 'pi pi-fw pi-comment', url: ['http://localhost:8090/'] },
                    { label: 'Liste des rendez-vous',job:this.authService.isDoctorPatient(), icon: 'pi pi-fw pi-calendar', routerLink: ['/uikit/table'] },
                    { label: 'Analyses',job:(this.authService.isDoctor()||this.authService.isAdmin()), icon: 'pi pi-fw pi-chart-bar', routerLink: ['/uikit/charts'] },
                    { label: 'Consultation en ligne',job:this.authService.isDoctor(), icon: 'pi pi-fw pi-video', url: ['assets/demo/vedioCall/vedioCall.html'] },
                    { label: 'Mes medecins',job:this.authService.isPatient(), icon: 'pi pi-fw pi-users', routerLink: ['/pages/crud2'] },
                    { label: 'Agenda des rendez-vous', icon: 'pi pi-fw pi-calendar',job:this.authService.isDoctorPatient(), routerLink: ['/calendar'] },
                    { label: 'Demandes docteurs',job:this.authService.isAdmin(), icon: 'pi pi-fw pi-users', routerLink: ['/pages/crud3'] },
                    { label: 'Liste Admin',job:this.authService.isAdmin(), icon: 'pi pi-fw pi-users', routerLink: ['/listAdmin'] },
                    { label: 'Notification',job:this.authService.isPatient(), icon: 'pi pi-fw pi-bell', routerLink: ['/Notification'] },
                    { label: 'Journal',job:this.authService.isAdmin(), icon: 'pi pi-fw pi-users', routerLink: ['/journaleAdmin'] },
                    { label: 'Chambre',job:this.authService.isPatient(), icon: 'pi pi-fw pi-camera', routerLink: ['/room'] },
                    { label: 'Ajouter admin',job:this.authService.isAdmin(), icon: 'pi pi-fw pi-user-plus', routerLink: ['/ajoute-Admin'] }
                ]
            },
            {
                label: 'Plus I-way solution',
                items: [
                    {
                        label: 'A propos de nous',job:this.authService.isUser(), icon: 'pi pi-fw pi-question', routerLink: ['/documentation']
                    },
                    {
                        label: 'I-way tunisie',job:this.authService.isUser(), icon: 'pi pi-fw pi-link', url: ['https://iway-tn.com/']
                    }
                ]
            }
        ];
    }
}
