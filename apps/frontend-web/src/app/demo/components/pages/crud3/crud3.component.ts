import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import {StaffService} from "../../../service/staff.service";

@Component({
    templateUrl: './crud3.component.html',
    providers: [MessageService]
})
export class Crud3Component implements OnInit {

    staff:any[]=[];

    constructor(private messageService: MessageService,private Staff:StaffService) { }

    ngOnInit() {
        this.Staff.getAllActive().subscribe({
        next:(data)=>{
            console.log(data);
            for (let item of data){
                this.staff.push(item);
            }
        },
        error:(err:any)=>{
            console.log(err)
        }
    })
    }


    DeleteStaff(email){
        this.Staff.deleteByEmail(email).subscribe({
            next:(data)=>{
                alert("compte bien supprimmer")
                console.log("we kill that account sir")
            },
            error:(err:any)=>{
                alert("impossible de supprimer ce compte puisque il a déja des rendez vous")
                console.log(err);
            }
        })
    }

    ActivezStaff(id:number){
        this.Staff.Activez(id).subscribe({
            next:(data)=>{
                alert("ce compte est finnalement activez")
                console.log("we active that account sir")
                window.location.reload();
            },
            error:(err:any)=>{
                alert("impossible d'activez ce account")
                console.log(err);
            }
        })
    }

}
