import { Component } from '@angular/core';
import {PhotoService} from "../../../service/photo.service";

@Component({
    templateUrl: './formlayoutdemo.component.html'
})
export class FormLayoutDemoComponent {

    images!: any[];
    date:Date ;

    display: boolean = false;

    galleriaResponsiveOptions: any[] = [
        {
            breakpoint: '1024px',
            numVisible: 5
        },
        {
            breakpoint: '960px',
            numVisible: 4
        },
        {
            breakpoint: '768px',
            numVisible: 3
        },
        {
            breakpoint: '560px',
            numVisible: 1
        }
    ];
    constructor(private photoService: PhotoService) { }

    ngOnInit() {

        this.photoService.getImages().then(images => {
            this.images = images;
        });
    }

}
