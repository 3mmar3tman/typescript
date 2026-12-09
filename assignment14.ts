
class User {
  protected id: number;
  public name: string;
  public email: string;
  private password: string;
  public phone: string;
  private age: number;

  constructor(id: number,name: string,email: string,password: string,phone: string,age: number)
  {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;

    if (age < 18 || age > 60) {
      throw new Error("Age must be between 18 and 60");
    }

    this.age = age;
  }

  displayInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this.age}`);
  }


  private notebooks: NoteBook[] = [];

  addNotebook(notebook: NoteBook): void {
  this.notebooks.push(notebook);
  }

  getNotebooks(): NoteBook[] {
  return this.notebooks;
  }

}


class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }

  manageNotes(): void {
    console.log(`${this.name} is managing notes`);
  }
}


class Note {
  public id: number;
  public title: string;
  public content: string;
  public author: User;

  constructor(
    id: number,
    title: string,
    content: string,
    author: User
  ) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
  }

  preview(): string {
    return this.content.substring(0, 30) + "...";
  }
}


class NoteBook {
  private notes: Note[] = [];

  addNote(note: Note): void {
    this.notes.push(note);
    console.log("Note added successfully");
  }

  removeNote(noteId: number): void {
    this.notes = this.notes.filter(
      (note) => note.id !== noteId
    );

    console.log("Note removed successfully");
  }

  getNotes(): Note[] {
    return this.notes;
  }
}



class Storage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(item: T): void {
    this.items = this.items.filter(
      (currentItem) => currentItem !== item
    );
  }

  getAllItems(): T[] {
    return this.items;
  }
}




