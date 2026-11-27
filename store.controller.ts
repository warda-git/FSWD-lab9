import {
  Controller, Get, Post, Put, Delete, Param, Body, Req,
  UseGuards, ParseIntPipe,
} from '@nestjs/common';
import { StoreService } from './store.service';
import { AuthGuard } from './auth.guard';
import { RolesGuard } from './roles.guard';
import { Roles } from './roles.decorator';

@Controller()
export class StoreController {
  constructor(private readonly store: StoreService) {}

  @Get()
  home() { return { message: 'Welcome to ApnaCart API' }; }

  @Post('login')
  login(@Body() body: any) { return this.store.login(body); }

  @Get('products')
  products() { return this.store.getProducts(); }

  @Get('products/:id')
  product(@Param('id', ParseIntPipe) id: number) {
    return this.store.getProduct(id);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @Post('products')
  addProduct(@Body() body: any) { return this.store.addProduct(body); }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @Put('products/:id')
  updateProduct(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.store.updateProduct(id, body);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @Delete('products/:id')
  deleteProduct(@Param('id', ParseIntPipe) id: number) {
    return this.store.deleteProduct(id);
  }

  @UseGuards(AuthGuard)
  @Get('cart')
  cart() { return this.store.getCart(); }

  @UseGuards(AuthGuard)
  @Post('cart')
  addCart(@Body() body: any) { return this.store.addToCart(body); }

  @UseGuards(AuthGuard)
  @Put('cart/:id')
  editCart(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.store.editCart(id, body);
  }

  @UseGuards(AuthGuard)
  @Delete('cart/:id')
  removeCart(@Param('id', ParseIntPipe) id: number) {
    return this.store.removeFromCart(id);
  }

  @UseGuards(AuthGuard)
  @Post('checkout')
  checkout(@Body() body: any, @Req() req: any) {
    return this.store.checkout(body, req.user.email);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @Get('orders')
  orders() { return this.store.getOrders(); }
}
