import {Component, ElementRef, inject, OnInit, ViewChild} from '@angular/core';
import { MenuItem } from 'primeng/api';
import { LayoutService } from "./service/app.layout.service";
import {AuthService} from "../demo/service/auth.service";
import {UserGService} from "../demo/service/user-g.service";
import {ChatGptService} from "../demo/service/chat-gpt.service";
import {NoteService} from "../demo/service/note.service";
import {waitForAsync} from "@angular/core/testing";


@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html',
    styleUrl:'./app.topbar.component.scss'
})
export class AppTopBarComponent implements OnInit{
    err:boolean=false;
    ci:any={};
    ident : boolean = false;
    ok:boolean=true;
    visibleSidebar2:boolean;

    visibleSidebar3:boolean;

    chatMessages: string[] = []; // Tableau pour stocker les messages de chat

    newMessage: string ;

    stringTab:string[]=[];

    value1:string;

    items!: MenuItem[];

    @ViewChild('menubutton') menuButton!: ElementRef;

    @ViewChild('topbarmenubutton') topbarMenuButton!: ElementRef;

    @ViewChild('topbarmenu') menu!: ElementRef;

    constructor(public layoutService: LayoutService,private auth:AuthService,private userS:UserGService,private chat:ChatGptService,private note:NoteService) { }

    addNote(val : string):void{
        //enregister the note
        this.note.addNote(localStorage.getItem("rememberedEmail"),val).subscribe({
            next:(data)=>{
                console.log(data)
            }
        });
        this.stringTab.push(val);
        this.value1 = '';
    }

    async sendMessage(): Promise<void> {
        if (this.newMessage) {
            this.ok = true
            // Ajouter le nouveau message au tableau de messages
            this.chatMessages.push(this.newMessage);
            const contaner = this.newMessage;
            this.newMessage = '';
            // executez chat gpt
            const response = await this.chat.generateText(contaner);
            this.chatMessages.push(response);
            this.ok = false;
        }
    }

    getprofile(){
        if(localStorage.getItem('role') == "ADMIN")
            return "/profileAdmin";
        if (localStorage.getItem('role') == "PATIENT")
            return "/uikit/input";
        if(localStorage.getItem('role') == "DOCTOR")
            return "/uikit/formlayout";
        else
            return "noting";
    }

    logOut(){
        this.auth.logout();
    }
    identification(){
        if(this.ident == false){
            this.ident = true
            let email = localStorage.getItem("rememberedEmail");
            this.cartIdentification(email);
        }
    }

    cartIdentification(email:string){
    this.userS.userByEmail(email).subscribe({
            next: (data) => {
                this.ci = data;
            },
            error: (err: any) => {
                this.err = true;
            }
        });
    }


    ngOnInit() {
        const email = localStorage.getItem("rememberedEmail");
        this.note.getAllNote(email).subscribe({
            next: (data) => {
                for (let item of data){
                    this.stringTab.push(item.contenu);
                }
            },
            error: (err: any) => {
                this.err = true;
            }
        });
    }
    isAdmin(){
        if(localStorage.getItem("role") == "ADMIN")
            return false;
        return true;
    }
    logByQr(){
        return "http://localhost:8100/tabs/tabs/tab1?email="+localStorage.getItem('rememberedEmail')+"&pass="+localStorage.getItem('rememberedPassword');
    }
}
