import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async onModuleInit() {
    const count = await this.productsRepository.count();
    if (count === 0) {
      const initialProducts = [
        { name: 'Acoustic Pro ANC', price: 299.99, category: 'audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=80', desc: 'Studio-grade active noise cancelling headphones.', rating: 5, reviews: 12 },
        { name: 'Pulse Air', price: 149.99, category: 'audio', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1000&q=80', desc: 'True wireless earbuds.', rating: 4.5, reviews: 7 },
        { name: 'Chronos Smartwatch', price: 199.50, category: 'wearables', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&q=80', desc: 'Titanium casing with AMOLED display.', rating: 4, reviews: 8 },
        { name: 'Ergonomic Mouse', price: 79.99, category: 'accessories', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1000&q=80', desc: 'Customizable high-DPI optical sensor.', rating: 5, reviews: 15 },
      ];
      await this.productsRepository.save(initialProducts);
      console.log('🌱 Database seeded with initial products!');
    }
  }

  async findAll(): Promise<Product[]> {
    return this.productsRepository.find();
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const newProduct = this.productsRepository.create(createProductDto);
    return this.productsRepository.save(newProduct);
  }

  async remove(id: string): Promise<void> {
    const result = await this.productsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
  }
}