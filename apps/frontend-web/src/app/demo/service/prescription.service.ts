import { Injectable } from '@angular/core';
import {AuthService} from "./auth.service";
import {HttpClient, HttpHeaders} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class PrescriptionService {

  constructor(private authService:AuthService,private http:HttpClient) { }

    add(id:number,pres:any){
      /*
      * pres{
  "conseil": "",
  "Symptomes": "",
  "planTraitement": ""
}*/
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.post<any>("http://localhost:8080/api/v1/Prescription/addByConsultation/"+id,pres,{headers:httpHeaders});
    }
    get(id:number){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/Prescription/get/"+id,{headers:httpHeaders});
    }
}
