import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class MedicalDocumentsService {

  constructor(private http:HttpClient) { }

    facture(factures: any[]): Observable<string> {
        return this.http.post('http://localhost:8082/facture', factures, { responseType: 'text' });
    }

    certificate(certificate: any): Observable<string> {
        return this.http.post('http://localhost:8082/certificate', certificate, { responseType: 'text' });
    }

    ordennance(ordennance: any): Observable<string> {
        return this.http.post('http://localhost:8082/ordonnance', ordennance, { responseType: 'text' });
    }

    dossierMedical(dossier: any): Observable<string> {
        return this.http.post('http://localhost:8082/dossier', dossier, { responseType: 'text' });
    }

}
