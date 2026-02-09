import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OcrService {
  private apiUrl = 'http://localhost:8000/extract';

  constructor(private http: HttpClient) {}

  upload(file: File, extractor: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('extractor', extractor);

    return this.http.post(this.apiUrl, formData);
  }
}
