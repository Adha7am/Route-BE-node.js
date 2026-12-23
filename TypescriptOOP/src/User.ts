
import { NoteBook } from "./NoteBook";

export class User {

    private noteBooks: NoteBook[] = []
    private age: number
    constructor(private id: string, private name: string, private email: string, private password: string, private phone: string, age : number) {
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60.");
        }
        this.age = age
    }

    addNoteBook(noteBook: NoteBook): void {
        this.noteBooks.push(noteBook)
    }

    displayInfo(): void {
        console.log(`User Info:
        ID: ${this.id}
        Name: ${this.name}
        Email: ${this.email}
        Phone: ${this.phone}
        Age: ${this.age}`);
    }

}