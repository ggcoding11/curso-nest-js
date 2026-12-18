import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  NotFoundException,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { Product } from './products.entity.js';
import { CreateProductDTO } from './dto/create-product.dto.js';
import { UpdateProductDTO } from './dto/update-product.dto.js';
import { PartialUpdateDTO } from './dto/partial-update.dto.js';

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

  @Put(':id')
  public update(
    @Body() data: UpdateProductDTO,
    @Param('id') id: number,
  ): Product {
    return this.productsService.update(data, id);
  }

  @Delete(':id')
  public deleteById(@Param('id') id: number): void {
    this.productsService.deleteById(id);
  }

  @Get(':id')
  public findById(@Param('id') id: number): Product {
    return this.productsService.findById(id);
  }

  @Patch(':id')
  public partialUpdate(
    @Body() data: PartialUpdateDTO,
    @Param('id') id: number,
  ): Product {
    return this.productsService.partialUpdate(id, data);
  }
}