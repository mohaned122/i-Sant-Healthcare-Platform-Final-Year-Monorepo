import { Component } from '@angular/core';

@Component({
    templateUrl: './journaleAdmin.component.html',
    styleUrls: ['./journaleAdmin.component.scss']
})
export class journaleAdminComponent {
    date!:Date;
    constructor() {
        this.date = new Date();
    }

}
