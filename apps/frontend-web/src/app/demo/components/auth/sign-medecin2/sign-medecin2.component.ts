import { Component } from '@angular/core';
import {ButtonModule} from "primeng/button";
import {CalendarModule} from "primeng/calendar";
import {DividerModule} from "primeng/divider";
import {DropdownModule} from "primeng/dropdown";
import {FormsModule} from "@angular/forms";
import {InputNumberModule} from "primeng/inputnumber";
import {InputTextModule} from "primeng/inputtext";
import {PaginatorModule} from "primeng/paginator";
import {PasswordModule} from "primeng/password";
import {RippleModule} from "primeng/ripple";
import {SharedModule} from "primeng/api";
import {Router, RouterLink} from "@angular/router";
import {InputTextareaModule} from "primeng/inputtextarea";
import {SignUp} from "../../../api/SignUp";
import {AuthService} from "../../../service/auth.service";
import {PhotoService} from "../../../service/photo.service";

@Component({
  selector: 'app-sign-medecin2',
  standalone: true,
    imports: [
        ButtonModule,
        CalendarModule,
        DividerModule,
        DropdownModule,
        FormsModule,
        InputNumberModule,
        InputTextModule,
        PaginatorModule,
        PasswordModule,
        RippleModule,
        SharedModule,
        RouterLink,
        InputTextareaModule
    ],
  templateUrl: './sign-medecin2.component.html',
  styleUrl: './sign-medecin2.component.scss'
})
export class SignMedecin2Component {

    user:SignUp;
    selectedfile!:File;
    constructor(private router:Router,private auth:AuthService,private photo:PhotoService) {
        this.user = JSON.parse(localStorage.getItem("medecin"));
        this.user.num_bereau_ordre = "";
        this.user.adress ="";
        this.user.cnam="";
        this.user.certification="";
        this.user.speciality="";
    }

    ngOnInit() {
        if(localStorage.getItem("user") == null){
            console.log(localStorage.getItem("user"))
        }
    }
    OnSignUp(){
        if(this.user.speciality !="" && this.user.certification != "" && this.user.cnam != "" && this.user.adress !=""){
            this.setRememberMe(this.user.email,this.user.password);
            console.log(this.user);
            this.auth.signup(this.user).subscribe({
                next: (data:any) => {
                    console.log(data)
                    console.log(data)
                    let jwToken ="Bearer "+ data.body.token;
                    this.auth.saveToken(jwToken);
                    localStorage.setItem("isloggedIn","false");
                        this.router.navigate(['/auth/sign-medecin3']);
                },
                error: (err: any) => {
                    console.log(err);
                    alert("information déja utiliser,vous pouvez appelez ou relancez le processus");
                    this.router.navigate(['/auth/sign-medecin1']);
                }
            });
            this.OnUpload()
        }else{
            alert("remplir tout les champs")
        }

    }

    setRememberMe(email: string, password: string) {
        localStorage.setItem('rememberedEmail', email);
        localStorage.setItem('rememberedPassword', password);
    }
    onSelectChange(event) {
        this.selectedfile =<File> event.target.files[0];
    }
    OnUpload(){
        const fd = new FormData();
        fd.append('file',this.selectedfile,this.selectedfile.name);
        fd.append('email',this.user.email);
        this.photo.uploadFile(fd).subscribe({
            next:(data)=>{
                console.log(data)
            },error:(err:any)=>{
                console.log(err)
            }
        })
    }
}
