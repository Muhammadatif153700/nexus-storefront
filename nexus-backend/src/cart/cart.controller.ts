import { Controller, Get, Post, Body, Delete } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartItem } from './entities/cart-item.entity';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  async getCart() {
    return await this.cartService.getCart();
  }

  @Post()
  async addToCart(@Body() item: Partial<CartItem>) {
    return await this.cartService.addToCart(item);
  }

  @Delete()
  async clearCart() {
    await this.cartService.clearCart();
    return { message: 'Cart cleared' };
  }
}