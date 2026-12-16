import { Injectable, NotFoundException, Optional } from '@nestjs/common';
import { Product } from './products.entity.js';
import { CreateProductDTO } from './dto/create-product.dto.js';
import { UpdateProductDTO } from './dto/update-product.dto.js';

@Injectable()
export class ProductsService {
  private productList: Product[] = [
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

  public findById(id: number): Product {
    const product: Product | undefined = this.productList.find(
      (product) => product.getId == id,
    );

    if (!product) {
      throw new NotFoundException('Produto com esse id não foi encontrado!');
    }

    return product;
  }

  public update(data: UpdateProductDTO, id: number): Product {
    const product: Product | undefined = this.productList.find(
      (product) => product.getId == id,
    );

    if (!product) {
      throw new NotFoundException('Produto com esse id não foi encontrado!');
    }

    product.setName("dsf");
    product.setPrice(data.price)

  }

  public deleteById(id: number): void {
    const product: Product | undefined = this.productList.find(
      (product) => product.getId == id,
    );

    if (!product) {
      throw new NotFoundException('Produto com esse id não foi encontrado!');
    }

    this.productList = this.productList.filter((product) => product.getId != id);
  }

  public gerarProximoId(): number {
    const ultimoIndice: number = this.productList.length - 1;

    const proximoId: number = this.productList[ultimoIndice].getId + 1;

    return proximoId;
  }
}
