// Step 1: Select form
const form = document.getElementById("bookmarkForm");
const bookmarksList = document.getElementById("bookmarksList");

// Step 2: Data storage
let bookmarks = [];

// Step 4: Default settings
const DEFAULT_SETTINGS = Object.freeze({
  storageKey: "bookmarksData",
  categories: ["Work", "Study", "Entertainment"],
  defaultCategory: "Work"
});

// Step 2: Filter state
let currentFilter = "All";

// ----------------------
// ADD BOOKMARK
// ----------------------
function addBookMark(e) {
  e.preventDefault(); // stops page reload

  const websiteTitle = document.getElementById("websiteTitle").value;
  const websiteUrl = document.getElementById("websiteUrl").value;
  const category =
    document.getElementById("category").value ||
    DEFAULT_SETTINGS.defaultCategory;

  const newBookmark = {
    id: Date.now(),
    title: websiteTitle,
    url: websiteUrl,
    category: category
  };

  bookmarks.push(newBookmark);

  console.log("Bookmarks:", bookmarks);

  saveBookmarks();       // save to localStorage
  renderBookmarks();     // update UI

  form.reset();          // clear form
}

// ----------------------
// RENDER BOOKMARKS
// ----------------------
function renderBookmarks() {
  bookmarksList.innerHTML = ""; // clear UI

  const filteredBookmarks = filterBookmarks(currentFilter);

  // Empty state
  if (filteredBookmarks.length === 0) {
    bookmarksList.innerHTML = "<p>No bookmarks found.</p>";
    return;
  }

  filteredBookmarks.forEach((bookmark) => {
    const { id, title, url, category } = bookmark;

    const bookmarkElement = document.createElement("div");
    bookmarkElement.classList.add("bookmark-item");

    // Inner HTML structure
    bookmarkElement.innerHTML = `
      <div class="bookmark-info">
        <h3>${title}</h3>
        <a href="${url}" target="_blank" class="bookmark-link">${url}</a>
        <div class="bookmark-category">${category}</div>
      </div>
      <button class="delete-btn" data-id="${id}">Delete</button>
    `;

    // Delete button logic
    const deleteBtn = bookmarkElement.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", () => {
      deleteBookmark(id);
    });

    bookmarksList.appendChild(bookmarkElement);
  });
}

// ----------------------
// FILTER LOGIC
// ----------------------
function filterBookmarks(categoryFilter) {
  if (categoryFilter === "All") {
    return bookmarks;
  }

  const filtered = [];

  bookmarks.forEach((bookmark) => {
    if (bookmark.category === categoryFilter) {
      filtered.push(bookmark);
    }
  });

  return filtered;
}

// ----------------------
// DELETE BOOKMARK
// ----------------------
function deleteBookmark(id) {
  bookmarks = bookmarks.filter((bookmark) => bookmark.id !== id);

  console.log("After delete:", bookmarks);

  saveBookmarks();
  renderBookmarks();
}

// ----------------------
// LOCAL STORAGE
// ----------------------
function saveBookmarks() {
  localStorage.setItem(
    DEFAULT_SETTINGS.storageKey,
    JSON.stringify(bookmarks)
  );
}

function loadBookmarks() {
  const storedBookmarks = localStorage.getItem(
    DEFAULT_SETTINGS.storageKey
  );

  if (storedBookmarks) {
    bookmarks = JSON.parse(storedBookmarks);
  } else {
    bookmarks = [];
  }
}

// ----------------------
// INIT FUNCTION
// ----------------------
function init() {
  loadBookmarks(); // load saved data

  form.addEventListener("submit", addBookMark);

  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // remove active class
      filterButtons.forEach((b) => b.classList.remove("active"));

      // add active class to clicked
      btn.classList.add("active");

      // update filter
      currentFilter = btn.dataset.category;

      renderBookmarks();
    });
  });

  renderBookmarks(); // initial render
}

// ----------------------
// RUN APP
// ----------------------
document.addEventListener("DOMContentLoaded", init);