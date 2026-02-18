import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private readonly prisma: PrismaService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  async health() {
    try {
      await (this.prisma as any).$queryRaw`SELECT 1`;
      return { status: 'ok' };
    } catch (err) {
      console.error('Health check failed:', err);
      return { status: 'error', details: err?.message ?? String(err) };
    }
  }
}
