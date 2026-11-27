import { Catch, ArgumentsHost, ExceptionFilter, HttpException } from '@nestjs/common';

@Catch(HttpException)
export class ErrorFilter implements ExceptionFilter {
  catch(error: HttpException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    console.log('ExceptionFilter: error', error.getStatus());
    response.status(error.getStatus()).json({
      statusCode: error.getStatus(),
      message: error.message,
    });
  }
}
