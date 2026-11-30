import { Controller, Get, Param } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { Product } from './products.entity.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  public findAll(): Product[] {
    return this.productsService.findAll();
  }

  @Get(":id")
  public findById(@Param("id") id: number): Product {
    return this.productsService.findById(id);
  }
}