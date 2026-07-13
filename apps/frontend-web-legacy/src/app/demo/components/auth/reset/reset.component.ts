import { Component } from '@angular/core';
import {ButtonModule} from "primeng/button";
import {CalendarModule} from "primeng/calendar";
import {DividerModule} from "primeng/divider";
import {DropdownModule} from "primeng/dropdown";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {InputNumberModule} from "primeng/inputnumber";
import {InputTextModule} from "primeng/inputtext";
import {PasswordModule} from "primeng/password";
import {RippleModule} from "primeng/ripple";
import {SharedModule} from "primeng/api";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-reset',
  standalone: true,
    imports: [
        ButtonModule,
        CalendarModule,
        DividerModule,
        DropdownModule,
        FormsModule,
        InputNumberModule,
        InputTextModule,
        PasswordModule,
        ReactiveFormsModule,
        RippleModule,
        SharedModule,
        RouterLink
    ],
  templateUrl: './reset.component.html',
  styleUrl: './reset.component.scss'
})
export class ResetComponent {

    value1: any;

    value2: any;

    value3: any;

    value4: any;

    value5: any;

    value6: any;

    dis:boolean = true;

    passBool:boolean = true;

    disableFuction():void{
        this.dis = false;
    }

    boolFuction():void{
        this.passBool = false;
    }
}
