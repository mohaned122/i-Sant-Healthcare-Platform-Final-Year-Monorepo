import { Component,ViewChild } from '@angular/core';
import {CalendarModule} from "primeng/calendar";
import {ImageModule} from "primeng/image";
import {InputNumberModule} from "primeng/inputnumber";
import {InputTextModule} from "primeng/inputtext";
import {PaginatorModule} from "primeng/paginator";
import {FileUploadModule,FileUpload} from "primeng/fileupload";
import {SignUp} from "../../api/SignUp";
import {PasswordModule} from "primeng/password";
import {AuthService} from "../../service/auth.service";
import {Router} from "@angular/router";
import {DialogModule} from "primeng/dialog";
import {PhotoService} from "../../service/photo.service";

@Component({
  selector: 'app-ajoute-admin',
  standalone: true,
    imports: [
        CalendarModule,
        ImageModule,
        InputNumberModule,
        InputTextModule,
        PaginatorModule,
        FileUploadModule,
        PasswordModule,
        DialogModule
    ],
  templateUrl: './ajoute-admin.component.html'
})
export class AjouteAdminComponent {
    err:boolean=false;
    user:SignUp={
        adress: "",
        cin: "",
        dateNaissance: undefined,
        email: "",
        firstName: "",
        genre: "HOMME",
        lastName: "",
        password: "",
        role: "ADMIN",
        tel: "",
        sal:300,
    };

    sexe:string[]=['HOMME','Femme'];
    selectedfile!:File;
    date:Date=new Date();

    @ViewChild('fileUpload') fileUpload: FileUpload;

    constructor(private photo:PhotoService,private auth:AuthService,private router: Router) {
    }

    OnSignUp(){
        console.log(this.user);
        this.auth.signup(this.user).subscribe({
            next: (data:any) => {
                console.log(data)
                alert("admin enregistre avec succés sous le id:"+data.body.id)
            },
            error: (err: any) => {
                this.err=true;
                console.log(err);
            }
        });
        this.OnUpload();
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
