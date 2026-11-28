import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  private products = [
    { id: 'a1', name: 'Acoustic Pro ANC', price: 299.99, category: 'audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=80', desc: 'Studio-grade active noise cancelling headphones.', rating: 5, reviews: 12 },
    { id: 'a2', name: 'Pulse Air', price: 149.99, category: 'audio', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1000&q=80', desc: 'True wireless earbuds.', rating: 4.5, reviews: 7 },
    { id: 'w1', name: 'Chronos Smartwatch', price: 199.50, category: 'wearables', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&q=80', desc: 'Titanium casing with AMOLED display.', rating: 4, reviews: 8 },
    { id: 'c1', name: 'Ergonomic Mouse', price: 79.99, category: 'accessories', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1000&q=80', desc: 'Customizable high-DPI optical sensor.', rating: 5, reviews: 15 },
  ];

  findAll() {
    return this.products;
  }

  findOne(id: string) {
    const product = this.products.find(p => p.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  create(createProductDto: CreateProductDto) {
    // We explicitly type the new product to match the array
    const newProduct = {
      id: 'prod_' + Date.now(),
      rating: 5,
      reviews: 0,
      name: createProductDto.name,
      price: createProductDto.price,
      category: createProductDto.category,
      image: createProductDto.image || '',
      desc: createProductDto.desc || '',
    };
    this.products.push(newProduct);
    return newProduct;
  }
}