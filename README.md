# Book Notes

A website where I keep the books I have read, my notes, my ratings and the date I read them.

This is a **capstone project** from The Complete Web Development Bootcamp. The idea comes from Derek Sivers' book notes page (https://sive.rs/book).

## CRUD app

This is a **CRUD** app. CRUD means the four basic things you can do with data:

| Letter | Action | In this project |
|---|---|---|
| **C**reate | Add new data | Add a new book |
| **R**ead | Show data | See the list of books and one book with its notes |
| **U**pdate | Change data | Edit a book, its rating or its notes |
| **D**elete | Remove data | Delete a book |

## Dummy data

Some of the data in this project is **dummy data for now**. The sample books (like "Atomic Habits" and "Deep Work") are only examples to show how the pages look. The ratings, notes and dates on them are not real reviews. Some ISBNs may also be wrong, so a cover may not show.

The books are kept in memory for now, so they reset each time the server restarts. I plan to replace the dummy data with my own books once the database is connected.

## What it does

- Shows a list of books with cover, author, rating and date read
- Sorts books by date read, rating or title
- Filters books by title or author
- Shows one book with my full notes
- Adds, edits and deletes books
- Gets book covers from the Open Library Covers API

## Built with

- Node.js and Express
- EJS (templates)
- HTML, CSS and JavaScript
- PostgreSQL with the `pg` package (not connected yet)
- Open Library Covers API

## How to run it

1. Download the project:
   ```
   git clone https://github.com/KwaneleNdlovu/book-notes.git
   cd book-notes
   ```
2. Install the packages:
   ```
   npm i
   ```
3. Start the server:
   ```
   nodemon index.js
   ```
   If you do not have nodemon, use `node index.js`.
4. Open http://localhost:3000 in your browser.

### When the database is connected

Make a file named `.env`. Copy the settings from `.env.example` and fill in your own values:
```
DB_USER=postgres
DB_HOST=localhost
DB_NAME=booknotes
DB_PASSWORD=your_password
DB_PORT=5432
```

Then create this table in PostgreSQL:
```sql
CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    isbn TEXT,
    rating INTEGER CHECK (rating BETWEEN 1 AND 10),
    date_read DATE,
    summary TEXT,
    notes TEXT
);
```

## Routes

| Method | Route | What it does | CRUD |
|---|---|---|---|
| GET | `/` | Shows all books (`?sort=recent`, `rating` or `title`) | Read |
| GET | `/books/new` | Shows the add book form | |
| POST | `/books` | Saves a new book | Create |
| GET | `/books/:id` | Shows one book with its notes | Read |
| GET | `/books/:id/edit` | Shows the edit form | |
| POST | `/books/:id/edit` | Saves the changes | Update |
| POST | `/books/:id/delete` | Deletes the book | Delete |

## Project folders

```
├── views/      the pages (EJS files)
├── public/     CSS and browser JavaScript
├── index.js    the server
└── .env        my private settings (not on GitHub)
```

## Credits

- Book covers: [Open Library](https://openlibrary.org/dev/docs/api/covers)
- Course: The Complete Web Development Bootcamp by Dr. Angela Yu