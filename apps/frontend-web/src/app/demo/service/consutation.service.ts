import { Injectable } from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {AuthService} from "./auth.service";
import {HttpClient, HttpHeaders} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class ConsutationService {

  constructor(private route:ActivatedRoute,private authService:AuthService,private http:HttpClient) { }

    addConsultation(id:number){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.post<any>("http://localhost:8080/api/v1/Consultation/addByRendezVous?id="+id,null,{headers:httpHeaders});
    }

    getConsultation(id:number){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/Consultation/getConsultation/"+id,{headers:httpHeaders});
    }
}
