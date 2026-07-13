import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {AuthService} from "../services/auth.service";
import {User} from "../api/User";
import {PatientService} from "../services/patient.service";
import {PhotoService} from "../services/photo.service";
import {RendezVousService} from "../services/rendez-vous.service";

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page implements OnInit{

  user = new User();
  nom!:string;
  prenom!:string;
  imageToShow!:any;
  RDV!:any[];
  constructor(private photo:PhotoService,private route: ActivatedRoute,private r:RendezVousService,private authService:AuthService,public router: Router,private patientService:PatientService) {}

  ngOnInit(): void {
    //get params
    this.route.queryParams.subscribe(params => {
      const email = params['email'];
      const password = params['pass'];

      if (!email || !password) {
        // Handle the case when email or password is missing
        console.error("Email and password are required.");
      } else {
        // Proceed with your logic
        console.log("done")
        localStorage.setItem("email",email);
        this.user.email = email;
        this.user.password = password;
      }
    });

    //authentification
    this.authService.login(this.user).subscribe({
      next: (data:any) => {
        let jwToken = data.headers.get('Authorization')!;
        this.authService.saveToken(jwToken);
        localStorage.setItem("role",data.body.role);
        localStorage.setItem("id",data.body.id);
        localStorage.setItem("isloggedIn","true");
        console.log("you made it");
      },
      error: (err: any) => {
        console.log(err);
        this.router.navigate(['/login'], { queryParams: { error: '1' } });
      }
    });
    this.getInfo();
    this.getRDV();
    this.getPhoto(localStorage.getItem("email")||"email");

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

  getRDV(){
    this.r.AllRendezVousPatient(localStorage.getItem("email") || "nothing").subscribe({
      next: (data) => {
        console.log(data)
        this.RDV = data;
      },
      error: (err: any) => { // fixed typo here
        console.log(err);
      }
    });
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

  linkTofacebook(){
    window.location.href = 'https://www.facebook.com';
  }
  linkToTwitter(){
    window.location.href = 'https://twitter.com/SanteI71044';
  }

  linkToYoutube(){
    window.location.href = 'https://www.youtube.com';
  }}
