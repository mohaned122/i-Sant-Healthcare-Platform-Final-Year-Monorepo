import {Component, OnInit} from '@angular/core';
import {ButtonModule} from "primeng/button";
import {CalendarModule} from "primeng/calendar";
import {DividerModule} from "primeng/divider";
import {DropdownModule} from "primeng/dropdown";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {InputNumberModule} from "primeng/inputnumber";
import {InputTextModule} from "primeng/inputtext";
import {PasswordModule} from "primeng/password";
import {RippleModule} from "primeng/ripple";
import {SharedModule} from "primeng/api";
import {Router, RouterLink} from "@angular/router";
import {AuthService} from "../../../service/auth.service";

@Component({
  selector: 'app-reset',
  standalone: true,
    imports: [
        ButtonModule,
        CalendarModule,
        DividerModule,
        DropdownModule,
        FormsModule,
        InputNumberModule,
        InputTextModule,
        PasswordModule,
        ReactiveFormsModule,
        RippleModule,
        SharedModule,
        RouterLink
    ],
  templateUrl: './reset.component.html',
  styleUrl: './reset.component.scss'
})
export class ResetComponent{

    value5: string;

    value6: string;

    value7: number;
    constructor(private auth:AuthService,private router: Router) {
    }

    modificationPassword(){
        var pass = this.value5;
        var token = this.value7;
        if(pass == this.value6 && pass.length > 6){
            this.auth.modificationPass(pass, token.toString()).subscribe({
                next:(data:any)=>{
                    localStorage.setItem("rememberedPassword",data);
                    this.router.navigate(['/auth/login']);
                },
                error:(err:any)=>{
                    console.log(err);
                    if(err.status == 200){
                        alert("done")
                        this.router.navigate(['/auth/login']);
                    }
                    else{
                        window.alert("le code de validation est invalide");
                        this.router.navigate(['/']);
                    }
                }
            })
        }else {
            alert("le mot de passe ne correspond pas")
        }

    }
}
