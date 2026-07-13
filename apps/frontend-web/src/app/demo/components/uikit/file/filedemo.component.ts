import {Component, OnInit} from '@angular/core';
import {MessageService, TreeNode} from 'primeng/api';
import {NodeService} from "../../../service/node.service";
import {StaffService} from "../../../service/staff.service";
import {MedicalDocumentsService} from "../../../service/medical-documents.service";
import {HistoriqueMedicalService} from "../../../service/historique-medical.service";

@Component({
    templateUrl: './filedemo.component.html',
    providers: [MessageService]
})
export class FileDemoComponent implements OnInit{

    files2: TreeNode[] = [];

    cols: any[] = [];

    uploadedFiles: any[] = [];


    constructor(private docs:MedicalDocumentsService,private historique:HistoriqueMedicalService,private messageService: MessageService,private nodeService: NodeService,private staffService:StaffService) {}

    onUpload(event: any) {
        for (const file of event.files) {
            this.uploadedFiles.push(file);
        }

        this.messageService.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded' });
    }

    onBasicUpload() {
        this.messageService.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded' });
    }

    ngOnInit() {
        this.staffService.getById().subscribe({
            next:(data)=>{
                this.files2 = this.nodeService.remplirData(data.patients);
            }
        })

        this.cols = [
            { field: 'name'},
            { field: 'size' },
            { field: 'lien' },
            { field: 'type' },
            { field: 'email' }
        ];
    }

    getHistorique(email: string) {
        this.historique.getHistoriqueByEmail(email).subscribe({
            next: (historique: any) => {
                let consultations = [];
                for (let i of historique.consultationList) {
                    consultations.push({
                        medecin: i.rendezVous.staff.nom + " " + i.rendezVous.staff.prenom,
                        description: i.rendezVous.staff.speciality,
                        date: i.dateConsultation
                    });
                }
                let dossier = {
                    nom: historique.patient.nom + " " + historique.patient.prenom,
                    sexe: historique.patient.sexe,
                    Sanguin: historique.patient.groupeSanguin,
                    age: historique.patient.dateNaissance,
                    consultations: consultations
                };
                this.docs.dossierMedical(dossier).subscribe({
                    next: (data: any) => {
                        const newTab = window.open('about:blank', '_blank');
                        if (newTab) {
                            newTab.document.write(data);
                        } else {
                            console.error("Failed to open new tab");
                        }
                    },
                    error: (err: any) => {
                        console.error("Error:", err);
                    }
                });
            },
            error: (err: any) => {
                console.error("Error:", err);
            }
        });
    }

}
