import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from './entities/cart-item.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private cartRepository: Repository<CartItem>,
  ) {}

  async getCart(): Promise<CartItem[]> {
    return this.cartRepository.find();
  }

  async addToCart(itemData: Partial<CartItem>): Promise<CartItem> {
    let existing = await this.cartRepository.findOne({ where: { productId: itemData.productId } });
    if (existing) {
      existing.qty += 1;
      return this.cartRepository.save(existing);
    }
    const newItem = this.cartRepository.create({ ...itemData, qty: 1 });
    return this.cartRepository.save(newItem);
  }

  async clearCart(): Promise<void> {
    await this.cartRepository.clear();
  }
}