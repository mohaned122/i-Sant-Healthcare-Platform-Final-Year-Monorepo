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

    AllRendezVousStaff(email:string){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any[]>("http://localhost:8080/api/v1/rendezvous/getByStaff/"+email,{headers:httpHeaders});
    }

    AllRendezVousPatientEtat(email:string,etat:string){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any[]>("http://localhost:8080/api/v1/rendezvous/byPatientEtat?email="+email+"&etat="+etat,{headers:httpHeaders});
    }

    addRendezVous(idPatient:number,idStaff:number,date:string){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.post<any>("http://localhost:8080/api/v1/rendezvous/creatbyPatientStaff?idPatient="+idPatient+"&idStaff="+idStaff+"&dateStr="+date,null,{headers:httpHeaders});
    }

    acceptRendezVous(idRendezVous:number,bool:number){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.put<any>("http://localhost:8080/api/v1/rendezvous/accept?id="+idRendezVous+"&bool="+bool,null,{headers:httpHeaders});
    }

    count(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/rendezvous/getGlobalCount",{headers:httpHeaders});
    }

    countByStaff(email:string){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/rendezvous/getEmailCount/"+email,{headers:httpHeaders});
    }
}
