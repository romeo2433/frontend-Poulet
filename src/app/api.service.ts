import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE = 'http://localhost:3000/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // Races
  getRaces(): Observable<any[]> { return this.http.get<any[]>(`${BASE}/races`); }
  createRace(data: any): Observable<any> { return this.http.post(`${BASE}/races`, data); }
  updateRace(id: number, data: any): Observable<any> { return this.http.put(`${BASE}/races/${id}`, data); }
  deleteRace(id: number): Observable<any> { return this.http.delete(`${BASE}/races/${id}`); }

  // Lots
  getLots(): Observable<any[]> { return this.http.get<any[]>(`${BASE}/lots`); }
  createLot(data: any): Observable<any> { return this.http.post(`${BASE}/lots`, data); }
  updateLot(id: number, data: any): Observable<any> { return this.http.put(`${BASE}/lots/${id}`, data); }
  deleteLot(id: number): Observable<any> { return this.http.delete(`${BASE}/lots/${id}`); }

  // Suivi
  getSuivi(lot_id?: number): Observable<any[]> {
    const params = lot_id ? `?lot_id=${lot_id}` : '';
    return this.http.get<any[]>(`${BASE}/suivi${params}`);
  }
  createSuivi(data: any): Observable<any> { return this.http.post(`${BASE}/suivi`, data); }
  updateSuivi(id: number, data: any): Observable<any> { return this.http.put(`${BASE}/suivi/${id}`, data); }
  deleteSuivi(id: number): Observable<any> { return this.http.delete(`${BASE}/suivi/${id}`); }

  // Événements poulet
  getEvenementsPoulet(lot_id?: number): Observable<any[]> {
    const params = lot_id ? `?lot_id=${lot_id}` : '';
    return this.http.get<any[]>(`${BASE}/evenements-poulet${params}`);
  }
  createEvenementPoulet(data: any): Observable<any> { return this.http.post(`${BASE}/evenements-poulet`, data); }
  updateEvenementPoulet(id: number, data: any): Observable<any> { return this.http.put(`${BASE}/evenements-poulet/${id}`, data); }
  deleteEvenementPoulet(id: number): Observable<any> { return this.http.delete(`${BASE}/evenements-poulet/${id}`); }

  // Événements oeuf
  getEvenementsOeuf(lot_id?: number): Observable<any[]> {
    const params = lot_id ? `?lot_id=${lot_id}` : '';
    return this.http.get<any[]>(`${BASE}/evenements-oeuf${params}`);
  }
  createEvenementOeuf(data: any): Observable<any> { return this.http.post(`${BASE}/evenements-oeuf`, data); }
  updateEvenementOeuf(id: number, data: any): Observable<any> { return this.http.put(`${BASE}/evenements-oeuf/${id}`, data); }
  deleteEvenementOeuf(id: number): Observable<any> { return this.http.delete(`${BASE}/evenements-oeuf/${id}`); }

  // Récap
  getRecap(date: string): Observable<any[]> { return this.http.get<any[]>(`${BASE}/recap?date=${date}`); }
}
