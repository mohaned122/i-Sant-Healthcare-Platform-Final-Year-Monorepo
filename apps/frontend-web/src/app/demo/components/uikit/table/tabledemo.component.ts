import {Component, OnInit, ViewChild, ElementRef} from '@angular/core';
import { MessageService, ConfirmationService } from 'primeng/api';
import {RendezVousService} from "../../../service/rendez-vous.service";
import {Router} from "@angular/router";
import {ConsutationService} from "../../../service/consutation.service";



@Component({
    templateUrl: './tabledemo.component.html',
    providers: [MessageService, ConfirmationService]
})
export class TableDemoComponent implements OnInit {
    rendez_vous:any[]=[];

    idRend!:number;

    statuses: any[] = [];

    @ViewChild('filter') filter!: ElementRef;

    constructor(private consult:ConsutationService,private router:Router,private rendVous:RendezVousService,private confirmationService: ConfirmationService, private messageService: MessageService) { }

    ngOnInit() {
        if(localStorage.getItem("role") == "PATIENT"){
            this.rendVous.AllRendezVousPatient(localStorage.getItem("rememberedEmail")).subscribe({
                next:(data)=>{
                    console.log(data);
                    this.rendez_vous = data;
                },error:(err:any)=>{
                    console.log(err);
                }
            })
        }else{
            this.rendVous.AllRendezVousStaff(localStorage.getItem("rememberedEmail")).subscribe({
                next:(data)=>{
                    console.log(data);
                    this.rendez_vous = data;
                },error:(err:any)=>{
                    console.log(err);
                }
            })
        }
    }

    getcolor(val:string){
        if(val == "ACCEPT")
            return "success";
        else  if(val == "WAITING")
            return "warning";
        else
            return "danger";
    }

    confirm(id:number) {
        this.confirmationService.confirm({
            header: 'Confirmation Rendez Vous',
            message: "S'il vous plait confirmez pour compliter la procedure",
            acceptIcon: 'pi pi-check mr-2',
            rejectIcon: 'pi pi-times mr-2',
            rejectButtonStyleClass: 'p-button-sm',
            acceptButtonStyleClass: 'p-button-outlined p-button-sm',
            accept: () => {
                this.acceptRendezVous(id,1);
                this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
                window.location.reload();
            },
            reject: () => {
                this.acceptRendezVous(id,0);
                this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
                window.location.reload();
            }
        });
    }

    acceptRendezVous(id:number,bool:number){
        this.rendVous.acceptRendezVous(id, bool).subscribe({
            next:(data)=>{
                return true
            },
            error:(err:any)=>{
                console.log(err)
            return false;
        }
        });
    }

    consultation(etat:string,item:any){

        if(etat == 'ACCEPT'){
            if (localStorage.getItem("role")=="PATIENT"){
                this.router.navigate(['/consultation-patient'],{ queryParams: { rdv:  JSON.stringify(item) }})
            }else{
                let id:number = -1;
                this.consult.addConsultation(item.id).subscribe({
                    next:(data)=>{
                        id = data;
                    },
                    error:(err:any)=>{
                        console.log(err)
                    }
                })
                this.router.navigate(['/consultation-medecin'], { queryParams: { rdv:  JSON.stringify(item) ,idConsultation:id} });
            }
        }else{
            alert("ce espace est ouvert seulement si le rendez vous accepter attendu s'il veux plais")
        }
    }

    protected readonly localStorage = localStorage;
}
