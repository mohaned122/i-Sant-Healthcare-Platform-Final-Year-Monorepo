import { Component } from '@angular/core';
import {PaginatorModule} from "primeng/paginator";
import {Router} from "@angular/router";
import {ButtonModule} from "primeng/button";

@Component({
  selector: 'app-room',
  standalone: true,
    imports: [
        PaginatorModule,
        ButtonModule
    ],
  templateUrl: './room.component.html',
  styleUrl: './room.component.scss'
})
export class RoomComponent {
    roomId!:number;
    constructor() {
    }
    navigateTo(){
        if(this.roomId != null && this.roomId != 0)
            window.location.href = 'http://localhost:4200/assets/demo/vedioCall/vedioCall.html?roomID=' + this.roomId;
        else
            alert("vous étes pas inviter encore")
    }
}
