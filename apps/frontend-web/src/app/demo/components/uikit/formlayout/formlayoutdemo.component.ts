import { Component } from '@angular/core';
import {PhotoService} from "../../../service/photo.service";
import {StaffService} from "../../../service/staff.service";
import {ActivatedRoute, Router} from "@angular/router";
import {RendezVousService} from "../../../service/rendez-vous.service";

@Component({
    templateUrl: './formlayoutdemo.component.html'
})
export class FormLayoutDemoComponent {

    rendezVous: any = {};


    idStaff!:number;
    imageToShow!:any;
    patient!:number;
    etat:string="WAITING"
    doctor:any={};
    date:Date ;
    btnRDV:boolean;

    display: boolean = false;

    galleriaResponsiveOptions: any[] = [
        {
            breakpoint: '1024px',
            numVisible: 5
        },
        {
            breakpoint: '960px',
            numVisible: 4
        },
        {
            breakpoint: '768px',
            numVisible: 3
        },
        {
            breakpoint: '560px',
            numVisible: 1
        }
    ];
    constructor(private photo:PhotoService,private staffService:StaffService,private router:Router,private rendez:RendezVousService,private route:ActivatedRoute,) { }

    ngOnInit() {
        //charger photo

        if(localStorage.getItem("role")=="DOCTOR")
        {
            //charger page si le role Doctor
            this.staffService.getById().subscribe({
                next:(data)=>{
                    this.doctor=data;
                },
                error:(err:any)=>{
                    console.log(err)
                }
            });
        }else{
            this.patient = parseInt(localStorage.getItem("id"));
            this.btnRDV = (localStorage.getItem("role")=="PATIENT")
            this.staffService.getByQuery().subscribe({
                next:(data)=>{
                    this.doctor=data;
                    this.idStaff = data.id;
                },
                error:(err:any)=>{
                    console.log(err)
                }
            })
        }
        this.getPhoto();
    }

    addRdv(){
        this.rendez.addRendezVous(this.patient,this.idStaff,this.formatDate(this.date)).subscribe({
            next:(data)=>{
                console.log(data);
                alert("rendez vous bien enregistre")
                this.router.navigate(['/uikit/table']);
            },error:(err:any)=>{
                alert("error: donnée invalide");
                console.log(err)
            }
        })
    }
    formatDate(date: Date): string {
        console.log(date)
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-indexed
        const day = date.getDate().toString().padStart(2, '0');

        return year + '-' + month + '-' + day;
    }

    getPhoto(){
        let email = "";
        if(localStorage.getItem('role')=="DOCTOR"){
            email = localStorage.getItem('rememberedEmail');
        }else{
            this.route.queryParams.subscribe(
                params=>{
                    email = params['email']
                }
            );
        }
        this.photo.loadImage(email).subscribe({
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

}
