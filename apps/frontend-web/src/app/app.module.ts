import { NgModule } from '@angular/core';
import { PathLocationStrategy, LocationStrategy } from '@angular/common';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { AppLayoutModule } from './layout/app.layout.module';
import { NotfoundComponent } from './demo/components/notfound/notfound.component';
import { EventService } from './demo/service/event.service';
import { IconService } from './demo/service/icon.service';
import { NodeService } from './demo/service/node.service';
import { PhotoService } from './demo/service/photo.service';
import {FormsModule} from "@angular/forms";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {InputTextModule} from "primeng/inputtext";
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { JwtHelperService, JWT_OPTIONS  } from '@auth0/angular-jwt';
import { BadgeModule } from 'primeng/badge';
@NgModule({
    declarations: [AppComponent, NotfoundComponent],
    imports: [AppRoutingModule,BadgeModule, AppLayoutModule,FormsModule, BrowserAnimationsModule, CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory })],
    providers: [
        { provide: LocationStrategy, useClass: PathLocationStrategy },
        { provide: JWT_OPTIONS, useValue: JWT_OPTIONS },
        JwtHelperService,
        EventService,
        IconService,
        NodeService,
        PhotoService
    ],
    bootstrap: [AppComponent],
})
export class AppModule {
}
