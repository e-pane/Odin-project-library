//array of objects to store each book as an object
const myLibrary = [
                    {"title":"Great Gatsby", "author":"F.Scott Fitzgerald", "pages": 500},
                    {"title":"The Little Prince", "author":"St.Exupery", "pages": 250},
                  ];

//constructor to build a book object//
// function Book(title, author, pages) {
//     this.id = crypto.randomUUID(); 
//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//     this._read = false;
// }

// refactored to use Class
class Book {
    constructor(title, author, pages) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this._read = false;
    }
    get read() {
        return this._read;        
    }

    set read(value) {
        this._read = value;
    }
}

//getter and setter to read and write the "read" property of a book
// but refactored to just be prototype methods within the class body (but outside the constructor)
// Object.defineProperty(Book.prototype, "read", {
//     get: function() {
//         return this._read;        
//     },
//     set: function(value) {
//         this._read = value;
//     }
// });

//create a new book
function createBook(author, title, pages) {
    const book = new Book(title, author, pages);
    addBookToLibrary(book);
}

function addBookToLibrary(book) {
    myLibrary.push(book);
    displayLibrary(myLibrary);
}

function displayLibrary(myLibrary) {
    const container = document.querySelector("#library");
    container.textContent = "";
    for (let book of myLibrary) {
        const card = document.createElement("div");
        card.classList.add("card");

        const title = document.createElement("h1");
        title.textContent = book.title;

        const author = document.createElement("h3");
        author.textContent = book.author;

        const pages = document.createElement("p");
        pages.textContent = `${book.pages} pages`;

        const read = document.createElement("button");
        read.classList.add("read-btn");
        read.textContent = book.read ? "Mark as Unread" : "Mark as Read";

        read.addEventListener("click", () => {
            book.read = !book.read;
            read.textContent = book.read ? "Mark as Unread" : "Mark as Read";
        })

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            const index = myLibrary.findIndex(b => b.id === book.id );
            if (index !== -1) {
                myLibrary.splice(index, 1);
                displayLibrary(myLibrary);          
            }
        });


        card.append(title, author, pages, read, deleteButton);
        container.append(card);
    }
}

const newBookBtn = document.querySelector(".new-book-btn");
const bookForm = document.querySelector(".book-input");

newBookBtn.addEventListener("click", () => {
  bookForm.classList.remove("hidden"); // show the form
});

const submitButton = document.querySelector(".submit-book");
submitButton.addEventListener("click", (event) => {
  event.preventDefault();

  const author = document.querySelector("#author").value;
  const title = document.querySelector("#title").value;
  const pages = document.querySelector("#pages").value;

  createBook(author, title, pages);

  bookForm.classList.add("hidden"); // hide the form
  newBookBtn.classList.remove("hidden"); // show the button again
  bookForm.reset(); // clear the form
});



