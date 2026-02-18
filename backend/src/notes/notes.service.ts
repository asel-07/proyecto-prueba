import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) {}

  private prismaSchemaError(err: any) {
    const message =
      'Prisma schema/client mismatch or relation missing. \nPlease run `npx prisma generate` and apply migrations (e.g. `npx prisma migrate dev` or `npx prisma migrate deploy`) to sync the client with your schema.';
    const wrapped: any = new Error(message + (err?.message ? '\nOriginal: ' + err.message : ''));
    wrapped.original = err;
    return wrapped;
  }

  // Listar todas las notas activas (opcionalmente filtrar por categoría name)
  async findAllActive(categoryName?: string) {
    const where: any = { archived: false };
    if (categoryName) {
      where.categories = { some: { name: categoryName } };
    }
    try {
      return (this.prisma as any).note.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: { categories: true },
      });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  // Listar todas las notas archivadas (opcionalmente filtrar por categoría name)
  async findAllArchived(categoryName?: string) {
    const where: any = { archived: true };
    if (categoryName) {
      where.categories = { some: { name: categoryName } };
    }
    try {
      return (this.prisma as any).note.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: { categories: true },
      });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  // Crear nueva nota
  async create(data: { title: string; content: string }) {
    try {
      return (this.prisma as any).note.create({
        data: {
          title: data.title,
          content: data.content,
          archived: false,
        },
        include: { categories: true },
      });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  // Actualizar nota
  async update(id: number, data: { title?: string; content?: string }) {
    try {
      return (this.prisma as any).note.update({
        where: { id },
        data,
        include: { categories: true },
      });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  // Archivar nota
  async archive(id: number) {
    try {
      return (this.prisma as any).note.update({
        where: { id },
        data: { archived: true },
        include: { categories: true },
      });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  // Desarchivar nota
  async unarchive(id: number) {
    try {
      return (this.prisma as any).note.update({
        where: { id },
        data: { archived: false },
        include: { categories: true },
      });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  // Eliminar nota
  async remove(id: number) {
    try {
      return (this.prisma as any).note.delete({
        where: { id },
      });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  // Categorías: crear y listar
  async createCategory(name: string) {
    try {
      return (this.prisma as any).category.upsert({
        where: { name },
        update: {},
        create: { name },
      });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  async listCategories() {
    try {
      return (this.prisma as any).category.findMany({ orderBy: { name: 'asc' } });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  // Agregar categoría a una nota (crea la categoría si no existe)
  async addCategoryToNote(noteId: number, categoryName: string) {
    try {
      const category = await this.createCategory(categoryName);
      return (this.prisma as any).note.update({
        where: { id: noteId },
        data: { categories: { connect: { id: category.id } } },
        include: { categories: true },
      });
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }

  // Quitar categoría de una nota
  async removeCategoryFromNote(noteId: number, categoryId: number) {
    try {
      const updated = await (this.prisma as any).note.update({
        where: { id: noteId },
        data: { categories: { disconnect: { id: categoryId } } },
        include: { categories: true },
      });

      const linkedNotesCount = await (this.prisma as any).note.count({
        where: { categories: { some: { id: categoryId } } },
      });
      if (linkedNotesCount === 0) {
        try {
          await (this.prisma as any).category.delete({ where: { id: categoryId } });
        } catch (e) {
          console.warn('Failed to delete unused category', e);
        }
      }

      return updated;
    } catch (err: any) {
      throw this.prismaSchemaError(err);
    }
  }
}
