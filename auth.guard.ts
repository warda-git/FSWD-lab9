import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { StoreService } from './store.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly store: StoreService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.replace('Bearer ', '');
    const user = this.store.findUser(token);
    if (!user) throw new UnauthorizedException('Login first / invalid token');
    request.user = user;
    console.log('2. AuthGuard: allowed');
    return true;
  }
}
