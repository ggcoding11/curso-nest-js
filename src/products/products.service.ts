import { Injectable, Optional } from '@nestjs/common';
import { Product } from './products.entity.js';
import { CreateProductDTO } from './dto/create-product.dto.js';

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

  public create(data: CreateProductDTO): Product {
    const newProduct: Product = new Product(
      this.gerarProximoId(),
      data.name,
      data.price,
    );

    this.productList.push(newProduct);

    return newProduct;
  }

  public findById(id: number): Product | undefined {
    const product: Product | undefined = this.productList.find(
      (product) => product._id == id,
    );

    return product;
  }

  public gerarProximoId(): number {
    const ultimoIndice: number = this.productList.length - 1;

    const proximoId: number = this.productList[ultimoIndice]._id + 1;

    return proximoId;
  }
}
