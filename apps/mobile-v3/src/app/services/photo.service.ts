import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class PhotoService {

  constructor(private http: HttpClient) { }
  loadImage(email: string): Observable<any> {
    const url = "http://localhost:8081/api/v1/user/fileSystem/"+email;
    return this.http.get(url,{ responseType: 'blob' });
  }
}
