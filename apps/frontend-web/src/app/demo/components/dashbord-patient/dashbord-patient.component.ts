import {Component, OnInit} from '@angular/core';
import {ButtonModule} from "primeng/button";
import {CurrencyPipe, DatePipe, NgForOf, NgStyle} from "@angular/common";
import {SharedModule} from "primeng/api";
import {TableModule} from "primeng/table";
import {MenuModule} from "primeng/menu";
import {PatientService} from "../../service/patient.service";
import {RendezVousService} from "../../service/rendez-vous.service";
import {NoteService} from "../../service/note.service";
import {AvatarModule} from "primeng/avatar";

@Component({
  selector: 'app-dashbord-patient',
  standalone: true,
    imports: [
        ButtonModule,
        CurrencyPipe,
        SharedModule,
        TableModule,
        MenuModule,
        NgStyle,
        NgForOf,
        AvatarModule,
        DatePipe
    ],
  templateUrl: './dashbord-patient.component.html',
  styleUrl: './dashbord-patient.component.scss'
})
export class DashbordPatientComponent implements OnInit{

    listRendezVous:any[]=[];
    p:any={};
    notes:any[] =[];
    quots:any[]=[];
    qout:any={};
    constructor(private patient:PatientService,private rendVous:RendezVousService,private note:NoteService) {
        this.quots = [
            { id: 1, text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
            { id: 2, text: 'You miss 100% of the shots you don’t take.', author: 'Wayne Gretzky' },
            { id: 3, text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
            { id: 4, text: 'Success is not final, failure is not fatal: It is the courage to continue that counts.', author: 'Winston Churchill' },
            { id: 5, text: 'Don\'t cry because it\'s over, smile because it happened.', author: 'Dr. Seuss' },
            { id: 6, text: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt' },
            { id: 7, text: 'The only thing necessary for the triumph of evil is for good men to do nothing.', author: 'Edmund Burke' },
            { id: 8, text: 'The best time to plant a tree was 20 years ago. The second best time is now.', author: 'Chinese Proverb' },
            { id: 9, text: 'You can\'t use up creativity. The more you use, the more you have.', author: 'Maya Angelou' },
            { id: 10, text: 'When you reach the end of your rope, tie a knot in it and hang on.', author: 'Franklin D. Roosevelt' }
        ];
        const randomIndex = Math.floor(Math.random() * this.quots.length);
        this.qout = this.quots[randomIndex];
    }
    ngOnInit(){
        this.allNote();
        this.patient.profile().subscribe({
            next:(data:any)=>{
                this.p = data;
            },
            error:(err:any)=>{
                console.log(err);
        }
        });
        this.getAcceptedRendezVous();
    }

    getAcceptedRendezVous(){
        this.rendVous.AllRendezVousPatientEtat(localStorage.getItem("rememberedEmail"),"ACCEPT").subscribe({
            next:(data:any)=>{
                this.listRendezVous = data;
            },error:(err:any)=>{
                console.log(err);
            }
        })
    }
    allNote(){
        this.note.getAllNote(localStorage.getItem('rememberedEmail')).subscribe({
            next:(data)=>{
                this.notes=data;
            },error:(err:any)=>{
                console.log(err);
            }
        })
    }


}
