import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ApiProduct {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
}

export interface ProductsResponse {
  success: boolean;
  count: number;
  data: ApiProduct[];
}

export interface ProductResponse {
  success: boolean;
  data: ApiProduct;
}

export interface ProductFilters {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
}

@Injectable({ providedIn: 'root' })
export class ApiProductService {
  constructor(private http: HttpClient) {}

  getProducts(filters?: ProductFilters): Observable<ApiProduct[]> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.search) params = params.set('search', filters.search);
      if (filters.category) params = params.set('category', filters.category);
      if (filters.minPrice) params = params.set('minPrice', filters.minPrice.toString());
      if (filters.maxPrice) params = params.set('maxPrice', filters.maxPrice.toString());
      if (filters.sort) params = params.set('sort', filters.sort);
    }

    return this.http.get<ProductsResponse>(`${environment.apiUrl}/products`, { params }).pipe(
      map(response => response.data)
    );
  }

  getProductById(id: string): Observable<ApiProduct> {
    return this.http.get<ProductResponse>(`${environment.apiUrl}/products/${id}`).pipe(
      map(response => response.data)
    );
  }

  createProduct(product: Partial<ApiProduct>): Observable<ApiProduct> {
    return this.http.post<ProductResponse>(`${environment.apiUrl}/products`, product).pipe(
      map(response => response.data)
    );
  }

  updateProduct(id: string, product: Partial<ApiProduct>): Observable<ApiProduct> {
    return this.http.put<ProductResponse>(`${environment.apiUrl}/products/${id}`, product).pipe(
      map(response => response.data)
    );
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/products/${id}`);
  }
}
