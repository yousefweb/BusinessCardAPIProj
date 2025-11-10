import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BusinessCardService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  getFiltered(params: any): Observable<any[]> {
    let httpParams = new HttpParams();
    Object.keys(params).forEach(key => {
      if (params[key]) httpParams = httpParams.set(key, params[key]);
    });

    return this.http.get<any[]>(`${this.baseUrl}/filter`, { params: httpParams });
  }

  create(card: any): Observable<any> {
    return this.http.post(this.baseUrl, card);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
  importCsv(file: File) {
  const fd = new FormData();
  fd.append("file", file);
  return this.http.post<any[]>(`${this.baseUrl}/import/csv`, fd);
}

importXml(file: File) {
  const fd = new FormData();
  fd.append("file", file);
  return this.http.post<any[]>(`${this.baseUrl}/import/xml`, fd);
}

saveBulk(cards: any[]) {
  return this.http.post(`${this.baseUrl}/bulk`, cards);
}
importQr(file: File) {
  const fd = new FormData();
  fd.append("file", file);
  return this.http.post<any>(`${this.baseUrl}/import/qr`, fd);
}

}
