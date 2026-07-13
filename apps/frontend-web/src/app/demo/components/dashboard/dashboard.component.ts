import { Component, OnInit, OnDestroy } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Subscription, debounceTime } from 'rxjs';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import {StaffService} from "../../service/staff.service";
import {RendezVousService} from "../../service/rendez-vous.service";
import {NoteService} from "../../service/note.service";

@Component({
    templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit, OnDestroy {

    items!: MenuItem[];

    RDV: any[]= [];

    rdv:any={};

    notes:any[] =[];

    patient:any[]=[];

    docteur:any={};

    chartData: any;

    chartOptions: any;

    subscription!: Subscription;

    constructor( public layoutService: LayoutService,private staff:StaffService,private rendez:RendezVousService,private note:NoteService) {
        this.subscription = this.layoutService.configUpdate$
        .pipe(debounceTime(25))
        .subscribe((config) => {
            this.initChart();
        });
    }

    ngOnInit() {
        this.allNote();
        this.doctor();
        this.appointement();
        this.initChart();

        this.items = [
            { label: 'Add New', icon: 'pi pi-fw pi-plus' },
            { label: 'Remove', icon: 'pi pi-fw pi-minus' }
        ];


    }

    //charge lec courbe avec donne
    initChart() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');
        //donne de courbe
        this.chartData = {
            labels: ['Jan', 'Fev', 'Mars', 'Avr', 'Mai', 'Jui', 'Jui','aout','sep','nov','oct','dec'],
            datasets: [
                {
                    label: 'rendez-vous confermée',
                    data: [65, 59, 80, 81, 56, 55, 40, 55,19,40, 55,19],
                    fill: false,
                    backgroundColor: documentStyle.getPropertyValue('--green-700'),
                    borderColor: documentStyle.getPropertyValue('--green-700'),
                    tension: .4
                },
                {
                    label: 'rendez-vous annullée',
                    data: [28, 48, 40, 19, 86, 27, 90 ,48, 40, 19, 86, 27],
                    fill: false,
                    backgroundColor: documentStyle.getPropertyValue('--red-600'),
                    borderColor: documentStyle.getPropertyValue('--red-600'),
                    tension: .4
                }
            ]
        };

        this.chartOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                y: {
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                }
            }
        };
    }

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }

    cardStyle():object{
        return {borderRadius: '1rem', background: 'linear-gradient(0deg, rgba(0, 123, 255, 0.3), rgba(10, 10, 65, 0.3)), linear-gradient(92.54deg, #9ad5ff 47.88%, #FFFFFF 100.01%)'};
    }

    appointement(){
        this.rendez.AllRendezVousStaff(localStorage.getItem('rememberedEmail')).subscribe({
            next:(data:any)=>{
                console.log(data)
                 this.RDV = data;
            },error:(err:any)=>{
                console.log(err)
            }
        });
    }

    doctor(){
        this.staff.getById().subscribe({
            next:(data:any)=>{
                this.docteur = data;
                this.patient = this.docteur.patients;
                console.log("doctors",data)
            },error:(err:any)=>{
                console.log(err)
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
