import { Injectable } from '@angular/core';
import {Router} from "@angular/router";
import {HttpClient} from "@angular/common/http";
import {JwtHelperService} from "@auth0/angular-jwt";
import {User} from "../api/User";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  apiURL: string = 'http://localhost:8080/api/v1/auth/';
  token!:string;
  email!:string;
  id!:number;

  public loggedUser!:string;

  public isloggedIn: Boolean = false;
  public roles!:string[];

  constructor(private router: Router,private  http:HttpClient,private helper : JwtHelperService) { }
  logout() {
    console.log("log out");
    this.loggedUser = undefined!;
    this.roles = undefined!;
    this.token= undefined!;
    this.isloggedIn = false;
    localStorage.removeItem('jwt');
    localStorage.removeItem('role');
    localStorage.removeItem('isloggedIn')
    this.router.navigate(['/login']);
  }


  islogged():Boolean{
    return Boolean(localStorage.getItem("isloggedIn"));
  }

  login(user : User)
  {
    return this.http.post<User>(this.apiURL+'signin', user , {observe:'response'});
  }

  saveToken(jwt:string){
    localStorage.setItem('jwt',jwt);
    this.token = jwt;
    this.isloggedIn = true;
    this.decodeJWT();
  }

  loadToken() {
    this.token = this.token = localStorage.getItem("jwt") as string;
    this.decodeJWT();
  }

  getToken():string {
    return this.token;
  }

  decodeJWT(){
    if (this.token == undefined)
      return;
    const decodedToken = this.helper.decodeToken(this.token);
    const idString = localStorage.getItem("id") ?? '0'; // Using '0' as a default value
    this.id = parseInt(idString);
    this.roles = decodedToken.roles;
    this.email = decodedToken.email;
    this.loggedUser = decodedToken.sub;
  }
  isTokenExpired(): Boolean
  {
    return this.helper.isTokenExpired(this.token);
  }
  isPatient():Boolean{
    var role=localStorage.getItem("role");
    return (role == "PATIENT");
  }

}
