import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  // Explicitly bind to 0.0.0.0 to avoid IPv6/IPv4 confusion
  await app.listen(3000, '0.0.0.0');

  console.log(`🚀 Relief Fund Backend live at http://localhost:3000`);
}
bootstrap();
