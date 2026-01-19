
import { STORAGE_KEY } from '../config/constants.js';

export const saveNotes = (notes) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));

export const loadNotes = () =>
  JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
