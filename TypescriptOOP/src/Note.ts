import { User } from "./User";

export class Note {

    constructor(private id: string, private title: string, private content: string, private author: User) {}

    preview(): string {
        return `${this.title}: ${this.content.substring(0, 20)}...`;
    }

    getId(): string {
        return this.id;
    }

    update(title : string, content : string ): void{
        this.title = title
        this.content = content
    }
}
