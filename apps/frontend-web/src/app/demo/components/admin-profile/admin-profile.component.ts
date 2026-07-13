import {Component, OnInit} from '@angular/core';
import {AutoCompleteModule} from "primeng/autocomplete";
import {CalendarModule} from "primeng/calendar";
import {ChipsModule} from "primeng/chips";
import {DropdownModule} from "primeng/dropdown";
import {InputGroupAddonModule} from "primeng/inputgroupaddon";
import {InputGroupModule} from "primeng/inputgroup";
import {InputMaskModule} from "primeng/inputmask";
import {InputNumberModule} from "primeng/inputnumber";
import {InputTextModule} from "primeng/inputtext";
import {InputTextareaModule} from "primeng/inputtextarea";
import {MultiSelectModule} from "primeng/multiselect";
import {PaginatorModule} from "primeng/paginator";
import {ImageModule} from "primeng/image";
import {AdminService} from "../../service/admin.service";
import {PhotoService} from "../../service/photo.service";

@Component({
    selector: 'app-admin-profile',
    standalone: true,
    imports: [
        AutoCompleteModule,
        CalendarModule,
        ChipsModule,
        DropdownModule,
        InputGroupAddonModule,
        InputGroupModule,
        InputMaskModule,
        InputNumberModule,
        InputTextModule,
        InputTextareaModule,
        MultiSelectModule,
        PaginatorModule,
        ImageModule
    ],
    templateUrl: './admin-profile.component.html'
})
export class AdminProfileComponent implements OnInit{

    nom:string;

    value1: any;

    value2: any;

    value3: any;

    value4: any;

    value5: Date;

    value7: Date;

    value6: any;
    imageToShow!:any;
    constructor(private admiService:AdminService,private photo:PhotoService) {
    }
    ngOnInit(){
        this.admiService.getByMail(localStorage.getItem("rememberedEmail")).subscribe({
            next:(data)=>{
                this.value3=data.prenom;
                this.value1=data.id;
                this.value2 =data.cin;
                this.value4 = data.role
                this.value6 = data.tel;
                this.nom = data.nom;
                this.value5=new  Date(data.dateNaissance);
                this.value7 =new  Date(data.startWork);
            },
            error:(err:any)=>{
                console.log(err)
            }
        });
        this.getPhoto();
    }
    getPhoto(){
        this.photo.loadImage(localStorage.getItem('rememberedEmail')).subscribe({
            next: (data) => {
                this.createImageFromBlob(data);
            },
            error: (err: any) => {
                console.log("error",err)
            }
        })
    }

    createImageFromBlob(image: Blob) {
        let reader = new FileReader();
        reader.addEventListener("load", () => {
            this.imageToShow = reader.result;
        }, false);

        if (image) {
            reader.readAsDataURL(image);
        }
    }
    protected readonly console = console;
}
