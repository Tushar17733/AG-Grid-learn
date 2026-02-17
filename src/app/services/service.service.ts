import { Injectable  } from '@angular/core';
import { Product,ProductsResponse } from '../models/interface.model';
import { HttpClient } from '@angular/common/http';
import { ColDef } from 'ag-grid-community';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  private apiUrl = 'https://dummyjson.com/products?limit=100';

  constructor(private http: HttpClient) { }

  // get only products array
  getProducts(): Observable<Product[]> {
    return this.http.get<ProductsResponse>(this.apiUrl)
      .pipe(
        map(res => res.products)
      );
  }
}

