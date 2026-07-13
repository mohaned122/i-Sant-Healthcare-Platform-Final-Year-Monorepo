import { Component } from '@angular/core';
import {AuthService} from "../../../service/auth.service";
import {FormsModule} from "@angular/forms";
import {Router} from "@angular/router";

@Component({
  selector: 'app-validation-email',
  standalone: true,
    imports: [
        FormsModule
    ],
  templateUrl: './validation-email.component.html',
  styleUrl: './validation-email.component.scss'
})
export class ValidationEmailComponent {
    code!:string;
constructor(private auth:AuthService,private router:Router) {
}
OnValidation(){
    this.auth.validation(this.code).subscribe({
        next:(data:any)=>{
            console.log(data);
            localStorage.setItem("isloggedIn","true");
            this.router.navigate(['/dashbordPatient']);
        },error:(err:any)=>{
            console.log("error",err);
        }
    })
}
}
