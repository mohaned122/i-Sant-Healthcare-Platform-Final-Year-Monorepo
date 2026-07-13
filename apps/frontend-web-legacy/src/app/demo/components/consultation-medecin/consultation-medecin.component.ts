import {Component, OnInit} from '@angular/core';
import {AccordionModule} from "primeng/accordion";
import {ButtonModule} from "primeng/button";
import {CurrencyPipe, NgForOf, NgIf} from "@angular/common";
import {FileUploadModule} from "primeng/fileupload";
import {InputTextareaModule} from "primeng/inputtextarea";
import {ScrollPanelModule} from "primeng/scrollpanel";
import {InputTextModule} from "primeng/inputtext";
import {FormsModule} from "@angular/forms";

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
        FormsModule
    ],
  templateUrl: './consultation-medecin.component.html',
  styleUrl: './consultation-medecin.component.scss'
})
export class ConsultationMedecinComponent  implements OnInit{

    patient:string;
    docteur:string;
    dateRdv:Date;
    dateCon:Date;
    durre:number;
    depence:number;
    diagnostics:string;
    ordenance:string;
    certification:string;
    uploadedFiles: any;
    nb:number;
    prix:number;
    nom:string;
    cause:string;
    tab:any[] = [];


    ngOnInit(): void {
        this.patient = "mohanned zayoud";
        this.docteur = "mohammed hinchiri";
        this.dateRdv = new Date();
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
}
