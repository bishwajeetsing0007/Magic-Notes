
import { qs } from '../utils/dom.utils.js';
import { addNote, getNotes } from './notes.module.js';

export const renderNotes = () => {
  const container = qs('notesContainer');
  container.innerHTML = '';
  getNotes().forEach(n => {
    const div = document.createElement('div');
    div.innerHTML = `<h3>${n.title}</h3><p>${n.content}</p>`;
    container.appendChild(div);
  });
};

export const bindUI = () => {
  qs('addNoteBtn').onclick = () => {
    addNote(qs('noteTitle').value, qs('noteText').value);
    renderNotes();
  };
};
