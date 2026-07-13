import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";
import {ActivatedRoute} from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class StaffService {

  constructor(private route:ActivatedRoute,private authService:AuthService,private http:HttpClient) { }
    getAll(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/staff/getAll",{headers:httpHeaders});
    }

    getAllActive(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/staff/getAllActive",{headers:httpHeaders});
    }

    Activez(id:number){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/staff/active/"+id,{headers:httpHeaders});
    }

    getById(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let id = this.authService.id;
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/staff/getById/"+id,{headers:httpHeaders});
    }
    getAllByPatient(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let id = this.authService.id;
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/staff/getAllByPatient/"+id,{headers:httpHeaders});
    }
    getByQuery(){
        let id ;
        this.route.queryParams.subscribe(
            params=>{
                id = params['idDoctor']
            }
        );
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/staff/getById/"+id,{headers:httpHeaders});
    }

    deleteByEmail(email){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.delete<any>("http://localhost:8080/api/v1/staff/delete/"+email,{headers:httpHeaders});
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
    count(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/staff/counting",{headers:httpHeaders});
    }

    specialityCount(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/staff/specialityCount",{headers:httpHeaders});
    }
}
