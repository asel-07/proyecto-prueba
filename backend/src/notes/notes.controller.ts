import { Controller, Get, Post, Body, Param, Patch, Delete, Query, HttpException, HttpStatus } from '@nestjs/common';
import { NotesService } from './notes.service';

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  // Obtener todas las notas activas
  @Get()
  async findAllActive(@Query('category') category?: string) {
    try {
      return await this.notesService.findAllActive(category);
    } catch (err: any) {
      console.error('findAllActive error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Obtener todas las notas archivadas
  @Get('archived')
  async findAllArchived(@Query('category') category?: string) {
    try {
      return await this.notesService.findAllArchived(category);
    } catch (err: any) {
      console.error('findAllArchived error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Crear nueva nota
  @Post()
  async create(@Body() data: { title: string; content: string }) {
    try {
      return await this.notesService.create(data);
    } catch (err: any) {
      console.error('create note error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Actualizar nota
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: { title?: string; content?: string },
  ) {
    try {
      return this.notesService.update(+id, data);
    } catch (err: any) {
      console.error('update note error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Archivar nota
  @Patch(':id/archive')
  archive(@Param('id') id: string) {
    try {
      return this.notesService.archive(+id);
    } catch (err: any) {
      console.error('archive note error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Desarchivar nota
  @Patch(':id/unarchive')
  unarchive(@Param('id') id: string) {
    try {
      return this.notesService.unarchive(+id);
    } catch (err: any) {
      console.error('unarchive note error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Eliminar nota
  @Delete(':id')
  remove(@Param('id') id: string) {
    try {
      return this.notesService.remove(+id);
    } catch (err: any) {
      console.error('remove note error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Crear/listar categorías
  @Post('categories')
  createCategory(@Body() data: { name: string }) {
    try {
      return this.notesService.createCategory(data.name);
    } catch (err: any) {
      console.error('createCategory error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('categories')
  listCategories() {
    try {
      return this.notesService.listCategories();
    } catch (err: any) {
      console.error('listCategories error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Agregar categoría a nota
  @Post(':id/categories')
  async addCategoryToNote(@Param('id') id: string, @Body() body: { name: string }) {
    try {
      return await this.notesService.addCategoryToNote(+id, body.name);
    } catch (err: any) {
      console.error('addCategoryToNote error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Quitar categoría de nota
  @Delete(':id/categories/:categoryId')
  removeCategoryFromNote(@Param('id') id: string, @Param('categoryId') categoryId: string) {
    try {
      return this.notesService.removeCategoryFromNote(+id, +categoryId);
    } catch (err: any) {
      console.error('removeCategoryFromNote error', err);
      throw new HttpException({ message: err?.message ?? String(err), stack: err?.stack }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
