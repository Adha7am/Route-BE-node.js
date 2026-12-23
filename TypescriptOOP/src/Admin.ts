
import { NoteBook } from './NoteBook';
import { User } from './User';

export class Admin extends User {

    //notes
    constructor(id: string, name: string, email: string, password: string, phone: string, age: number) {
        super(id, name, email, password, phone, age);
    }

    // a method that allows admin to manage notes ??
    editNote(
        notebook: NoteBook,
        noteId: string,
        newTitle: string,
        newContent: string
    ): boolean {
        const note = notebook.getNoteById(noteId);
        if (!note) return false;

        note.update(newTitle, newContent);
        return true;
    }

}
