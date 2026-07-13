import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { journaleAdminRoutingModule } from './journaleAdmin-routing.module';
import { journaleAdminComponent } from './journaleAdmin.component';

@NgModule({
    imports: [
        CommonModule,
        journaleAdminRoutingModule
    ],
    declarations: [journaleAdminComponent]
})
export class journaleAdminModule { }
