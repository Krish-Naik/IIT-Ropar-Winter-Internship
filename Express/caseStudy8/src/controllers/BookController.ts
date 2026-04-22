import { Request, Response } from 'express';
import { BookService } from '../services/BookService';

export class BookController {
  constructor(private bookService: BookService) {}

  async borrowBook(req: Request, res: Response): Promise<void> {
    const id = req.params.id;

    if (typeof id !== 'string') {
      res.status(400).json({ error: 'Invalid book id' });
      return;
    }

    try {
      const book = await this.bookService.borrowBook(id);
      res.json(book);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async returnBook(req: Request, res: Response): Promise<void> {
    const id = req.params.id;

    if (typeof id !== 'string') {
      res.status(400).json({ error: 'Invalid book id' });
      return;
    }

    try {
      const book = await this.bookService.returnBook(id);
      res.json(book);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
