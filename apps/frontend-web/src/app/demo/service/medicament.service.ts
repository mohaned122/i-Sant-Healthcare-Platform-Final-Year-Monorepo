import { Injectable } from '@angular/core';
import {AuthService} from "./auth.service";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {UserGService} from "./user-g.service";

@Injectable({
  providedIn: 'root'
})
export class MedicamentService {

    constructor(private authService:AuthService,private http:HttpClient) { }

    getAllMedecament(){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any[]>("http://localhost:8080/api/v1/Medicament/names",{headers:httpHeaders});
    }
}
