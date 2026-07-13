import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";
import {Patient} from "../api/Patient";

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  constructor(private authService:AuthService,private http:HttpClient) { }

    profile(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let id = this.authService.id;
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/patient/getById/"+id,{headers:httpHeaders});
    }
    count(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/patient/counting",{headers:httpHeaders});
    }
}
