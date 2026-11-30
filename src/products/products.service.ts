import { Injectable, Optional } from '@nestjs/common';
import { Product } from './products.entity.js';

@Injectable()
export class ProductsService {
  private productList = [
    new Product(1, 'Teclado', 23.3),
    new Product(2, 'Mouse', 10.2),
    new Product(3, 'Computador', 120.4),
  ];

  public findAll(): Product[] {
    return this.productList;
  }

  public findById(id: number): Product | undefined {
    const product: Product | undefined = this.productList.find(
      (product) => product._id == id,
    );

    return product;
  }
}
