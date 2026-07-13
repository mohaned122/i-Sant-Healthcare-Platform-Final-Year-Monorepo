import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FileUploadModule } from 'primeng/fileupload';
import { FileDemoRoutingModule } from './filedemo-routing.module';
import { FileDemoComponent } from './filedemo.component';
import {TreeTableModule} from "primeng/treetable";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        FileDemoRoutingModule,
        FileUploadModule,
        TreeTableModule
    ],
	declarations: [FileDemoComponent],
})
export class FileDemoModule { }
