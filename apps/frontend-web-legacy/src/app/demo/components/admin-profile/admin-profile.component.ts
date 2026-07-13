import { Component } from '@angular/core';
import {AutoCompleteModule} from "primeng/autocomplete";
import {CalendarModule} from "primeng/calendar";
import {ChipsModule} from "primeng/chips";
import {DropdownModule} from "primeng/dropdown";
import {InputGroupAddonModule} from "primeng/inputgroupaddon";
import {InputGroupModule} from "primeng/inputgroup";
import {InputMaskModule} from "primeng/inputmask";
import {InputNumberModule} from "primeng/inputnumber";
import {InputTextModule} from "primeng/inputtext";
import {InputTextareaModule} from "primeng/inputtextarea";
import {MultiSelectModule} from "primeng/multiselect";
import {PaginatorModule} from "primeng/paginator";
import {ImageModule} from "primeng/image";

@Component({
    selector: 'app-admin-profile',
    standalone: true,
    imports: [
        AutoCompleteModule,
        CalendarModule,
        ChipsModule,
        DropdownModule,
        InputGroupAddonModule,
        InputGroupModule,
        InputMaskModule,
        InputNumberModule,
        InputTextModule,
        InputTextareaModule,
        MultiSelectModule,
        PaginatorModule,
        ImageModule
    ],
    templateUrl: './admin-profile.component.html'
})
export class AdminProfileComponent {

    nom:string;

    value1: any;

    value2: any;

    value3: any;

    value4: any;

    value5: any;

    value6: any;
}
