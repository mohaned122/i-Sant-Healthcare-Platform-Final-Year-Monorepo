import { Injectable } from '@angular/core';
import {AuthService} from "./auth.service";
import {HttpClient, HttpHeaders} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class UserGService {
  constructor(private authService:AuthService,private http:HttpClient) { }

    userByEmail(email:string){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let id = this.authService.id;
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any>("http://localhost:8080/api/v1/users/getByMail/"+email,{headers:httpHeaders});
    }
}
