// ----------------------
// GLOBAL VARIABLES
// ----------------------
const addBooksection = document.querySelector(".add-book-section");
const toggleFormBtn = document.getElementById("toggle-form");
const typeSelect = document.getElementById("type");
const ebookDetails = document.getElementById("ebook-details");
const bookForm = document.getElementById("book-form");
const bookList = document.getElementById("book-list");

let books = [];

// ----------------------
// FEATURE 1: TOGGLE FORM
// ----------------------
toggleFormBtn.addEventListener("click", () => {
  if (addBooksection.style.display === "none") {
    addBooksection.style.display = "block";
    toggleFormBtn.textContent = "Hide Form";
  } else {
    addBooksection.style.display = "none";
    toggleFormBtn.textContent = "Add New Book";
  }
});

// ----------------------
// FEATURE 2: EBOOK FIELD
// ----------------------
typeSelect.addEventListener("change", () => {
  if (typeSelect.value === "ebook") {
    ebookDetails.style.display = "block";
  } else {
    ebookDetails.style.display = "none";
  }
});

// ----------------------
// BOOK CLASS
// ----------------------
class Book {
  constructor(title, author) {
    this.id = Date.now();
    this.title = title;
    this.author = author;
    this.type = "physical";
    this.available = true;
    this.borrower = null;
  }

  borrow(name) {
    this.borrower = name;
    this.available = false;
  }

  markReturn() {
    this.borrower = null;
    this.available = true;
  }

  getHTML() {
    const card = document.createElement("div");
    card.className = `book-card ${this.available ? "available" : "borrowed"}`;

    const statusText = this.available
      ? "Available"
      : `Borrowed by ${this.borrower}`;

    const actionBtn = this.available
      ? `<button class="btn btn-borrow">Borrow</button>`
      : `<button class="btn btn-return">Return</button>`;

    card.innerHTML = `
      <h3 class="book-title">${this.title}</h3>
      <div class="book-meta">Author: ${this.author}</div>
      <div class="book-meta">${statusText}</div>
      <div class="book-actions">
        ${actionBtn}
        <button class="btn btn-remove">Remove</button>
      </div>
    `;

    card.dataset.id = this.id;

    return card;
  }
}

// ----------------------
// EBOOK CLASS
// ----------------------
class Ebook extends Book {
  constructor(title, author, fileSize) {
    super(title, author);
    this.type = "ebook";
    this.fileSize = fileSize;
  }

  borrow(name) {
    this.borrower = name; // optional
  }

  markReturn() {
    this.borrower = null;
  }

  getHTML() {
    const card = document.createElement("div");
    card.className = "book-card ebook";

    const statusText = this.borrower
      ? `Downloaded by ${this.borrower}`
      : "Available";

    const actionBtn = this.borrower
      ? `<button class="btn btn-return">Return</button>`
      : `<button class="btn btn-borrow">Download</button>`;

    card.innerHTML = `
      <h3 class="book-title">${this.title}</h3>
      <div class="book-meta">Author: ${this.author}</div>
      <div class="book-meta">File Size: ${this.fileSize} MB</div>
      <div class="book-meta">${statusText}</div>
      <div class="book-actions">
        ${actionBtn}
        <button class="btn btn-remove">Remove</button>
      </div>
    `;

    card.dataset.id = this.id;

    return card;
  }
}

// ----------------------
// ADD BOOK
// ----------------------
bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const type = typeSelect.value;
  const fileSize = document.getElementById("file-size").value;

  let book;

  if (type === "ebook") {
    book = new Ebook(title, author, fileSize);
  } else {
    book = new Book(title, author);
  }

  books.push(book);

  saveBooks();
  displayBooks();

  bookForm.reset();
});

// ----------------------
// DISPLAY BOOKS
// ----------------------
function displayBooks() {
  bookList.innerHTML = "";

  if (books.length === 0) {
    bookList.innerHTML = "<p>No Books Found</p>";
    return;
  }

  books.forEach((book) => {
    const card = book.getHTML();

    const borrowBtn = card.querySelector(".btn-borrow");
    const returnBtn = card.querySelector(".btn-return");
    const removeBtn = card.querySelector(".btn-remove");

    // Borrow / Download
    if (borrowBtn) {
      borrowBtn.addEventListener("click", () => {
        const name = prompt("Enter your name:");
        if (!name) return;

        borrowBooks(book.id, name);
      });
    }

    // Return
    if (returnBtn) {
      returnBtn.addEventListener("click", () => {
        returnBooks(book.id);
      });
    }

    // Remove
    removeBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to remove this book?")) {
        removeBooks(book.id);
      }
    });

    bookList.appendChild(card);
  });
}

// ----------------------
// BORROW
// ----------------------
function borrowBooks(id, name) {
  const book = books.find((b) => b.id == id);
  if (book) {
    book.borrow(name);
  }

  saveBooks();
  displayBooks();
}

// ----------------------
// RETURN
// ----------------------
function returnBooks(id) {
  const book = books.find((b) => b.id == id);
  if (book) {
    book.markReturn();
  }

  saveBooks();
  displayBooks();
}

// ----------------------
// REMOVE
// ----------------------
function removeBooks(id) {
  books = books.filter((b) => b.id != id);

  saveBooks();
  displayBooks();
}

// ----------------------
// LOCAL STORAGE
// ----------------------
function saveBooks() {
  localStorage.setItem("booksArray", JSON.stringify(books));
}

function loadBooks() {
  const data = localStorage.getItem("booksArray");

  if (!data) {
    books = [];
    return;
  }

  const bookObjects = JSON.parse(data);

  books = bookObjects.map((obj) => {
    let book;

    if (obj.type === "ebook") {
      book = new Ebook(obj.title, obj.author, obj.fileSize);
    } else {
      book = new Book(obj.title, obj.author);
    }

    // restore properties
    book.id = obj.id;
    book.available = obj.available;
    book.borrower = obj.borrower;

    return book;
  });
}

// ----------------------
// INIT
// ----------------------
document.addEventListener("DOMContentLoaded", () => {
  loadBooks();
  displayBooks();
});