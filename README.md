# Book Notes

A website where I keep the books I have read, my notes, my ratings and the date I read them.

This is a **capstone project** from The Complete Web Development Bootcamp. The idea comes from Derek Sivers' book notes page (https://sive.rs/book).

## Dummy data

Some of the data in this project is **dummy data for now**. The sample books (like "Atomic Habits" and "Deep Work") are only examples to show how the pages look. The ratings, notes and dates on them are not real reviews. Some ISBNs may also be wrong, so a cover may not show.

I plan to replace the dummy data with my own books once the database is connected.

## What it does

- Shows a list of books with cover, author, rating and date read
- Sorts books by recent, rating or title
- Filters books by title or author
- Shows one book with my full notes
- Adds, edits and deletes books
- Gets book covers from the Open Library Covers API

## Built with

- Node.js and Express
- EJS (templates)
- HTML, CSS and JavaScript
- PostgreSQL with the `pg` package (data is stored in memory until the database is connected)
- Open Library Covers API

## How to run it

1. Download the project:
   ```
   git clone https://github.com/YOUR-USERNAME/book-notes.git
   cd book-notes
   ```
2. Install the packages:
   ```
   npm i
   ```
3. Make a file named `.env`. Copy the settings from `.env.example` and fill in your own values:
   ```
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=booknotes
   DB_PASSWORD=your_password
   DB_PORT=5432
   ```
4. Start the server:
   ```
   nodemon index.js
   ```
   If you do not have nodemon, use `node index.js`.
5. Open http://localhost:3000 in your browser.

## Database table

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
