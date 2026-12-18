import { Injectable, NotFoundException, Optional } from '@nestjs/common';
import { Product } from './products.entity.js';
import { CreateProductDTO } from './dto/create-product.dto.js';
import { UpdateProductDTO } from './dto/update-product.dto.js';
import { PartialUpdateDTO } from './dto/partial-update.dto.js';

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
      (product) => product._id == id,
    );

    if (!product) {
      throw new NotFoundException('Produto com esse id não foi encontrado!');
    }

    return product;
  }

  public update(data: UpdateProductDTO, id: number): Product {
    const product: Product | undefined = this.productList.find(
      (product) => product._id == id,
    );

    if (!product) {
      throw new NotFoundException('Produto com esse id não foi encontrado!');
    }

    const index: number = this.productList.indexOf(product);

    product._name = data.name;
    product._price = data.price;

    this.productList[index] = product;

    return product;
  }

  public deleteById(id: number): void {
    const product: Product | undefined = this.productList.find(
      (product) => product._id == id,
    );

    if (!product) {
      throw new NotFoundException('Produto com esse id não foi encontrado!');
    }

    this.productList = this.productList.filter((product) => product._id != id);
  }

  public partialUpdate(id: number, data: PartialUpdateDTO): Product {
    const product: Product | undefined = this.productList.find(
      (product) => product._id == id,
    );

    if (!product) {
      throw new NotFoundException('Produto com esse id não foi encontrado!');
    }

    const index: number = this.productList.indexOf(product);

    if (data.name) {
      product._name = data.name;
    }

    if (data.price) {
      product._price = data.price;
    }

    this.productList[index] = product;

    return product;
  }

  public gerarProximoId(): number {
    const ultimoIndice: number = this.productList.length - 1;

    const proximoId: number = this.productList[ultimoIndice]._id + 1;

    return proximoId;
  }
}
