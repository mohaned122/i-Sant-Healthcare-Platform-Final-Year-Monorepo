import { Injectable } from '@angular/core';
import {AuthService} from "./auth.service";
import {HttpClient, HttpHeaders} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class MessagesService {

    constructor(private authService:AuthService,private http:HttpClient) { }

    add(idPatient:number,idStaff:number,msg:string){
        let obj:any={
            patient: idPatient,
            staff: idStaff,
            msg: msg
        }
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.post<any>("http://localhost:8080/api/v1/Message/add",obj,{headers:httpHeaders});
    }
    get(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let id = this.authService.id;
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/Message/allMessage/"+id,{headers:httpHeaders});
    }
}
