import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import {StaffService} from "../../../service/staff.service";
import {MessagesService} from "../../../service/messages.service";

@Component({
    templateUrl: './crud.component.html',
    providers: [MessageService]
})
export class CrudComponent implements OnInit {
    patientList:any[]=[];

    productDialog: boolean = false;

    deleteProductDialog: boolean = false;

    msg:string="bonjour mon chére patient";

    products: any[] = [];

    product: any = {};

    sender!:string;
    senderId!:number;
    doctor:any={};

    visible:boolean=false;

    submitted: boolean = false;

    constructor(private massages:MessagesService,private messageService: MessageService,private staffService:StaffService) { }

    ngOnInit() {

        this.staffService.getById().subscribe({
            next:(data)=>{
                this.doctor = data;
                for(let i of data.patients){
                    this.patientList.push(i);
                }
            }
        })
    }

    editProduct(product: any) {
        this.product = { ...product };
        this.productDialog = true;
    }

    deleteProduct(product: any) {
        this.deleteProductDialog = true;
        this.product = { ...product };
    }

    confirmDelete() {
        this.deleteProductDialog = false;
        this.products = this.products.filter(val => val.id !== this.product.id);
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
        this.product = {};
    }

    hideDialog() {
        this.productDialog = false;
        this.submitted = false;
    }

    saveProduct() {
        this.submitted = true;

        if (this.product.name?.trim()) {
            if (this.product.id) {
                // @ts-ignore
                this.product.inventoryStatus = this.product.inventoryStatus.value ? this.product.inventoryStatus.value : this.product.inventoryStatus;
                //this.products[this.findIndexById(this.product.id)] = this.product;
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
            } else {
                //this.product.id = this.createId();
                //this.product.code = this.createId();
                this.product.image = 'product-placeholder.svg';
                // @ts-ignore
                this.product.inventoryStatus = this.product.inventoryStatus ? this.product.inventoryStatus.value : 'INSTOCK';
                this.products.push(this.product);
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Created', life: 3000 });
            }

            this.products = [...this.products];
            this.productDialog = false;
            this.product = {};
        }
    }

    showDialog(id:number,nom:string,prenom:string) {
        this.sender = nom+" "+prenom;
        this.senderId = id;
        console.log(id)
        this.visible = true;
    }
    send(){
        let id:number=parseInt(localStorage.getItem("id"));
        this.massages.add(this.senderId,id,this.msg).subscribe({
            next:(data:any)=>{
                console.log(data);
                this.visible = false;
            }
            ,error(err:any){
                console.log(err);
            }
        })
    }
}
