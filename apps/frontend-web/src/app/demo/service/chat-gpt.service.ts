import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {GoogleGenerativeAI} from "@google/generative-ai";
import {BehaviorSubject, Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ChatGptService {

    private chatBot:GoogleGenerativeAI;
  constructor() {
    this.chatBot = new GoogleGenerativeAI('AIzaSyCyfn8k8fKqSqrmT6HaSOKPU02I7p7NRYk');
  }

    async generateText(prompt: string)
    {
       const model = this.chatBot.getGenerativeModel({model: 'gemini-pro'});
       const result = await model.generateContent(prompt);
       const response = await result.response;
       const text = response.text();
       return text;
    }
}
