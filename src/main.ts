import { AppModule } from './app.module';
import { NestFactory } from '@nestjs/core';
import { AppValidationPipe } from './common/pipes/validation.pipe';
import { UnauthorizedExceptionFilter } from './common/exceptions/unauthorized-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(AppValidationPipe);
  
  app.useGlobalFilters(new UnauthorizedExceptionFilter());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
