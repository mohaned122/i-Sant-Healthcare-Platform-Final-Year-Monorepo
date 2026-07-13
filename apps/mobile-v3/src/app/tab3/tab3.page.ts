import { Component, OnInit } from '@angular/core';
import { RendezVousService } from "../services/rendez-vous.service";

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page implements OnInit {
  date: any;
  highlightedDates: any[] = [];

  constructor(private r: RendezVousService) {}

  searchDate(date: any) {
    let compValue: string[] = date.split('T');
    let value = compValue[0];
    for (let item of this.highlightedDates) {
      if (item.date === value) {
        return item.consultation;
      }
    }
  }

  ngOnInit() {
    this.r.AllRendezVousPatient(localStorage.getItem("email") || "nothing").subscribe({
      next: (data) => {
        this.Setdates(data);
      },
      error: (err: any) => { // fixed typo here
        console.log(err);
      }
    });
  }

  Setdates(data: any[]) {
    for (let i of data) {
      this.highlightedDates.push({
        date: i.date.split('T')[0], // removed toString()
        textColor: '#800080',
        consultation: "consultation avec " + i.staff.nom + " " + i.staff.prenom + " " + i.id,
        backgroundColor: '#9fda7c',
      });
    }
    console.log(this.highlightedDates)
  }
}
