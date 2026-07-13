import {Component, OnInit} from '@angular/core';
import {
    CalendarDayModule,
    CalendarMonthModule,
    CalendarWeekModule,
    CalendarView,
    CalendarEvent,
    CalendarCommonModule
} from "angular-calendar";
import {CommonModule} from "@angular/common"
import {ButtonModule} from "primeng/button";
import {
    isSameDay,
    isSameMonth
} from 'date-fns';
import {RendezVousService} from "../../service/rendez-vous.service";
@Component({
  selector: 'app-calendar',
  standalone: true,
    imports: [
        CalendarWeekModule,
        CalendarDayModule,
        CalendarMonthModule,
        CalendarCommonModule,
        CommonModule,
        ButtonModule
    ],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss'
})
export class CalendarComponent{
    temp:string="month";
    viewDate : Date = new Date();
    view :CalendarView= CalendarView.Week;
    events2: CalendarEvent[] =[];
    activeDayIsOpen:boolean = false;

    constructor(private rendezVousService:RendezVousService) {
        this.listRendezVous();
    }

    setTemp(info:string):void{
        this.temp = info;
    }

    dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
        if (isSameMonth(date, this.viewDate)) {
            if (
                (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
                events.length === 0
            ) {
                this.activeDayIsOpen = false;
            } else {
                this.activeDayIsOpen = true;
            }
            this.viewDate = date;
        }
    }

    listRendezVous(){
        if(localStorage.getItem("role")=="PATIENT"){
            this.rendezVousService.AllRendezVousPatient(localStorage.getItem("rememberedEmail")).subscribe({
                next:(data)=>{
                    for(let i of data){
                        const eventC = {
                            title: "consultation "+i.id,
                            start: new Date(i.date),
                            end: new Date(i.date),
                        }
                        this.events2.push(eventC);
                    }
                },
                error:(err:any)=>{
                    console.log(err);
                }
            });
        }else{
            this.rendezVousService.AllRendezVousStaff(localStorage.getItem("rememberedEmail")).subscribe({
                next:(data)=>{
                    for(let i of data){
                        const eventC = {
                            title: "consultation avec "+i.patient.nom+" "+i.patient.prenom,
                            start: new Date(i.date),
                            end: new Date(i.date),
                        }
                        this.events2.push(eventC);
                    }
                },
                error:(err:any)=>{
                    console.log(err);
                }
            });
        }
    }

}
