import "dotenv/config";
import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const port = 3000;
const app = express(); 

const db = new pg.Client({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

db.connect();

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));



/** gives each new book its own id */
//let nextId = 0;

/** home page: show all books, sorted */
app.get("/", async (req, res) => {
  const sort = req.query.sort || "recent";
  try{
    const results = await db.query("select *from books")
    res.render("index.ejs", {books: results.rows, sort})
  } catch(err) {

  }

});

/** add book form (this must come BEFORE /books/:id) */
app.get("/books/new", (req, res) => {
    res.render("form.ejs");
});

/** handle add book form */
app.post("/books", (req, res) => {
    const { title, author, isbn, rating, date_read, summary, notes } = req.body;

    if (!title || !author) {
        return res.render("form.ejs", {
            book: req.body,
            errors: ["Title and author are required."],
        });
    }

    books.push({
        id: nextId++,
        title,
        author,
        isbn,
        rating: Number(rating),
        date_read,
        summary,
        notes,
    });

    res.redirect("/");
});

/** show one book with full notes */
app.get("/books/:id", (req, res) => {
    const book = books.find((b) => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).render("error.ejs", { status: 404, message: "We couldn't find that book." });
    }

    res.render("book.ejs", { book });
});

/** show edit form for one book */
app.get("/books/:id/edit", (req, res) => {
    const book = books.find((b) => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).render("error.ejs", { status: 404, message: "We couldn't find that book." });
    }

    res.render("form.ejs", { book });
});

/** handle edit form */
app.post("/books/:id/edit", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex((b) => b.id === id);

    if (index === -1) {
        return res.status(404).render("error.ejs", { status: 404, message: "We couldn't find that book." });
    }

    const { title, author, isbn, rating, date_read, summary, notes } = req.body;

    if (!title || !author) {
        return res.render("form.ejs", {
            book: { ...req.body, id: id },
            errors: ["Title and author are required."],
        });
    }

    books[index] = { id, title, author, isbn, rating: Number(rating), date_read, summary, notes };

    res.redirect("/books/" + id);
});

/** delete a book */
app.post("/books/:id/delete", (req, res) => {
    books = books.filter((b) => b.id !== Number(req.params.id));
    res.redirect("/");
});

/** starting server */
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});