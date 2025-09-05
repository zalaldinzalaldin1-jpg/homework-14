
class BookList {
  constructor() {
    this.books = [];            
    this.favoriteBook = "";   
  }

  addBook(title, author) {
    const newBook = { title: title, author: author };
    this.books.push(newBook);
  }

  setFavoriteBook(title) {
    const found = this.books.find(book => book.title === title);
    if (found) {
      this.favoriteBook = title;
    } else {
      console.log(`"${title}" nomli kitob royxatda topilmadi.`);
    }
  }

  getBooksList() {
    if (this.books.length === 0) {
      console.log("Kitoblar royxati bo'sh.");
    } else {
      console.log("Kitoblar ro'yxati:");
      this.books.forEach(book => {
        console.log(`${book.title}, muallif: ${book.author}`);
      });
    }
  }

  getFavoriteBook() {
    if (this.favoriteBook) {
      console.log(`Sevimli kitob: "${this.favoriteBook}"`);
    } else {
      console.log("Sevimli kitob belgilanmagan.");
    }
  }
}

const myBooks = new BookList();

myBooks.addBook("Alkimyogar", "Paulo Koelo");
myBooks.addBook("1984", "Jorj Oruell");
myBooks.addBook("Yolg'izlikning yuz yili", "Gabriel Garsia Markes");

myBooks.getBooksList();

myBooks.setFavoriteBook("1984");

myBooks.getFavoriteBook();
