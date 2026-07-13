import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";
import {UserGService} from "./user-g.service";

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  constructor(private authService:AuthService,private http:HttpClient,private userService:UserGService) { }
    getAllNote(email:string){
        this.authService.loadToken();
        let jwt = this.authService.getToken();
        let httpHeaders = new HttpHeaders({"Authorization":jwt})
        return this.http.get<any[]>("http://localhost:8080/api/v1/Note/get/"+email,{headers:httpHeaders});
    }
    addNote(email:string,contenu:string){
      let note = {
          "contenu":contenu,
          "date":Date.now()
      }
      this.authService.loadToken();
      let jwt = this.authService.getToken();
      let httpHeaders = new HttpHeaders({"Authorization":jwt})
      return this.http.post<any>("http://localhost:8080/api/v1/Note/addBy/"+email,note,{headers:httpHeaders});
    }
}
