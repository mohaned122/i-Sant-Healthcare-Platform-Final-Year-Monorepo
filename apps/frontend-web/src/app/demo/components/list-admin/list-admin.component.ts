import {Component, OnInit} from '@angular/core';
import {TableModule} from "primeng/table";
import {AdminService} from "../../service/admin.service";

@Component({
  selector: 'app-list-admin',
  standalone: true,
    imports: [
        TableModule
    ],
  templateUrl: './list-admin.component.html',
  styleUrl: './list-admin.component.scss'
})
export class ListAdminComponent implements OnInit{

    admins:any;
    constructor(private adminService:AdminService) {
    }

    ngOnInit() {
        this.adminService.getAll().subscribe({
            next:(data:any)=>{
               this.admins = data;
            },
            error:(err:any)=>{
                console.log(err);
            }
        })
    }
}
