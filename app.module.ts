import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { StoreController } from './store.controller';
import { StoreService } from './store.service';
import { LoggerMiddleware } from './logger.middleware';
import { TimeInterceptor } from './time.interceptor';
import { ErrorFilter } from './error.filter';

@Module({
  controllers: [StoreController],
  providers: [
    StoreService,
    { provide: APP_INTERCEPTOR, useClass: TimeInterceptor },
    { provide: APP_FILTER, useClass: ErrorFilter },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
