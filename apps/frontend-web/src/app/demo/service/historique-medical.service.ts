import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";

@Injectable({
  providedIn: 'root'
})
export class HistoriqueMedicalService {

  constructor(private authService:AuthService,private http:HttpClient) { }

    getHistorique(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let email = localStorage.getItem("rememberedEmail");
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/historique/get/"+email,{headers:httpHeaders});
    }

    getHistoriqueByEmail(email:string){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/historique/get/"+email,{headers:httpHeaders});
    }
}
