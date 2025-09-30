import React from 'react';

const dummyNotes = [
  { id: 1, title: 'Catatan Kuliah Aljabar Linear' },
  { id: 2, title: 'Rangkuman Materi Kalkulus Bab 1' },
  { id: 3, title: 'Poin Penting Rapat Organisasi' },
];

const NotesList = () => {
  return (
    <div className="notes-card">
      <h2>Catatan Tersedia</h2>
      <p>Akses catatan yang sudah pernah dibuat sebelumnya.</p>
      <div className="notes-list">
        <ul>
          {dummyNotes.map((note) => (
            <li key={note.id}>{note.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NotesList;