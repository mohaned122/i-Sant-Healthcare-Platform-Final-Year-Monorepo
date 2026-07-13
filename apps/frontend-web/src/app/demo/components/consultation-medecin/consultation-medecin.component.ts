import {Component, OnInit} from '@angular/core';
import {AccordionModule} from "primeng/accordion";
import {ButtonModule} from "primeng/button";
import {CurrencyPipe, NgForOf, NgIf} from "@angular/common";
import {FileUploadModule} from "primeng/fileupload";
import {InputTextareaModule} from "primeng/inputtextarea";
import {ScrollPanelModule} from "primeng/scrollpanel";
import {InputTextModule} from "primeng/inputtext";
import {FormsModule} from "@angular/forms";
import {ActivatedRoute} from "@angular/router";
import {ConsutationService} from "../../service/consutation.service";
import {PrescriptionService} from "../../service/prescription.service";
import {FactureService} from "../../service/facture.service";
import {TableModule} from "primeng/table";
import {OrdennanceService} from "../../service/ordennance.service";
import {MultiSelectModule} from "primeng/multiselect";
import {MedicamentService} from "../../service/medicament.service";

@Component({
  selector: 'app-consultation-medecin',
  standalone: true,
    imports: [
        AccordionModule,
        ButtonModule,
        CurrencyPipe,
        FileUploadModule,
        NgIf,
        NgForOf,
        InputTextareaModule,
        ScrollPanelModule,
        InputTextModule,
        FormsModule,
        TableModule,
        MultiSelectModule
    ],
  templateUrl: './consultation-medecin.component.html',
  styleUrl: './consultation-medecin.component.scss'
})
export class ConsultationMedecinComponent  implements OnInit{

    consultation!:any;
    patient:string;
    docteur:string;
    dateRdv:Date;
    dateCon:Date;
    durre:number;
    depence:number;
    diagnostics:string;
    ordenance:string;
    certification:string;
    nb:number;
    prix:number;
    nom:string;
    cause:string;
    tab:any[] = [];
    rdv:any={};
    meds!: any[];
    selectedMeds!: any[];
    medsContainer:String[];
    pres:any={
        conseil: "",
        symptomes: "",
        planTraitement: ""
    }

    constructor(private medicamentService:MedicamentService,private route:ActivatedRoute,private consult:ConsutationService,private prescription:PrescriptionService,private facture:FactureService,private ord:OrdennanceService) {
    }

    ngOnInit(): void {
        this.medicamentService.getAllMedecament().subscribe({
            next:(data:any)=>{
                console.log(data);
                this.medsContainer = data;
                this.meds = this.medsContainer.map(name => ({ name }));
            },error:(err:any)=>{
                console.log(err);
            }
        });

        this.route.queryParams.subscribe(
            params=>{
                this.rdv = JSON.parse(params['rdv'])
                console.log(this.rdv)
            }
        );
        this.consult.getConsultation(this.rdv.id).subscribe({
            next:(data:any)=>{
                console.log(data)
                this.consultation = data;
            },
            error(err:any){
                console.log(err);
            }
        })
        this.patient = this.rdv.patient.nom+" "+this.rdv.patient.prenom;
        this.docteur = this.rdv.staff.nom+" "+this.rdv.staff.prenom;
        this.dateRdv = this.rdv.date;
        this.dateCon = new Date();
        this.durre = 30;
        this.depence = 50;
        this.diagnostics = "Éviter les aliments riches en sel et en matières grasses.\n" +
            "Limiter la consommation d'alcool.\n" +
            "Pratiquer régulièrement des exercices physiques.\n" +
            "Consulter régulièrement un médecin pour le suivi de l'hypertension et des facteurs de risque cardiovasculaire.";
        this.ordenance = "";
        this.certification = "";
    }

    chargerTab():void{
        this.tab.push(
            {
                'nb' : this.nb,
                'prix' : this.prix,
                'nom' : this.nom,
                'cause' : this.cause

            }
        )
    }

    addPrescription(){
        this.prescription.add(this.consultation.id,this.pres).subscribe({
            next:(data:any)=>{
                console.log(data)
                alert("maintenant votre patient peut telecharger le rapport")
            },
            error(err:any){
                console.log(err);
                alert("vous étes déja envoyer le requete")
            }
        })
    }

    addFacture(){
        let total:number=0;
        for(let i of this.tab){
            total +=(i.prix*i.nb);
        }
        console.log(total);
        this.facture.add(this.consultation.id,total).subscribe({
            next:(data:any)=>{
                console.log(data)
                alert("maintenant votre patient peut telecharger le facture")
            },
            error(err:any){
                console.log(err);
                alert("vous étes déja envoyer le requete")
            }
        })
    }

    addOrdenance(){
        if(this.selectedMeds != null){
            let list:string[]=[];
            for(let i of this.selectedMeds){
                list.push(i.name)
            }
            console.log(list)
            this.ord.add(this.consultation.id,list).subscribe({
                 next:(data:any)=>{
                     console.log(data)
                     alert("Ordonnance validée:"+list.join(',')+"maintenant votre patient peut telecharger l'ordennance");
                 },
                 error(err:any){
                     console.log(err);
                     alert("vous étes déja envoyer le requete")
                 }
             })
        }
        else {
            alert("donnez au moin une medecament, SVP");
        }
    }
}
