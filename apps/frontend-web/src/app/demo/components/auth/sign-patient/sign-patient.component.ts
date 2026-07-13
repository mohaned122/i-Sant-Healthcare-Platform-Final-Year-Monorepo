import {Component, OnInit} from '@angular/core';
import {ButtonModule} from "primeng/button";
import {FormsModule} from "@angular/forms";
import {InputTextModule} from "primeng/inputtext";
import {PaginatorModule} from "primeng/paginator";
import {PasswordModule} from "primeng/password";
import {RippleModule} from "primeng/ripple";
import {FileUploadModule} from "primeng/fileupload";
import {CalendarModule} from "primeng/calendar";
import {SignUp} from "../../../api/SignUp";
import {AuthService} from "../../../service/auth.service";
import {Router} from "@angular/router";
import {PhotoService} from "../../../service/photo.service";

@Component({
    selector: 'app-sign-patient',
    standalone: true,
    imports: [
        ButtonModule,
        FormsModule,
        InputTextModule,
        PaginatorModule,
        PasswordModule,
        RippleModule,
        FileUploadModule,
        CalendarModule
    ],
    templateUrl: './sign-patient.component.html',
    styleUrl: './sign-patient.component.scss'
})
export class SignPatientComponent implements OnInit{
    user:SignUp={
        adress: "",
        cin: "",
        dateNaissance: undefined,
        email: "",
        firstName: "",
        genre: "HOMME",
        lastName: "",
        password: "",
        poids: 0,
        role: "PATIENT",
        taille: 0,
        tel: ""
    };
    date!:Date;
    sexe:string[]=['HOMME','Femme'];
    selectedfile!:File;
    constructor(private auth:AuthService,private router: Router,private photo:PhotoService) {
    }

    ngOnInit() {

    }
    OnSignUp(){
        if(this.checkSignUpObject(this.user)){
            this.setRememberMe(this.user.email,this.user.password);
            this.user.dateNaissance = this.formatDate(this.date);
            console.log(this.user);
            this.auth.signup(this.user).subscribe({
                next: (data:any) => {
                    console.log(data)
                    console.log(data)
                    let jwToken ="Bearer "+ data.body.token;
                    this.auth.saveToken(jwToken);
                    localStorage.setItem("role",data.body.role);
                    localStorage.setItem("id",data.body.id);
                    localStorage.setItem("isloggedIn","false");
                    if(localStorage.getItem("role")=="ADMIN")
                        this.router.navigate(['/profileAdmin']);
                    else if(localStorage.getItem("role")=="DOCTOR")
                        this.router.navigate(['/dashbord']);
                    else
                        this.router.navigate(['/auth/validation']);
                },
                error: (err: any) => {
                    console.log(err);
                    alert("donnée non valid")
                }
            });
            this.OnUpload();
        }else{
            alert("remplez tous les champs s'il vous plait")
        }
    }

    setRememberMe(email: string, password: string) {
        localStorage.setItem('rememberedEmail', email);
        localStorage.setItem('rememberedPassword', password);
    }

    formatDate(date: Date): string {
        console.log(date)
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-indexed
        const day = date.getDate().toString().padStart(2, '0');

        return year + '-' + month + '-' + day;
    }


    checkSignUpObject(signUp: SignUp): boolean {
        if (!signUp.adress || !signUp.email || !signUp.firstName ||
            !signUp.lastName || !signUp.password) {
            return false;
        }
        return true;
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
