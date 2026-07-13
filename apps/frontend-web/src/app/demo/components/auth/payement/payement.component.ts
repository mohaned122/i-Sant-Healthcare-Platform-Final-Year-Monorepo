import { Component } from '@angular/core';
import {FormsModule} from "@angular/forms";
import {InputMaskModule} from "primeng/inputmask";
import {ButtonModule} from "primeng/button";
import {InputTextModule} from "primeng/inputtext";
import {PasswordModule} from "primeng/password";
import {DropdownModule} from "primeng/dropdown";
import {RadioButtonModule} from "primeng/radiobutton";

@Component({
  selector: 'app-payement',
  standalone: true,
    imports: [
        FormsModule,
        InputMaskModule,
        ButtonModule,
        InputTextModule,
        PasswordModule,
        DropdownModule,
        RadioButtonModule
    ],
  templateUrl: './payement.component.html'
})
export class PayementComponent {

    items: string[] = ["flouci","visa","D17","cash"];
    name:string="visa";
    cardNumber: string = '';
    expiryDate: string = '';
    securityCode: string = '';

    save() {
        // Traiter le paiement ici
        console.log(`Name on Card : ${this.name}`);
        console.log(`Card Number : ${this.cardNumber}`);
        console.log(`Expiry Date : ${this.expiryDate}`);
        console.log(`Security Code : ${this.securityCode}`);

        // Réinitialiser les champs du formulaire
        this.name = '';
        this.cardNumber = '';
        this.expiryDate = '';
        this.securityCode = '';
    }
}
