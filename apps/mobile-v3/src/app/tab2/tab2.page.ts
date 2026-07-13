import {Component, OnInit} from '@angular/core';
import {DoctorsService} from "../services/doctors.service";
import {PhotoService} from "../services/photo.service";
import {RendezVousService} from "../services/rendez-vous.service";

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page implements OnInit{
  doctors!:any[];
  imageToShow!:any;
  nom!:string;
  speciality!:string;
  localisation!:string;
  address!:string;
  idPatient:number=0;
  date!:Date;
  idDoctor:number=0;
  ok!:boolean;
  constructor(private doc:DoctorsService,private photo:PhotoService,private rend:RendezVousService) {

  }
  getDoctors(){
    this.doc.getAll().subscribe({
      next:(data:any)=>{
        console.log(data)
        this.doctors = data;
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
  }
  ngOnInit(){
    this.getDoctors()
  }

  getDoctorsByNom(){
    this.doc.getByName(this.nom).subscribe({
      next:(data:any)=>{
        console.log(data)
        this.doctors = data;
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
  }

  getDoctorsBySpecialityOrLocalisation(){
    this.doc.getByAdressOrSpeciality(this.address, this.localisation).subscribe({
      next:(data:any)=>{
        console.log(data)
        this.doctors = data;
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
  }

  open(idStaff:number){
    this.ok = true;
    this.idDoctor = idStaff;
    this.idPatient = parseInt(localStorage.getItem('id')||'1');
  }

  addRDV(){
    this.rend.addRendezVous(this.idPatient,this.idDoctor,this.date.toString()).subscribe({
      next:(data:any)=>{
        console.log(data)
        alert("rendez vous bien enregistre")
        window.location.reload();
      },
      error:(err:any)=>{
        alert("error");
      }
    })
  }
}
