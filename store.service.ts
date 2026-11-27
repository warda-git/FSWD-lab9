import {
  Injectable, UnauthorizedException, BadRequestException, NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class StoreService {
  products = [
    { id: 1, name: 'Wireless Earbuds', price: 3499 },
    { id: 2, name: 'Power Bank', price: 2999 },
    { id: 3, name: 'Smart Watch', price: 4999 },
    { id: 4, name: 'Bluetooth Speaker', price: 2499 },
  ];
  cart: any[] = [];
  orders: any[] = [];
  sessions = new Map<string, {email: string, role: string}>();

  // Demo accounts (class lab only, not secure for a real website)
  login(body: any) {
    const users = [
      { email: 'admin@apnacart.pk', password: 'admin123', role: 'admin' },
      { email: 'customer@apnacart.pk', password: 'customer123', role: 'customer' },
    ];
    const user = users.find(u => u.email === body?.email && u.password === body?.password);
    if (!user) throw new UnauthorizedException('Wrong email or password');
    const token = randomUUID();
    this.sessions.set(token, { email: user.email, role: user.role });
    return { token, role: user.role };
  }

  findUser(token: string) { return this.sessions.get(token); }

  getProducts() {
    console.log('6. Service: getting products');
    return this.products;
  }

  getProduct(id: number) {
    return this.products.find(p => p.id === id) || this.notFound('Product');
  }

  addProduct(body: any) {
    if (!body?.name || !(Number(body.price) > 0)) throw new BadRequestException('Name and positive price required');
    const product = { id: Date.now(), name: body.name, price: Number(body.price) };
    this.products.push(product);
    return product;
  }

  updateProduct(id: number, body: any) {
    const product = this.getProduct(id);
    if (body?.name !== undefined) product.name = body.name;
    if (body?.price !== undefined) {
      if (!(Number(body.price) > 0)) throw new BadRequestException('Price must be positive');
      product.price = Number(body.price);
    }
    return product;
  }

  deleteProduct(id: number) {
    this.getProduct(id);
    this.products = this.products.filter(p => p.id !== id);
    return { message: 'Product deleted' };
  }

  getCart() { return this.cart; }

  addToCart(body: any) {
    const product = this.getProduct(Number(body?.productId));
    const item = this.cart.find(p => p.id === product.id);
    if (item) item.quantity++;
    else this.cart.push({ ...product, quantity: 1 });
    return this.cart;
  }

  editCart(id: number, body: any) {
    const item = this.cart.find(p => p.id === id) || this.notFound('Cart item');
    const quantity = Number(body?.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) throw new BadRequestException('Quantity must be 1 or more');
    item.quantity = quantity;
    return this.cart;
  }

  removeFromCart(id: number) {
    if (!this.cart.some(p => p.id === id)) this.notFound('Cart item');
    this.cart = this.cart.filter(p => p.id !== id);
    return this.cart;
  }

  checkout(body: any, email: string) {
    if (this.cart.length === 0) throw new BadRequestException('Cart is empty');
    if (!body?.address) throw new BadRequestException('Address required');
    const total = this.cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const order = {
      id: Date.now(), customer: body.name || email, address: body.address,
      items: this.cart.map(item => ({ ...item })), total,
    };
    this.orders.push(order);
    this.cart = [];
    return order;
  }

  getOrders() { return this.orders; }

  notFound(what: string): never { throw new NotFoundException(what + ' not found'); }
}
