import {Component, OnInit} from '@angular/core';
import {PatientService} from "../../../service/patient.service";
import {Patient} from "../../../api/Patient";
import {HistoriqueMedicalService} from "../../../service/historique-medical.service";
import {PhotoService} from "../../../service/photo.service";

@Component({
    templateUrl: './inputdemo.component.html'
})
export class InputDemoComponent implements OnInit {
    patient:Patient;
    err:boolean=false;
    age:number = 0;
    imageToShow: any;
    imc:number = 23;
    history:any={}
    consultation:any[]=[];

    constructor(private patientService:PatientService,private his:HistoriqueMedicalService,private photo:PhotoService) { }

    ngOnInit() {
        this.getProfile();
        this.getHistory();
        this.getPhoto();
    }

    imcfunction():void{
      this.imc =   this.patient.poids/(this.patient.taille*this.patient.taille);
    }

    getProfile(){
    this.patientService.profile().subscribe({
            next: (data) => {
               console.log(data);
               this.patient= data;
                this.patient.dateNaissance = new Date(this.patient.dateNaissance);
            },
            error: (err: any) => {
                console.log(err)
                this.err = true;
            }
        });
    }

    getHistory(){
        this.his.getHistorique().subscribe({
            next: (data) => {
                console.log(data);
                this.history= data;
                this.consultation = this.history.consultationList;
            },
            error: (err: any) => {
                console.log(err)
                this.err = true;
            }
        });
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
}
