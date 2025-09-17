// Imports for the Express and data-acces module
const express = require('express');
const dataAccess = require("./data_access");

// Get an application object
const app = express();

// Add the express.json() middleware to allow app to automatically convert incoming request bodies to JSON format
app.use(express.json());

// Add a route for GET requests that returns a specific record identified by its ISBN
app.get('/books/:isbn', (req, res) => {
    // Retrieve the isbn path parameter
    const isbn = req.params.isbn;
    // Use the dataAccess module to find the book object by its ISBN
    const book = dataAccess.findBook(isbn);
    // If book is not found, return a 404 status code
    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});

// // Add the route for the POST request that creates a new book record
app.post('/books', (req, res) => {
   const book = req.body;
   if(!book || !book.isbn) {
        return res.status(400).json({error: 'Book object with ISBN required'});
   }
   if(dataAccess.findBook(book.isbn)){
        return res.status(409).json({error: 'Book with this ISBN already exists'});
   }
   dataAccess.updateBook(book.isbn, book);
   res.status(201).json({message: 'Book created', book});
});

// Add the route for the PUT request that updates an existing book record
app.put('/books/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = req.body;
    if (typeof isbn === 'undefined' || typeof book === 'undefined') {
        return res.status(500).json({ error: 'ISBN or request body is undefined' });
    }
    if (!dataAccess.findBook(isbn)) {
        return res.status(404).json({ error: 'Book not found' });
    }
    dataAccess.updateBook(isbn, book);
    res.json({ message: 'Book updated', book });
});

// Add the route for GET requests to return all books
app.get('/books', (req, res) => {
    const books = dataAccess.getAllBooks();
    res.json(books);
});

// Add the route for DELETE requests to remove a book by ISBN
app.delete('/books/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    if (!dataAccess.findBook(isbn)) {
        return res.status(404).json({ error: 'Book not found' });
    }
    dataAccess.deleteBook(isbn);
    res.json({ message: 'Book deleted', isbn });
});

const port = 3000;
console.log("server starting on port: " + port);
app.listen(port);
