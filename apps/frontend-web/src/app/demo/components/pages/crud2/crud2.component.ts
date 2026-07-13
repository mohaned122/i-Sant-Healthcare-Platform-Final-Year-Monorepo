import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import {StaffService} from "../../../service/staff.service";

@Component({
    templateUrl: './crud2.component.html',
    providers: [MessageService]
})
export class Crud2Component implements OnInit {

    medecins: any[] = [];

    medecin: any = {};

    selectedProducts: any[] = [];

    cols: any[] = [];

    constructor(private staffService:StaffService) { }

    ngOnInit() {
        this.staffService.getAllByPatient().subscribe({
            next:(data:any)=>{
                this.medecins = data;
            }
            ,error(err:any){
                console.log(err);
            }
        })

        this.cols = [
            { field: 'medecin', header: 'Medecin' },
            { field: 'genre', header: 'genre' },
            { field: 'speciality', header: 'speciality' },
            { field: 'Commentaires', header: 'Commentaires' },
        ];
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }
}
