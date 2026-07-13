import {Component} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {ChipsModule} from "primeng/chips";
import {NgStyle} from "@angular/common";
import {ButtonModule} from "primeng/button";
import {PasswordModule} from "primeng/password";
import {AutoCompleteModule} from "primeng/autocomplete";
import {CalendarModule} from "primeng/calendar";
import {DropdownModule} from "primeng/dropdown";
import {InputGroupAddonModule} from "primeng/inputgroupaddon";
import {InputGroupModule} from "primeng/inputgroup";
import {InputMaskModule} from "primeng/inputmask";
import {InputNumberModule} from "primeng/inputnumber";
import {InputTextareaModule} from "primeng/inputtextarea";
import {MultiSelectModule} from "primeng/multiselect";
import {DividerModule} from "primeng/divider";
import {SpeedDialModule} from "primeng/speeddial";
import {RippleModule} from "primeng/ripple";
import {SignUp} from "../../../api/SignUp";
import {Router} from "@angular/router";

@Component({
  selector: 'app-sign-medecin1',
  standalone: true,
    imports: [
        FormsModule,
        ChipsModule,
        NgStyle,
        ButtonModule,
        PasswordModule,
        AutoCompleteModule,
        CalendarModule,
        DropdownModule,
        InputGroupAddonModule,
        InputGroupModule,
        InputMaskModule,
        InputNumberModule,
        InputTextareaModule,
        MultiSelectModule,
        DividerModule,
        SpeedDialModule,
        RippleModule
    ],
  templateUrl: './sign-medecin1.component.html',
  styleUrl: './sign-medecin1.component.scss'
})
export class SignMedecin1Component{


    user:SignUp={
        cin: "",
        dateNaissance: undefined,
        email: "",
        firstName: "",
        genre: "HOMME",
        lastName: "",
        password: "",
        role: "DOCTOR",
        tel: ""
    };

    constructor(private router:Router) {
    }

    toNextLevel(){
        if(this.user.firstName == "" || this.user.lastName == ""||this.user.email == ""){
            alert("remplir tout les champs")
        }else if(this.user.password.length<7){
            alert("mot de passe est non valid")
        }else{
            localStorage.setItem("medecin", JSON.stringify(this.user));
            this.router.navigate(['/auth/sign-medecin2']);
        }

    }
}
