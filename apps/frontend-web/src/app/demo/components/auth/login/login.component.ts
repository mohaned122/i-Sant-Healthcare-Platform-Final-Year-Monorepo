import {Component, OnInit} from '@angular/core';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import {Router} from "@angular/router";
import {User} from "../../../api/User";
import {AuthService} from "../../../service/auth.service";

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
    user = new User();
    check: boolean = true;
    nom : string = '';
    err:boolean=false;

    constructor(public layoutService: LayoutService,private router: Router,private authService:AuthService) { }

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
        console.log("email:"+this.user.email+"/password:"+this.user.password+"/check:"+this.check);
       if ((this.check == true) && (this.user.email != null)) {
            // Stocker l'email et le mot de passe dans les cookies avec une durée de validité
           this.setRememberMe(this.user.email,this.user.password);
        }
    }

    log_in(login){
        this.rememberMe();
        console.log(login);
    }
    ngOnInit(): void {
        this.user.email = this.getRememberedEmail();
        this.user.password = this.getRememberedPassword();
        this.nom = this.user.email.substring(0,this.user.email.indexOf('@'));
    }
    onLoggedin()
    {
        this.authService.login(this.user).subscribe({
            next: (data:any) => {
                let jwToken = data.headers.get('Authorization')!;
                this.authService.saveToken(jwToken);
                localStorage.setItem("role",data.body.role);
                localStorage.setItem("id",data.body.id);
                localStorage.setItem("isloggedIn","true");
                if(localStorage.getItem("role")=="ADMIN")
                    this.router.navigate(['/profileAdmin']);
                else if(localStorage.getItem("role")=="DOCTOR")
                    this.router.navigate(['/dashbord']);
                    else
                        this.router.navigate(['/dashbordPatient']);
            },
            error: (err: any) => {
                this.err = true;
            }
        });
    }

    sendValidationCode(){
        this.authService.sendValidation(localStorage.getItem("rememberedEmail")).subscribe({
            next:(data:any)=>{
                console.log('done')
                this.router.navigate(['/auth/reset-password']);
            },
            error:(err:any)=>{
                console.log("nous avons un erreur dans l'univers")
            }
        })
    }

}
