import { Note } from './Note';
import { User } from './User';

export class NoteBook  {
    private notes: Note[] = [];
    constructor(notes: Note[] = []) {}

    addNote(id : string , title: string , content: string , author: User ): void {
        const newNote = new Note(id, title, content, author);
        this.notes.push(newNote);
    }

    removeNote(id: string): void {
        //public id
        this.notes = this.notes.filter(note => note.getId() !== id);
    }

    getNotes(): Note[] {
        return [...this.notes]
    }

    getNoteById(id:string): Note | undefined {
        return this.notes.filter(n => n.getId() === id)[0]
    }
}