import { Component } from '@angular/core';
import {ButtonModule} from "primeng/button";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-clear',
  standalone: true,
    imports: [
        ButtonModule,
        RouterLink
    ],
  templateUrl: './clear.component.html',
  styleUrl: './clear.component.scss'
})
export class ClearComponent {

}
