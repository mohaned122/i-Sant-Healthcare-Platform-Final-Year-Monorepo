import {Component, OnInit} from '@angular/core';
import {ButtonModule} from "primeng/button";
import {AccordionModule} from "primeng/accordion";
import {CurrencyPipe} from "@angular/common";

@Component({
  selector: 'app-consultation-patient',
  standalone: true,
    imports: [
        ButtonModule,
        AccordionModule,
        CurrencyPipe,
    ],
  templateUrl: './consultation-patient.component.html',
  styleUrl: './consultation-patient.component.scss'
})
export class ConsultationPatientComponent implements OnInit{

    patient:string;
    docteur:string;
    dateRdv:Date;
    dateCon:Date;
    durre:number;
    depence:number;
    diagnostics:string;
    ordenance:string;
    certification:string;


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

}
