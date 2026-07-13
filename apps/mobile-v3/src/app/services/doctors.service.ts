import { Injectable } from '@angular/core';
import {AuthService} from "./auth.service";
import {HttpClient, HttpHeaders} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class DoctorsService {

  constructor(private authService:AuthService,private http:HttpClient) { }
  getAll(){
    this.authService.loadToken();
    let jwt = this.authService.getToken();
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.get<any>("http://localhost:8080/api/v1/staff/getAll",{headers:httpHeaders});
  }

  getByName(nom:string){
    this.authService.loadToken();
    let jwt = this.authService.getToken();
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.get<any>("http://localhost:8080/api/v1/staff/getAllByNom?nom="+nom,{headers:httpHeaders});
  }

  getByAdressOrSpeciality(adresse:string,speciality:string){
    this.authService.loadToken();
    let jwt = this.authService.getToken();
    let httpHeaders = new HttpHeaders({"Authorization":jwt})
    return this.http.get<any>("http://localhost:8080/api/v1/staff/getAllByAdressSpeciality?adresse="+adresse+"&speciality="+speciality,{headers:httpHeaders});
  }
}
