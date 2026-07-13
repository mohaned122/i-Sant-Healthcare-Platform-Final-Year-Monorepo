import { Component } from '@angular/core';
import {ButtonModule} from "primeng/button";
import {FormsModule} from "@angular/forms";
import {InputTextModule} from "primeng/inputtext";
import {PaginatorModule} from "primeng/paginator";
import {PasswordModule} from "primeng/password";
import {RippleModule} from "primeng/ripple";
import {FileUploadModule} from "primeng/fileupload";
import {CalendarModule} from "primeng/calendar";

@Component({
  selector: 'app-sign-patient',
  standalone: true,
    imports: [
        ButtonModule,
        FormsModule,
        InputTextModule,
        PaginatorModule,
        PasswordModule,
        RippleModule,
        FileUploadModule,
        CalendarModule
    ],
  templateUrl: './sign-patient.component.html',
  styleUrl: './sign-patient.component.scss'
})
export class SignPatientComponent {
    dates:Date;
}
