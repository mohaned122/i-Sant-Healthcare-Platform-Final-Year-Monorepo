import {Component, OnInit} from '@angular/core';
import { LayoutService } from 'src/app/layout/service/app.layout.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styles: [`
        :host ::ng-deep .pi-eye,
        :host ::ng-deep .pi-eye-slash {
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }
    `]
})
export class LoginComponent implements OnInit{

    //valCheck: string[] = ['remember'];

    password: string = "";
    email:string = "";
    check: boolean = true;
    nom : string = '';

    constructor(public layoutService: LayoutService) { }

    setRememberMe(email: string, password: string) {
        localStorage.setItem('rememberedEmail', email);
        localStorage.setItem('rememberedPassword', password);
    }

    clearRememberMe() {
        localStorage.removeItem('rememberedEmail');
        localStorage.removeItem('rememberedPassword');
    }

    getRememberedEmail(): string {
        return localStorage.getItem('rememberedEmail');
    }

    getRememberedPassword(): string {
        return localStorage.getItem('rememberedPassword');
    }

    rememberMe() {
        console.log("email:"+this.email+"/password:"+this.password+"/check:"+this.check);
       if ((this.check == true) && (this.email != null)) {
            // Stocker l'email et le mot de passe dans les cookies avec une durée de validité
           this.setRememberMe(this.email,this.password);
        }
    }

    ngOnInit(): void {
        this.email = this.getRememberedEmail();
        this.password = this.getRememberedPassword();
        this.nom = this.email.substring(0,this.email.indexOf('@'));
    }

}
