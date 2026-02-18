import { useEffect, useState, useRef } from 'react';
import { getNotes, createNote } from '../api/notes';
import type { Note } from '../api/notes';
import NoteItem from './NoteItem';

export default function NotesList() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const fetchNotes = async (retries = 6, baseDelay = 500) => {
    setLoading(true);
    setError(null);
    for (let attempt = 0; attempt < retries; attempt++) {
      try {
        const data = await getNotes();
        if (!mounted.current) return;
        setNotes(data);
        setLoading(false);
        setError(null);
        return;
      } catch (err: any) {
        const last = attempt === retries - 1;
        console.warn(`getNotes attempt ${attempt + 1} failed`, err);
        if (last) {
          if (!mounted.current) return;
          setNotes([]);
          setLoading(false);
          setError('No se pudo conectar con el backend. Reintentando al crear una nota.');
          return;
        }
        const delay = baseDelay * Math.pow(2, attempt);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  };

  const handleCreate = async () => {
    if (!title || !content) return;
    await createNote(title, content);
    setTitle('');
    setContent('');
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <h2>Crear Nota</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Contenido"
      />
      <button onClick={handleCreate}>Crear Nota</button>

      <h2>Notas</h2>
      {loading && <div>Cargando notas...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {!loading && notes.length === 0 && !error && <div>No hay notas.</div>}
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onRefresh={fetchNotes} />
      ))}
    </div>
  );
}
