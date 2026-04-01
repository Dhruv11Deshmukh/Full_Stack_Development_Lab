const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Temporary Database (Step 8)
let books = [];

// Home Route
app.get('/', (req, res) => {
    res.send('Book API is running...');
});


// ➕ CREATE: Add a new book
app.post('/books', (req, res) => {
    const { title, author, price } = req.body;

    if (!title || !author || !price) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author,
        price
    };

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });
});


// 📖 READ: Get all books
app.get('/books', (req, res) => {
    res.json(books);
});


// 🔍 READ: Get book by ID
app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
});


// ✏️ UPDATE: Update book by ID
app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    book.price = req.body.price || book.price;

    res.json({
        message: "Book updated successfully",
        book
    });
});


// ❌ DELETE: Delete book by ID
app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }

    books.splice(index, 1);

    res.json({ message: "Book deleted successfully" });
});


// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});