import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ItineraryService {

  private apiUrl = `${environment.apiBaseUrl}/itinerary`;

  constructor(private http: HttpClient) { }

  getItinerary(): Observable<any> {
    const headers = new HttpHeaders({
      'X-API-KEY': environment.apiKey
    });

    return this.http.get<any>(this.apiUrl, { headers });
  }
}
