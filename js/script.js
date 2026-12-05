const books = [
    {
        title: "Atomic Habits",
        author: "James Clear",
        genre: "Non-Fiction",
        image: "covers/Atomic habits.jpg",
        description: "Small changes can lead to remarkable results. Discover how tiny habits can transform your everyday life and help you become a better version of yourself."
    },
    {
        title: "Influence: The Psychology of Persuasion",
        author: "Robert Cialdini",
        genre: "Non-Fiction",
        image: "covers/Persuasion psychology.jpg",
        description: "Why do people say yes? Explore the psychology behind persuasion and discover the hidden principles that influence our everyday decisions."
    },
    {
        title: "The Witcher Saga",
        author: "Andrzej Sapkowski",
        genre: "Fantasy",
        image: "covers/Witcher saga.JPG",
        description: "Enter a world of monsters, magic, and difficult choices. Follow Geralt of Rivia through a dangerous journey where the line between good and evil is never clear."
    },
    {
        title: "Twenty Thousand Leagues Under the Sea",
        author: "Jules Verne",
        genre: "Classics",
        image: "covers/Twenty Thousand Leagues Under the Sea.jpg",
        description: "Dive into the mysterious depths of the ocean aboard an extraordinary submarine. Discover unknown creatures, hidden wonders, and the secrets of Captain Nemo."
    },
    {
        title: "Moby-Dick",
        author: "Herman Melville",
        genre: "Classics",
        image: "covers/Moby-Dick.jpg",
        description: "Join a dangerous voyage across the ocean driven by one man's obsession with a legendary white whale. A powerful story about revenge, ambition, and the mysteries of nature."
    },
    
    {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    genre: "Non-Fiction",
    image: "covers/thinking-fast-and-slow.jpg",
    description: "Why do we sometimes make brilliant decisions and other times make terrible mistakes? Discover the two systems that shape the way we think."
},
{
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    genre: "Classics",
    image: "covers/little-prince.jpg",
    description: "A young prince travels between planets, meeting unusual characters and discovering meaningful lessons about friendship, love, and life."
},
{
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    image: "covers/lord-of-the-rings.jpg",
    description: "Join an unforgettable journey across Middle-earth, where friendship, courage, and hope face the greatest darkness."
},
{
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genre: "Non-Fiction",
    image: "covers/psychology-of-money.jpg",
    description: "Money is not just about numbers. Explore how emotions, habits, and personal experiences influence the way we save, spend, and invest."
},
{
    title: "1984",
    author: "George Orwell",
    genre: "Classics",
    image: "covers/1984.jpg",
    description: "In a world where everyone is watched and truth is controlled, one man's search for freedom becomes a dangerous act of rebellion."
},
{
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    genre: "Classics",
    image: "covers/crime-and-punishmen.jpg",
    description: "A young student commits a terrible crime and finds himself trapped in a psychological battle with guilt, fear, and his own conscience."
},
{
    title: "Dune",
    author: "Frank Herbert",
    genre: "Fantasy",
    image: "covers/dune.jpg",
    description: "On a mysterious desert planet, political power, ancient prophecies, and a valuable natural resource shape the destiny of an entire universe."
},
{
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    image: "covers/the-hobbit.jpg",
    description: "An ordinary hobbit is unexpectedly drawn into an extraordinary adventure filled with dragons, treasure, danger, and unexpected friendships."
},
{
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    image: "covers/the-alchemist.jpg",
    description: "A young shepherd sets out on a journey in search of hidden treasure and discovers that the greatest discoveries often happen along the way."
},
{
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Classics",
    image: "covers/great-gatsby.jpg",
    description: "Behind the glamorous parties of the wealthy lies a story of ambition, obsession, love, and the pursuit of an impossible dream."
},
{
    title: "Brave New World",
    author: "Aldous Huxley",
    genre: "Classics",
    image: "covers/brave-new-world.jpg",
    description: "Imagine a society where happiness is manufactured and individuality is discouraged. What happens when someone begins to question this perfect world?"
},
{
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    genre: "Non-Fiction",
    image: "covers/sapiens.jpg",
    description: "How did humans become the most influential species on Earth? Explore the major events and ideas that shaped our history."
},
{
    title: "The Picture of Dorian Gray",
    author: "Oscar Wilde",
    genre: "Classics",
    image: "covers/dorian-gray.jpg",
    description: "A young man wishes to remain forever beautiful while a mysterious portrait reflects the consequences of his choices."
},
{
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    genre: "Fantasy",
    image: "covers/name-of-the-wind.jpg",
    description: "A legendary musician, magician, and adventurer tells the story of his mysterious past in a world filled with ancient secrets and magic."
},
{
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    genre: "Fiction",
    image: "covers/catcher-in-the-rye.jpg",
    description: "Follow a teenager through a few unusual days in New York as he struggles to understand the world, growing up, and finding his place in it."
}
];

const catalog = document.getElementById("bookCatalog");

let currentPage = 1;
const booksPerPage = 9;

let filteredBooks = [...books];

function displayBooks() {
    catalog.innerHTML = "";

    const start = (currentPage - 1) * booksPerPage;
    const end = start + booksPerPage;

    const booksToShow = filteredBooks.slice(start, end);

    booksToShow.forEach(book => {
        const card = document.createElement("div");

        card.classList.add("book-card");

        card.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <span>${book.genre}</span>
            <p class="book-description">${book.description}</p>
        `;

        catalog.appendChild(card);
    });

    displayPagination();
}

function displayPagination() {
    const pagination = document.getElementById("pagination");

    pagination.innerHTML = "";

    const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement("button");

        button.textContent = i;
        button.classList.add("page-button");

        if (i === currentPage) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            currentPage = i;
            displayBooks();
        });

        pagination.appendChild(button);
    }
}

const genreButtons = document.querySelectorAll(".genre");

genreButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedGenre = button.dataset.genre;

        filteredBooks = selectedGenre === "All"
            ? [...books]
            : books.filter(book => book.genre === selectedGenre);

        currentPage = 1;

        displayBooks();

        genreButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
    });
});

displayBooks();