let books = {}

books[100] = {"isbn": "100", "title": "Jaws", "price": 14.95 }

function findBook(isbn) {
    return books[isbn];
}

function updateBook(isbn, book){
    books[isbn] = book;
}

function deleteBook(isbn) {
    if (books[isbn]) {
        delete books[isbn];
        return true;
    }
    return false;
}

function getAllBooks() {
    return Object.values(books);
}

module.exports = { findBook, updateBook, deleteBook, getAllBooks };