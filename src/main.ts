import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.useGlobalPipes(
  //   new ValidationPipe({
  //     whitelist: true,
  //     forbidNonWhitelisted: true,
  //     always: true,
  //   }),
  // );
  await app.listen(process.env.APP_PORT ?? 3000);
  console.log(`Server running on: ${await app.getUrl()}`);
}
bootstrap();
