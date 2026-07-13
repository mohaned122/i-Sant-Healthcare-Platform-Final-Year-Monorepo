import { Component,ViewChild } from '@angular/core';
import {CalendarModule} from "primeng/calendar";
import {ImageModule} from "primeng/image";
import {InputNumberModule} from "primeng/inputnumber";
import {InputTextModule} from "primeng/inputtext";
import {PaginatorModule} from "primeng/paginator";
import {FileUploadModule,FileUpload} from "primeng/fileupload";

@Component({
  selector: 'app-ajoute-admin',
  standalone: true,
    imports: [
        CalendarModule,
        ImageModule,
        InputNumberModule,
        InputTextModule,
        PaginatorModule,
        FileUploadModule
    ],
  templateUrl: './ajoute-admin.component.html'
})
export class AjouteAdminComponent {
    nom:string;

    value1: any;

    value2: any;

    value3: any;

    value4: any;

    value5: any;

    value6: any;

    @ViewChild('fileUpload') fileUpload: FileUpload;

    onUpload(event) {
        const filesToUpload = this.getFilesToUpload(event.files);

        if (filesToUpload.length > 0) {
            const formData = new FormData();

            for (const file of filesToUpload) {
                formData.append('files', file);
            }

            // Send the form data using XMLHttpRequest or any other library
            const xhr = new XMLHttpRequest();
            xhr.open('POST', '/api/upload', true);
            xhr.send(formData);
        } else {
            console.log('No files to upload after filtering.');
        }
    }

    getFilesToUpload(files: any[]): any[] {
        const allowedExtensions = /(\.jpg|\.jpeg)$/i;
        return files.filter(file => allowedExtensions.test(file.name));
    }
}
