import { Injectable } from '@angular/core';
import {User} from "../api/User";
import {Router} from "@angular/router";
import {HttpClient} from "@angular/common/http";
import { JwtHelperService } from '@auth0/angular-jwt';
import {SignUp} from "../api/SignUp";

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
        this.router.navigate(['/auth/login']);
    }

    isAdmin():Boolean{
        var role=localStorage.getItem("role");
        return (role == "ADMIN");
    }

    isDoctor():Boolean{
        var role=localStorage.getItem("role");
        return (role == "DOCTOR");
    }

    isPatient():Boolean{
        var role=localStorage.getItem("role");
        return (role == "PATIENT");
    }

    isDoctorPatient():Boolean{
        return (this.isDoctor() || this.isPatient());
    }

    isUser():Boolean{
        return (this.isDoctor() || this.isPatient() || this.isAdmin());
    }

    islogged():Boolean{
        return Boolean(localStorage.getItem("isloggedIn"));
    }

    login(user : User)
    {
        return this.http.post<User>(this.apiURL+'signin', user , {observe:'response'});
    }

    signup(user : SignUp)
    {
        return this.http.post<User>(this.apiURL+'signup', user , {observe:'response'});
    }

    modificationPass(pass:string,token:string){
        return this.http.post<any>(this.apiURL+'modificationPassword?pass='+pass+'&token='+token, null , {observe:'response'});
    }

    sendValidation(email:string){
        return this.http.post<any>(this.apiURL+'sendPasswordChange/'+email, null , {observe:'response'});
    }

    saveToken(jwt:string){
        localStorage.setItem('jwt',jwt);
        this.token = jwt;
        this.isloggedIn = true;
        this.decodeJWT();
    }

    loadToken() {
        this.token = localStorage.getItem('jwt');
        this.decodeJWT();
    }

    getToken():string {
        return this.token;
    }

    decodeJWT(){
        if (this.token == undefined)
            return;
        const decodedToken = this.helper.decodeToken(this.token);
        this.id = parseInt(localStorage.getItem("id"));
        this.roles = decodedToken.roles;
        this.email = decodedToken.email;
        this.loggedUser = decodedToken.sub;
    }
    isTokenExpired(): Boolean
    {
        return this.helper.isTokenExpired(this.token);
    }
    validation(code : string)
    {
        return this.http.get<any>(this.apiURL+'verifyEmail/'+code , {observe:'response'});
    }
}
