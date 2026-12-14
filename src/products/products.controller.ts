import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { Product } from './products.entity.js';
import { CreateProductDTO } from './dto/create-product.dto.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  public findAll(): Product[] {
    return this.productsService.findAll();
  }

  @Post()
  public create(@Body() data: CreateProductDTO): Product {
    return this.productsService.create(data);
  }

  @Get(':id')
  public findById(@Param('id') id: number): Product {
    console.log(id)

    const product = this.productsService.findById(id);

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    return product;
  }
}
