import { Component, OnInit } from '@angular/core';
import { DataView } from 'primeng/dataview';
import {StaffService} from "../../../service/staff.service";
import {Router} from "@angular/router";
import {RendezVousService} from "../../../service/rendez-vous.service";
import {PhotoService} from "../../../service/photo.service";

@Component({
    templateUrl: './listdemo.component.html'
})
export class ListDemoComponent implements OnInit {

    rdv:any={
        'Staff':"",
        "patient":"",
        "date":new Date(),
        "etat":"WAITING"
    }

    imageToShow!:any;
    speciality:string="";
    adress:string="";
    idStaff:number;
    staff:any[]=[];
    nom:string="";
    rdvP:boolean=false;

    constructor(private photo:PhotoService,private staffService : StaffService,private router:Router,private rendez:RendezVousService) { }

    ngOnInit() {
        this.rdv.patient = localStorage.getItem('id');
        this.staffService.getAll().subscribe({
            next:(data)=>{
                console.log(data);
                for (let item of data){
                    this.staff.push(item);
                }
            },
            error:(err:any)=>{
                console.log(err)
            }
        })
    }

    voirProfile(id: number, email: string) {
        this.router.navigate(['/uikit/formlayout'], { queryParams: { idDoctor: id, email: email } });
    }


    addRdv(){
        this.rdv.Staff = this.idStaff;
        this.rendez.addRendezVous(this.rdv.patient,this.rdv.Staff,this.formatDate(this.rdv.date)).subscribe({
            next:(data)=>{
                console.log(data);
                alert("rendez vous bien enregistre")
                this.router.navigate(['/uikit/table']);
            },error:(err:any)=>{
                alert("error: donnée invalide");
                console.log(this.rdv)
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
    dialogOpen(id:number){
        this.rdvP=true;
        this.idStaff = id;
    }

    searchByAdressOrSpeciality(){
        this.staffService.getByAdressOrSpeciality(this.adress,this.speciality).subscribe({
            next:(data)=>{
                console.log(data);
                this.staff = data;
            },error:(err:any)=>{
                alert("error: donnée invalide");
                console.log(this.rdv)
            }
        })
    }

    searchByNom(){
        this.staffService.getByName(this.nom).subscribe({
            next:(data)=>{
                console.log(data);
                this.staff = data;
            },error:(err:any)=>{
                alert("error: donnée invalide");
                console.log(this.rdv)
            }
        })
    }

}
