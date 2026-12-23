```mermaid

---
title: TypeScript OOP Diagram
---
classDiagram
    class User{
    - NoteBook [ ] noteBooks
    - string id
    - string name
    - string email
    - string password
    - number phone
    - number age
    + addNoteBook(noteBook) void 
    + displayInfo() void
    }
    
    class Admin{
    + editNote(noteBook, noteId, newTitle, newContent)boolean
    }
    
    User <|-- Admin :extends 
    
    class Note{
    - string id
    - string title
    - string content
    - User author
    + preview () string
    + update (title, content) void
    + getId() string
    }
    
    Note <-- User
    
    class NoteBook{
    - Note [ ] notes
    + addNote(id, title, content, author) void
    + removeNote(Id) void
    + getNotes() Note [ ]
    + getNoteById(id)
    }
    
    NoteBook *-- Note : owns
    
    User o-- NoteBook : has
```