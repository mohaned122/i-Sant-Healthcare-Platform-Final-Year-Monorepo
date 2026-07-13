import {Component, OnInit} from '@angular/core';
import {ScrollPanelModule} from "primeng/scrollpanel";
import {AvatarModule} from "primeng/avatar";
import {DatePipe, NgForOf} from "@angular/common";
import {ButtonModule} from "primeng/button";
import {MessagesService} from "../../service/messages.service";

@Component({
  selector: 'app-notification',
  standalone: true,
    imports: [
        ScrollPanelModule,
        AvatarModule,
        DatePipe,
        NgForOf,
        ButtonModule
    ],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent implements OnInit{

    notification:any[]=[];
    protected readonly Date = Date;
    constructor(private msg:MessagesService) {
    }
    ngOnInit() {
        this.msg.get().subscribe({
            next:(data:any)=>{
                this.notification = data;
            },
            error:(err:any)=>{
                console.log(err);
            }
        })
    }
}
