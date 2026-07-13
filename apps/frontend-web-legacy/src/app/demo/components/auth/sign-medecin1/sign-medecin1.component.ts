import {Component, OnInit} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {ChipsModule} from "primeng/chips";
import {NgStyle} from "@angular/common";
import {ButtonModule} from "primeng/button";
import {PasswordModule} from "primeng/password";
import {AutoCompleteModule} from "primeng/autocomplete";
import {CalendarModule} from "primeng/calendar";
import {DropdownModule} from "primeng/dropdown";
import {InputGroupAddonModule} from "primeng/inputgroupaddon";
import {InputGroupModule} from "primeng/inputgroup";
import {InputMaskModule} from "primeng/inputmask";
import {InputNumberModule} from "primeng/inputnumber";
import {InputTextareaModule} from "primeng/inputtextarea";
import {MultiSelectModule} from "primeng/multiselect";
import {CountryService} from "../../../service/country.service";
import {DividerModule} from "primeng/divider";
import {SpeedDialModule} from "primeng/speeddial";
import {RippleModule} from "primeng/ripple";

@Component({
  selector: 'app-sign-medecin1',
  standalone: true,
    imports: [
        FormsModule,
        ChipsModule,
        NgStyle,
        ButtonModule,
        PasswordModule,
        AutoCompleteModule,
        CalendarModule,
        DropdownModule,
        InputGroupAddonModule,
        InputGroupModule,
        InputMaskModule,
        InputNumberModule,
        InputTextareaModule,
        MultiSelectModule,
        DividerModule,
        SpeedDialModule,
        RippleModule
    ],
  templateUrl: './sign-medecin1.component.html',
  styleUrl: './sign-medecin1.component.scss'
})
export class SignMedecin1Component implements OnInit {

    countries: any[] = [];

    cities: any[];

    filteredCountries: any[] = [];

    value1: any;

    value2: any;

    value3: any;

    value4: any;

    value5: any;

    value6: any;

    value7: any;

    value8: any;

    value9: any;

    value10: any;

    value11: any;

    value12: any;

    constructor(private countryService: CountryService) {
        this.cities = [
            {name: 'New York', code: 'NY'},
            {name: 'Rome', code: 'RM'},
            {name: 'London', code: 'LDN'},
            {name: 'Istanbul', code: 'IST'},
            {name: 'Paris', code: 'PRS'}
        ];
    }

    ngOnInit() {
        this.countryService.getCountries().then(countries => {
            this.countries = countries;
        });
    }

    searchCountry(event: any) {
        // in a real application, make a request to a remote url with the query and
        // return filtered results, for demo we filter at client side
        const filtered: any[] = [];
        const query = event.query;
        // tslint:disable-next-line:prefer-for-of
        for (let i = 0; i < this.countries.length; i++) {
            const country = this.countries[i];
            if (country.name.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredCountries = filtered;
    }
}
