import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import url from './serverurl';


@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }
  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(url + "/product")
  }
  search(id: any): Observable<Product> {
    return this.http.get<Product>(url + "/product/" + id)
  }
  add(ad: Product): Observable<Product> {
    return this.http.post<Product>(url + "/product", ad)
  }
  update(id: any, ad: Product): Observable<Product> {
    return this.http.put<Product>(url + "/product/" + id, ad)
  }
  delete(id: any): Observable<any> {
    return this.http.delete(url + "/product/" + id)
  }



}
