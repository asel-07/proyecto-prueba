import { Module } from '@nestjs/common';
import { NotesModule } from './notes/notes.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [NotesModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
