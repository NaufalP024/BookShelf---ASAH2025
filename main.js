let books = [];

// localStorage
const STORAGE_KEY = "BOOK_APPS";

function isStorageExist() {
  if (typeof Storage === undefined) {
    alert("Browser kamu tidak mendukung local storage");
    return false;
  }
  return true;
}

function saveData() {
  if (isStorageExist()) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }
}

function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    books = JSON.parse(data);
  }
}

function renderBooks(filteredBooks = books) {
  const incompleteList = document.getElementById("incompleteBookList");
  const completeList = document.getElementById("completeBookList");

  incompleteList.innerHTML = "";
  completeList.innerHTML = "";

  filteredBooks.forEach((book) => {
    const bookItem = createBookElement(book);
    if (book.isComplete) {
      completeList.appendChild(bookItem);
    } else {
      incompleteList.appendChild(bookItem);
    }
  });
}

// render hasil pencarian
function renderSearchResult(filteredBooks) {
  const resultContainer = document.getElementById("searchResultList");
  resultContainer.innerHTML = "";

  if (filteredBooks.length === 0) {
    resultContainer.innerHTML = "<p>Tidak ada buku yang cocok</p>";
    return;
  }

  filteredBooks.forEach((book) => {
    const bookItem = createBookElement(book);
    resultContainer.appendChild(bookItem);
  });
}

// buat elemen buku
function createBookElement(book) {
  const bookItem = document.createElement("div");
  bookItem.setAttribute("data-testid", "bookItem");
  bookItem.setAttribute("data-bookid", book.id);
  bookItem.innerHTML = `
    <h3 data-testid="bookItemTitle">${book.title}</h3>
    <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
    <p data-testid="bookItemYear">Tahun: ${book.year}</p>
    <div>
      <button data-testid="bookItemIsCompleteButton">
        ${book.isComplete ? "Belum selesai" : "Selesai dibaca"}
      </button>
      <button data-testid="bookItemDeleteButton">Hapus</button>
      <button data-testid="bookItemEditButton">Edit</button>
    </div>
  `;

  const toggleBtn = bookItem.querySelector("[data-testid='bookItemIsCompleteButton']");
  const deleteBtn = bookItem.querySelector("[data-testid='bookItemDeleteButton']");
  const editBtn = bookItem.querySelector("[data-testid='bookItemEditButton']");

  toggleBtn.addEventListener("click", () => toggleBook(book.id));
  deleteBtn.addEventListener("click", () => deleteBook(book.id));
  editBtn.addEventListener("click", () => openEditModal(book));

  return bookItem;
}

// tambah buku
document.getElementById("bookForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("bookFormTitle").value;
  const author = document.getElementById("bookFormAuthor").value;
  const year = Number(document.getElementById("bookFormYear").value);
  const isComplete = document.getElementById("bookFormIsComplete").checked;

  const newBook = {
    id: +new Date(),
    title,
    author,
    year,
    isComplete,
  };

  books.push(newBook);
  saveData();
  renderBooks();

  e.target.reset();
});

// toggle
function toggleBook(bookId) {
  const book = books.find((b) => b.id === bookId);
  if (book) {
    book.isComplete = !book.isComplete;
    saveData();
    renderBooks();
  }
}

// hapus
function deleteBook(bookId) {
  books = books.filter((b) => b.id !== bookId);
  saveData();
  renderBooks();
}

// edit
const editModal = document.getElementById("editModal");
const closeModal = document.querySelector(".close");

function openEditModal(book) {
  document.getElementById("editBookId").value = book.id;
  document.getElementById("editBookTitle").value = book.title;
  document.getElementById("editBookAuthor").value = book.author;
  document.getElementById("editBookYear").value = book.year;
  document.getElementById("editBookIsComplete").checked = book.isComplete;

  editModal.style.display = "flex";
}

closeModal.onclick = () => (editModal.style.display = "none");
window.onclick = (e) => {
  if (e.target === editModal) editModal.style.display = "none";
};

document.getElementById("editBookForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const bookId = Number(document.getElementById("editBookId").value);
  const book = books.find((b) => b.id === bookId);

  if (book) {
    book.title = document.getElementById("editBookTitle").value;
    book.author = document.getElementById("editBookAuthor").value;
    book.year = Number(document.getElementById("editBookYear").value);
    book.isComplete = document.getElementById("editBookIsComplete").checked;

    saveData();
    renderBooks();
  }

  editModal.style.display = "none";
});

// cari buku
document.getElementById("searchBook").addEventListener("submit", function (e) {
  e.preventDefault();

  const keyword = document.getElementById("searchBookTitle").value.toLowerCase().trim();

  if (keyword === "") {
    renderBooks();
    document.getElementById("searchResult").style.display = "none";
    return;
  }

  const filtered = books.filter((b) =>
    b.title.toLowerCase().includes(keyword)
  );

  renderSearchResult(filtered);
  document.getElementById("searchResult").style.display = "block";
});

window.addEventListener("load", () => {
  loadData();
  renderBooks();
  document.getElementById("searchResult").style.display = "none"; 
});
