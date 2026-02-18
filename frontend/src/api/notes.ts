export interface Note {
  id: number;
  title: string;
  content: string;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
  categories?: { id: number; name: string }[];
}

// URL backend
const API_URL = 'http://localhost:3000';

export async function getNotes(category?: string): Promise<Note[]> {
  const url = new URL(`${API_URL}/notes`);
  if (category) url.searchParams.set('category', category);
  const res = await fetch(url.toString());
  if (!res.ok) {
    console.error('getNotes failed', res.status, await res.text());
    throw new Error('Failed to fetch notes');
  }
  return res.json();
}

export async function getArchivedNotes(category?: string): Promise<Note[]> {
  const url = new URL(`${API_URL}/notes/archived`);
  if (category) url.searchParams.set('category', category);
  const res = await fetch(url.toString());
  if (!res.ok) {
    console.error('getArchivedNotes failed', res.status, await res.text());
    throw new Error('Failed to fetch archived notes');
  }
  return res.json();
}

export async function createNote(title: string, content: string): Promise<Note> {
  const res = await fetch(`${API_URL}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  });
  if (!res.ok) {
    console.error('createNote failed', res.status, await res.text());
    throw new Error('Failed to create note');
  }
  return res.json();
}

export async function updateNote(id: number, data: { title?: string; content?: string }): Promise<Note> {
  const res = await fetch(`${API_URL}/notes/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    console.error('updateNote failed', res.status, await res.text());
    throw new Error('Failed to update note');
  }
  return res.json();
}

export async function archiveNote(id: number) {
  const res = await fetch(`${API_URL}/notes/${id}/archive`, { method: 'PATCH' });
  if (!res.ok) console.error('archiveNote failed', res.status, await res.text());
}

export async function unarchiveNote(id: number) {
  const res = await fetch(`${API_URL}/notes/${id}/unarchive`, { method: 'PATCH' });
  if (!res.ok) console.error('unarchiveNote failed', res.status, await res.text());
}

export async function deleteNote(id: number) {
  const res = await fetch(`${API_URL}/notes/${id}`, { method: 'DELETE' });
  if (!res.ok) console.error('deleteNote failed', res.status, await res.text());
}

// Categorias
export async function listCategories(): Promise<{ id: number; name: string }[]> {
  const res = await fetch(`${API_URL}/notes/categories`);
  if (!res.ok) throw new Error('Failed to list categories');
  return res.json();
}

export async function addCategoryToNote(noteId: number, name: string) {
  const res = await fetch(`${API_URL}/notes/${noteId}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) console.error('addCategoryToNote failed', res.status, await res.text());
  return res.json();
}

export async function removeCategoryFromNote(noteId: number, categoryId: number) {
  const res = await fetch(`${API_URL}/notes/${noteId}/categories/${categoryId}`, {
    method: 'DELETE',
  });
  if (!res.ok) console.error('removeCategoryFromNote failed', res.status, await res.text());
  return res.json();
}
