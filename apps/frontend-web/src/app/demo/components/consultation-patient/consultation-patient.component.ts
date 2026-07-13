import {Component, OnInit} from '@angular/core';
import {ButtonModule} from "primeng/button";
import {AccordionModule} from "primeng/accordion";
import {CurrencyPipe, DatePipe, NgIf} from "@angular/common";
import {ActivatedRoute, Router} from "@angular/router";
import {ConsutationService} from "../../service/consutation.service";
import {FactureService} from "../../service/facture.service";
import {OrdennanceService} from "../../service/ordennance.service";
import {PrescriptionService} from "../../service/prescription.service";
import {MedicalDocumentsService} from "../../service/medical-documents.service";
import {MessageService} from "primeng/api";

@Component({
  selector: 'app-consultation-patient',
  standalone: true,
    imports: [
        ButtonModule,
        AccordionModule,
        CurrencyPipe,
        DatePipe,
        NgIf,
    ],providers:[MessageService],
  templateUrl: './consultation-patient.component.html',
  styleUrl: './consultation-patient.component.scss'
})
export class ConsultationPatientComponent implements OnInit{
    consultationObj: any;
    factureObj: any;
    prescriptionObj: any;
    ordonnanceObj: any;
    patient: string;
    docteur: string;
    dateRdv: Date;
    duree: number;
    depense: number;
    rdv: any = {};

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private consultationService: ConsutationService,
        private factureService: FactureService,
        private ordonnanceService: OrdennanceService,
        private prescriptionService: PrescriptionService,
        private docs: MedicalDocumentsService,
        private messageService: MessageService
    ) {}

    ngOnInit(): void {
        this.route.queryParams.subscribe(params => {
            this.rdv = JSON.parse(params['rdv']);
            console.log(this.rdv);
        });

        this.consultationService.getConsultation(this.rdv.id).subscribe({
            next: (data: any) => {
                this.consultationObj = data;
                console.log(this.consultationObj);
                if (data == null) {
                    alert("err 1 : Nous sommes désolés, mais cet espace est fermé pour le moment jusqu'à la passation de votre rendez-vous.");
                    this.router.navigate(['uikit/table']);
                } else {
                    this.medicalDocs(this.consultationObj.id);
                }
            },
            error: (err: any) => {
                console.log(err);
                alert("err 2 : Nous sommes désolés, mais cet espace est fermé pour le moment jusqu'à la passation de votre rendez-vous.");
                this.router.navigate(['uikit/table']);
            }
        });

        this.patient = this.rdv.patient.nom + " " + this.rdv.patient.prenom;
        this.docteur = this.rdv.staff.nom + " " + this.rdv.staff.prenom;
        this.dateRdv = this.rdv.date;
        this.duree = 30;
    }

    medicalDocs(id: number): void {
        this.factureService.get(id).subscribe({
            next: (data: any) => {
                console.log("facture", data);
                this.factureObj = data;
            },
            error: (err: any) => {
                console.log(err);
            }
        });

        this.ordonnanceService.get(id).subscribe({
            next: (data: any) => {
                console.log("ordonnance", data);
                this.ordonnanceObj = data;
            },
            error: (err: any) => {
                console.log(err);
            }
        });

        this.prescriptionService.get(id).subscribe({
            next: (data: any) => {
                console.log("prescription", data);
                this.prescriptionObj = data;
            },
            error: (err: any) => {
                console.log(err);
            }
        });
    }

    getFactures(): void {
        let factures: any[] = [];

        // Assuming this.factureObj.manttant exists
        let fact = {
            service: "consultation",
            qte: 1,
            prix: this.factureObj.manttant
        };

        factures.push(fact);

        this.docs.facture(factures).subscribe({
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
    }

    getOrdennace(){
        let patient = this.rdv.patient.nom +" "+this.rdv.patient.prenom;
        let medecin= this.rdv.staff.nom+" "+this.rdv.staff.prenom;
        let date = this.consultationObj.dateConsultation;
        let medicamentList =[];

        if(this.ordonnanceObj != null)
        {
            for(let i of this.ordonnanceObj.medicamentList){
            medicamentList.push({
                nom: i.name,
                forme:i.description,
                dosage:i.price,
                posologie:null
            })
        }
            let ordenance = {
                patient:patient,
                medecin:medecin,
                medicamentList:medicamentList,
                date:date
            }
            console.log(ordenance);
            this.docs.ordennance(ordenance).subscribe({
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
            })
        }
    }

    getCertificate(){
        let certificate={
            patient : this.rdv.patient.nom +" "+this.rdv.patient.prenom,
            naissance : this.rdv.patient.dateNaissance,
            docteur : this.rdv.staff.nom+" "+this.rdv.staff.prenom,
            cabinet : this.rdv.staff.adresse,
            consultation : this.consultationObj.date,
            traitement : this.prescriptionObj.planTraitement,
            symptomes : this.prescriptionObj.symptomes,
            Activite : this.prescriptionObj.conseil,
        }
        this.docs.certificate(certificate).subscribe({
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
        })
    }
}
