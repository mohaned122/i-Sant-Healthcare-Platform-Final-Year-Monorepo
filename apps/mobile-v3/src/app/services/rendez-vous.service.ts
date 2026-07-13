import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";

@Injectable({
  providedIn: 'root'
})
export class RendezVousService {

  constructor(private authService:AuthService,private http:HttpClient) { }
  AllRendezVousPatient(email:string){
    this.authService.loadToken();
    let jwt = this.authService.getToken();
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.get<any[]>("http://localhost:8080/api/v1/rendezvous/getByPatient/"+email,{headers:httpHeaders});
  }
  addRendezVous(idPatient:number,idStaff:number,date:string){
    this.authService.loadToken();
    let jwt = this.authService.getToken();
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.post<any>("http://localhost:8080/api/v1/rendezvous/creatbyPatientStaff?idPatient="+idPatient+"&idStaff="+idStaff+"&dateStr="+date,null,{headers:httpHeaders});
  }
}
