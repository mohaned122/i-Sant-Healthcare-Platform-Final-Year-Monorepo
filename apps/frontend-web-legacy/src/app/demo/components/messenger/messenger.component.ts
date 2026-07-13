import { Component } from '@angular/core';
import {ScrollPanelModule} from "primeng/scrollpanel";
import {ScrollTopModule} from "primeng/scrolltop";
import {ButtonModule} from "primeng/button";
import {RippleModule} from "primeng/ripple";
import {InputTextModule} from "primeng/inputtext";
import {AutoCompleteModule} from "primeng/autocomplete";
import {DropdownModule} from "primeng/dropdown";
import {InputTextareaModule} from "primeng/inputtextarea";
import {FormsModule} from "@angular/forms";
import {AvatarModule} from "primeng/avatar";
import {DividerModule} from "primeng/divider";

@Component({
  selector: 'app-messenger',
  standalone: true,
    imports: [
        ScrollPanelModule,
        ScrollTopModule,
        ButtonModule,
        RippleModule,
        InputTextModule,
        AutoCompleteModule,
        DropdownModule,
        InputTextareaModule,
        FormsModule,
        AvatarModule,
        DividerModule
    ],
  templateUrl: './messenger.component.html',
  styleUrl: './messenger.component.scss'
})
export class MessengerComponent {

}
