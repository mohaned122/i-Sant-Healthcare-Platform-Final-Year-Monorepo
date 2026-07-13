import { Component } from '@angular/core';

@Component({
    templateUrl: './documentation.component.html',
    styleUrls: ['./documentation.component.scss']
})
export class DocumentationComponent {
    clinicName: string = 'I-way Company';
    address: string = 'Manar, 2024';
    phoneNumber: string = '+216 90045069';
    emailAddress: string = 'mohanned.zayoud@esen.tn';
    facebookPage: string = 'https://www.facebook.com/I-santé';
}
