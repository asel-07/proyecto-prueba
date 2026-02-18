import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const connectionString = process.env.DATABASE_URL!;
    try {
      super({ adapter: new PrismaPg({ connectionString }) });
    } catch (err) {
      console.error('Prisma client initialization failed. Verify DATABASE_URL and Prisma configuration.');
      throw err;
    }
  }

  async onModuleInit() {
    try {
      await this.$connect();
    } catch (err) {
      console.error('Failed to connect to the database.');
      console.error(err);
      throw err;
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
