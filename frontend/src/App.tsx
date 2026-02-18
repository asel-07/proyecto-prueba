import { useState, useEffect, useRef } from 'react';
import NoteItem from './components/NoteItem';
import { getNotes, getArchivedNotes, createNote, listCategories } from './api/notes';
import type { Note } from './api/notes';
import './App.css';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tab, setTab] = useState<'active' | 'archived'>('active');
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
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
        const data = tab === 'active' ? await getNotes(selectedCategory) : await getArchivedNotes(selectedCategory);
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
          setError('Unable to connect to backend. Notes will appear after connection.');
          return;
        }
        const delay = baseDelay * Math.pow(2, attempt);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  };

  const handleAddNote = async () => {
    if (!title || !content) return alert('Please fill in both fields!');
    await createNote(title, content);
    setTitle('');
    setContent('');
    fetchAll();
  };

  const fetchAll = async () => {
    await fetchCategories();
    await fetchNotes();
  };

  const fetchCategories = async () => {
    try {
      const cats = await listCategories();
      if (!mounted.current) return;
      setCategories(cats);
    } catch (e) {
      console.warn('Failed to load categories', e);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [tab, selectedCategory]);

  return (
    <div className="app">
      <h1> My Notes App</h1>

      <div className="create-note">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button onClick={handleAddNote}>Add Note</button>
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => setTab('active')} disabled={tab === 'active'}>Active</button>
        <button onClick={() => setTab('archived')} disabled={tab === 'archived'} style={{ marginLeft: 8 }}>Archived</button>
        <select value={selectedCategory ?? ''} onChange={(e) => setSelectedCategory(e.target.value || undefined)} style={{ marginLeft: 12 }}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>

        <h2 style={{ marginTop: 12 }}>{tab === 'active' ? 'Notes' : 'Archived'}</h2>
        <div className="notes-container">
          {loading && <p>Loading notes...</p>}
          {error && <p style={{ color: 'red' }}>{error}</p>}
          {!loading && notes.length === 0 && !error && <p>No notes yet!</p>}
          {notes.map((note) => (
            <NoteItem key={note.id} note={note} onRefresh={fetchAll} />
          ))}
        </div>
      </div>
    </div>
  );
}
export default App;
