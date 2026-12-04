const books = [
    {
        title: "Atomic Habits",
        author: "James Clear",
        genre: "Non-Fiction",
        image: "covers/Atomic habits.jpg"
    },
    {
        title: "Influence: The Psychology of Persuasion",
        author: "Robert Cialdini",
        genre: "Non-Fiction",
        image: "covers/Persuasion psychology.jpg"
    },
    {
        title: "The Witcher Saga",
        author: "Andrzej Sapkowski",
        genre: "Fantasy",
        image: "covers/Witcher saga.jpg"
    },
    {
        title: "Twenty Thousand Leagues Under the Sea",
        author: "Jules Verne",
        genre: "Classics",
        image: "covers/Twenty Thousand Leagues Under the Sea.jpg"
    },
    {
        title: "Moby-Dick",
        author: "Herman Melville",
        genre: "Classics",
        image: "covers/Moby-Dick.jpg"
    }
];

const catalog = document.getElementById("bookCatalog");

function displayBooks(bookList) {
    catalog.innerHTML = "";

    bookList.forEach(book => {
        const card = document.createElement("div");

        card.classList.add("book-card");

        card.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <span>${book.genre}</span>
        `;

        catalog.appendChild(card);
    });
}

const genreButtons = document.querySelectorAll(".genre");

genreButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedGenre = button.dataset.genre;

        const filteredBooks = selectedGenre === "All"
            ? books
            : books.filter(book => book.genre === selectedGenre);

        displayBooks(filteredBooks);

        genreButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
    });
});

displayBooks(books);