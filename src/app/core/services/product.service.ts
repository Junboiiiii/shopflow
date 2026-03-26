import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../../models/product.model';

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://dummyjson.com/products';
  private MYR_RATE = 3.9;

  constructor(private http: HttpClient) {}

  private convertToMYR(products: Product[]): Product[] {
    return products.map(p => ({
      ...p,
      price: parseFloat((p.price * this.MYR_RATE).toFixed(2))
    }));
  }

  getAllProducts(): Observable<Product[]> {
    return this.http.get<ProductResponse>(`${this.apiUrl}?limit=100`).pipe(
      map(res => this.convertToMYR(res.products))
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
      map(p => ({ ...p, price: parseFloat((p.price * this.MYR_RATE).toFixed(2)) }))
    );
  }

  getAllCategories(): Observable<string[]> {
    return this.http.get<{ slug: string; name: string; url: string }[]>(
      `${this.apiUrl}/categories`
    ).pipe(
      map(categories => categories.map(c => c.slug))
    );
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<ProductResponse>(`${this.apiUrl}/category/${category}`).pipe(
      map(res => this.convertToMYR(res.products))
    );
  }
}