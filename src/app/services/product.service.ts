import { Injectable } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { Product } from '../models/product.model';
import { ApiProductService, ApiProduct } from './api-product.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private apiProductService: ApiProductService) {}

  getProducts(filters?: any): Observable<Product[]> {
    return this.apiProductService.getProducts(filters).pipe(
      map(apiProducts => apiProducts.map(this.convertToProduct))
    );
  }

  getProductById(id: string): Observable<Product | undefined> {
    return this.apiProductService.getProductById(id).pipe(
      map(apiProduct => this.convertToProduct(apiProduct))
    );
  }

  private convertToProduct(apiProduct: ApiProduct): Product {
    return {
      id: apiProduct._id,
      name: apiProduct.name,
      price: apiProduct.price,
      description: apiProduct.description,
      image: apiProduct.image,
      category: apiProduct.category
    };
  }
}
