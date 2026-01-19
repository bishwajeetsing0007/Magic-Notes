
import { saveNotes, loadNotes } from '../services/storage.service.js';

let notes = loadNotes();

export const addNote = (title, content) => {
  notes.push({ id: Date.now(), title, content });
  saveNotes(notes);
};

export const getNotes = () => notes;
