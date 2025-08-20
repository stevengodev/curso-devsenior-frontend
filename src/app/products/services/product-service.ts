import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
 
  constructor() { }

  getProducts(): Observable<Product[]> {
    
    const products: Product[] = [
      {
        id: 1,
        name: 'Laptop Gaming Pro',
        price: 1299.99,
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop'
      },
      {
        id: 2,
        name: 'Smartphone Galaxy S23',
        price: 899.99,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop'
      },
      {
        id: 3,
        name: 'Auriculares Bluetooth Premium',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop'
      },
      {
        id: 4,
        name: 'Tablet iPad Air',
        price: 599.99,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop'
      },
      {
        id: 5,
        name: 'Cámara DSLR Canon',
        price: 799.99,
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop'
      },
      {
        id: 6,
        name: 'Reloj Inteligente Apple Watch',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop'
      },
      {
        id: 7,
        name: 'Monitor UltraWide LG',
        price: 499.99,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop'
      },
    ];


    return of(products);

  }
  
}
