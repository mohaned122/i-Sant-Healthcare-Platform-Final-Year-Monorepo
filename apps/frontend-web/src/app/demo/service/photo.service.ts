import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";

@Injectable()
export class PhotoService {

    constructor(private http: HttpClient) { }

    loadImageByNum(email: string,num:number): Observable<any> {
        const url = "http://localhost:8081/api/v1/cabinet/fileSystem?email="+email+"&num="+num;
        return this.http.get(url,{ responseType: 'blob' });
    }

    uploadFile(formData:FormData) {
       return this.http.post<any>('http://localhost:8081/api/v1/user/upload', formData);
    }

    loadImage(email: string): Observable<any> {
        const url = "http://localhost:8081/api/v1/user/fileSystem/"+email;
        return this.http.get(url,{ responseType: 'blob' });
    }

}
