import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  email!:string;
  pass!:string;
  err:boolean=false;
  constructor(private route: ActivatedRoute,private router: Router) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const error = params['error'];

      if (error === '1') {
        // Handle the case when email or password is missing
        this.err = true;
        console.error("Email and password are incorrect.");
      } else {
        this.err=false;
      }
    });
  }

  OnLogedIn(){
    this.router.navigate(['/tabs/tabs/tab1'], { queryParams: { email: this.email,pass: this.pass  } });
  }
}
