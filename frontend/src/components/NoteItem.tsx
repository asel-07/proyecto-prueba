import { useState } from 'react';
import type { Note } from '../api/notes';
import { archiveNote, unarchiveNote, deleteNote, addCategoryToNote, removeCategoryFromNote, updateNote } from '../api/notes';
import './NoteItem.css';

export default function NoteItem({
  note,
  onRefresh,
}: {
  note: Note;
  onRefresh: () => void;
}) {
  const [newCategory, setNewCategory] = useState('');
  const handleArchive = async () => {
    note.archived ? await unarchiveNote(note.id) : await archiveNote(note.id);
    onRefresh();
  };

  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);

  const handleEdit = () => {
    setEditing(true);
  };

  const handleSave = async () => {
    await updateNote(note.id, { title: editTitle, content: editContent });
    setEditing(false);
    onRefresh();
  };

  const handleCancel = () => {
    setEditing(false);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const handleDelete = async () => {
    await deleteNote(note.id);
    onRefresh();
  };

  const handleAddCategory = async () => {
    if (!newCategory) return;
    await addCategoryToNote(note.id, newCategory);
    setNewCategory('');
    onRefresh();
  };

  const handleRemoveCategory = async (categoryId: number) => {
    await removeCategoryFromNote(note.id, categoryId);
    onRefresh();
  };

  return (
    <div className={`note-item ${note.archived ? 'archived' : ''}`}>
      {editing ? (
        <div>
          <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
          <textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} />
        </div>
      ) : (
        <>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
        </>
      )}
      <div className="buttons">
        <button onClick={handleArchive}>
          {note.archived ? 'Unarchive' : 'Archive'}
        </button>
        <button onClick={handleDelete}>Delete</button>
        {!editing ? (
          <button onClick={handleEdit}>Edit</button>
        ) : (
          <>
            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancel}>Cancel</button>
          </>
        )}
      </div>

      <div style={{ marginTop: 8 }}>
        <strong>Categories: </strong>
        {note.categories && note.categories.length > 0 ? (
          note.categories.map((c) => (
            <span key={c.id} style={{ marginRight: 8 }}>
              {c.name} <button onClick={() => handleRemoveCategory(c.id)}>x</button>
            </span>
          ))
        ) : (
          <span>—</span>
        )}
        <div style={{ marginTop: 6 }}>
          <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="Add category" />
          <button onClick={handleAddCategory} style={{ marginLeft: 6 }}>Add</button>
        </div>
      </div>
    </div>
  );
}
