import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class TimeInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const start = Date.now();
    console.log('4. Interceptor: before controller');
    return next.handle().pipe(tap(() => {
      console.log('7. Interceptor: response in', Date.now() - start, 'ms');
    }));
  }
}
