import { Component } from '@angular/core';
import {ButtonModule} from "primeng/button";
import {DropdownModule} from "primeng/dropdown";
import {InputTextModule} from "primeng/inputtext";
import {InputTextareaModule} from "primeng/inputtextarea";
import {PaginatorModule} from "primeng/paginator";
import {RippleModule} from "primeng/ripple";
import {FileUploadModule} from "primeng/fileupload";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-sign-medecin3',
  standalone: true,
    imports: [
        ButtonModule,
        DropdownModule,
        InputTextModule,
        InputTextareaModule,
        PaginatorModule,
        RippleModule,
        FileUploadModule,
        RouterLink
    ],
  templateUrl: './sign-medecin3.component.html',
  styleUrl: './sign-medecin3.component.scss'
})
export class SignMedecin3Component {

}
