import express from 'express';
import { InMemoryBookRepository } from './repositories/InMemoryBookRepository';
import { BookService } from './services/BookService';
import { BookController } from './controllers/BookController';

const app = express();
app.use(express.json());

// Dependency Injection
const bookRepository = new InMemoryBookRepository();
const bookService = new BookService(bookRepository);
const bookController = new BookController(bookService);

// Routes
app.post('/books/:id/borrow', (req, res) =>
  bookController.borrowBook(req, res)
);

app.post('/books/:id/return', (req, res) =>
  bookController.returnBook(req, res)
);

app.listen(3000, () => {
  console.log('Maplewood Library system running on port 3000');
});
