import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription, debounceTime } from 'rxjs';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import {StaffService} from "../../../service/staff.service";
import {PatientService} from "../../../service/patient.service";
import {RendezVousService} from "../../../service/rendez-vous.service";

@Component({
    templateUrl: './chartsdemo.component.html'
})
export class ChartsDemoComponent implements OnInit, OnDestroy {


    pieData: any;

    pieOptions: any;

    basicData: any;

    basicOptions: any;

    basicData2: any;

    basicOptions2: any;

    subscription: Subscription;

    patients:number;

    doctors: number;

    patientData: any[];

    rdvData: any[];

    rdvMData: any[];

    options:any;

    data:any;

    nomSpeciality:string[];

    stat:number[];
    constructor(private layoutService: LayoutService,private staff:StaffService,private patient:PatientService,private rendez:RendezVousService) {
        this.subscription = this.layoutService.configUpdate$
            .pipe(debounceTime(25))
            .subscribe((config) => {
            });
    }

    ngOnInit() {
        this.patientData = [0, 0];
        this.rdvData = [0, 0];
        this.rdvMData = [0, 0];

        this.patient.count().subscribe({
            next: (data) => {
                this.patientData = data;
                console.log("Patient Data:", this.patientData);
                this.initCharts(); // Initialize charts after fetching patient data
            },
            error: (err: any) => {
                this.patientData = [0, 0];
                console.error("Error fetching patient data:", err);
                this.initCharts(); // Initialize charts even if there is an error
            }
        });

        this.rendez.count().subscribe({
            next: (data) => {
                this.rdvData = data;
                console.log("Rendez-vous Data:", this.rdvData);
                this.initCharts(); // Initialize charts after fetching rendez-vous data
            },
            error: (err: any) => {
                this.rdvData = [0, 0];
                console.error("Error fetching rendez-vous data:", err);
                this.initCharts(); // Initialize charts even if there is an error
            }
        });

        this.rendez.countByStaff(localStorage.getItem('rememberedEmail')).subscribe({
            next: (data) => {
                this.rdvMData = data;
                console.log("Rendez-vous Data by Staff:", this.rdvMData);
                this.initCharts(); // Initialize charts after fetching rendez-vous data by staff
            },
            error: (err: any) => {
                this.rdvMData = [0, 0];
                console.error("Error fetching rendez-vous data by staff:", err);
                this.initCharts(); // Initialize charts even if there is an error
            }
        });

        this.staff.count().subscribe({
            next: (data) => {
                this.doctors = data;
                console.log("Doctors Count:", this.doctors);
            },
            error: (err: any) => {
                this.doctors = 0;
                console.error("Error fetching doctors count:", err);
            }
        });

        this.staff.specialityCount().subscribe({
            next: (data) => {
                this.nomSpeciality = data.nom;
                this.stat =data.stat;
                console.log("job:", data);
                this.initCharts();
            },
            error: (err: any) => {
                this.doctors = 0;
                console.error("Error fetching doctors count:", err);
            }
        });
    }

    initCharts() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

        this.pieData = {
            labels: ['Homme', 'Femme'],
            datasets: [{
                data: this.patientData,
                backgroundColor: [
                    'blue',
                    'pink'
                ],
                hoverBackgroundColor: [
                    documentStyle.getPropertyValue('--indigo-400'),
                    documentStyle.getPropertyValue('--purple-400')
                ]
            }]
        };

        this.pieOptions = {
            plugins: {
                legend: {
                    labels: {
                        usePointStyle: true,
                        color: textColor
                    }
                }
            }
        };

        this.basicData = {
            labels: ['ACCEPTER', 'REFUSER'],
            datasets: [{
                label: 'Rendez-vous',
                data: this.rdvData,
                backgroundColor: ['green', 'red'],
                borderColor: ['green', 'red'],
                borderWidth: 1
            }]
        };

        this.basicOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                x: {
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

        this.basicData2 = {
            labels: ['ACCEPTER', 'REFUSER'],
            datasets: [{
                label: 'Rendez-vous',
                data: this.rdvMData,
                backgroundColor: ['green', 'red'],
                borderColor: ['green', 'red'],
                borderWidth: 1
            }]
        };

        this.basicOptions2 = {
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                x: {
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

        this.patients = this.patientData.reduce((acc, val) => acc + val, 0);

        this.data = {
            labels: this.nomSpeciality,
            datasets: [
                {
                    data: this.stat,
                    backgroundColor: [documentStyle.getPropertyValue('--blue-500'), documentStyle.getPropertyValue('--yellow-500'), documentStyle.getPropertyValue('--green-500')],
                    hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')]
                }
            ]
        };


        this.options = {
            cutout: '60%',
            plugins: {
                legend: {
                    labels: {
                        color: textColor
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

    protected readonly localStorage = localStorage;
}
