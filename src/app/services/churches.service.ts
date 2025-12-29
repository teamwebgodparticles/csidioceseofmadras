import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ChurchesService {

  private apiUrl = `${environment.apiBaseUrl}/churuch_list`;

  constructor(private http: HttpClient) { }

  getChurch(): Observable<any> {
    const headers = new HttpHeaders({
      'X-API-KEY': environment.apiKey
    });

    return this.http.get<any>(this.apiUrl, { headers });
  }
}
