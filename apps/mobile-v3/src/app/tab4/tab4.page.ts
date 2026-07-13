import { Component, OnInit } from '@angular/core';
import {AuthService} from "../services/auth.service";
import {PatientService} from "../services/patient.service";
import {PhotoService} from "../services/photo.service";

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
})
export class Tab4Page implements OnInit {

  constructor(private auth:AuthService,private patientService:PatientService,private photo:PhotoService) { }
  nom!:string;
  prenom!:string;
  imageToShow!:any;
  items:any[]=[];
  ngOnInit() {
    this.getInfo();
    this.items=[
      {name:"profile",icon:"accessibility-outline",color:"light",bg:"primary"},
      {name:"chat",icon:"chatbubbles-outline",color:"light",bg:"primary"},
      {name:"notification",icon:"alert-circle-outline",color:"light",bg:"primary"},
      {name:"settings",icon:"settings-outline",color:"light",bg:"primary"},
      {name:"home",icon:"home-outline",color:"light",bg:"primary"},
      {name:"log out",icon:"log-out-outline",color:"light",bg:"primary"}
    ]
    this.getPhoto(localStorage.getItem('email')||"nothing");
  }
  logout(){
    this.auth.logout();
  }

  getInfo(){
    this.patientService.profile().subscribe({
      next:(data)=>{
        console.log(data);
        this.nom = data.nom;
        this.prenom = data.prenom;
      },
      error:(err:any)=>{
        console.log(err);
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

  getPhoto(email:string){
    this.photo.loadImage(email).subscribe({
      next: (data) => {
        this.createImageFromBlob(data);
      },
      error: (err: any) => {
        console.log("error",err)
      }
    })
  }
}
