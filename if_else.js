// Define the Book class
class Book {
    constructor(title, author, yearPublished) {
      this.title = title;
      this.author = author;
      this.yearPublished = yearPublished;
    }
  
    toString() {
      return `'${this.title}' by ${this.author}, published in ${this.yearPublished}`;
    }
  }
  
  // Define the Library class
  class Library {
    constructor() {
      this.books = [];
    }
  
    addBook(book) {
      this.books.push(book);
      console.log(`Book '${book.title}' added to the library.`);
    }
  
    removeBook(title) {
      const bookIndex = this.books.findIndex(book => book.title === title);
      if (bookIndex !== -1) {
        this.books.splice(bookIndex, 1);
        console.log(`Book '${title}' removed from the library.`);
      } else {
        console.log(`Book '${title}' not found.`);
      }
    }
  
    listBooks() {
      if (this.books.length === 0) {
        console.log("No books in the library.");
      } else {
        console.log("Books in the library:");
        this.books.forEach(book => console.log(book.toString()));
      }
    }
  }
  
  // Create a Library instance
  const myLibrary = new Library();
  
  // Create Book instances
  const book1 = new Book("1984", "George Orwell", 1949);
  const book2 = new Book("To Kill a Mockingbird", "Harper Lee", 1960);
  const book3 = new Book("The Great Gatsby", "F. Scott Fitzgerald", 1925);
  
  // Add books to the library
  myLibrary.addBook(book1);
  myLibrary.addBook(book2);
  myLibrary.addBook(book3);
  
  // List all books
  myLibrary.listBooks();
  
  // Remove a book by title
  myLibrary.removeBook("1984");
  
  // List books after removal
  myLibrary.listBooks();
  