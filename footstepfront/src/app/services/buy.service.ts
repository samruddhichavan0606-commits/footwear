import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Adminlogin } from '../models/adminlogin';
import url from './serverurl';
import { Buy } from '../models/buy';

@Injectable({
  providedIn: 'root'
})
export class BuyService {

  constructor(private http: HttpClient) { }
  getAll(): Observable<Buy[]> {
    return this.http.get<Buy[]>(url + "/buy")
  }

  add(ad: Buy): Observable<Buy> {
    return this.http.post<Buy>(url + "/buy", ad)
  }

  delete(id: any): Observable<any> {
    return this.http.delete(url + "/buy/" + id)
  }
  update(id: any, ad: Buy): Observable<Buy> {
    return this.http.put<Buy>(url + "/buy/" + id, ad)
  }
  search(id: any): Observable<Buy> {
    return this.http.get<Buy>(url + "/buy/" + id)
  }
  login(em: any, ps: any): Observable<Buy[]> {
    return this.http.get<Buy[]>(url + "/buy/" + em + "/" + ps)
  }
  searchbyemail(em: any): Observable<Buy> {
    return this.http.get<Buy>(url + "/buyem/" + em)
  }
}
