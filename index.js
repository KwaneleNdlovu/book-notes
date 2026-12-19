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

/** home page: show all books, sorted */
app.get("/", async (req, res) => {
  const sort = req.query.sort || "recent";
  let sql = "select * from books order by date_read DESC"

  try{

    if(sort === "ratings") sql = "select * from books order by rating DESC";
    if(sort === "title") sql = "select * from books order by title ASC";

    const results = await db.query(sql);
    res.render("index.ejs", {books: results.rows, sort})

  } catch(err) {
    console.log(err);
  }
});

/** add book form (this must come BEFORE /books/:id) */
app.get("/books/new", (req, res) => {
    res.render("form.ejs");
});

/** handle add book form */
app.post("/books", async (req, res) => {
    const { title, author, isbn, rating, date_read, summary, notes } = req.body; // destructuring

    if (!title || !author) {
        return res.render("form.ejs", {
            book: req.body,
            errors: ["Title and author are required."],
        });
    }

    try{
        await db.query("insert into books(title, author, isbn, rating, date_read, summary, notes) values($1,$2,$3,$4,$5,$6,$7)", [title, author, isbn, rating, date_read, summary, notes])
    } catch(err) {
        console.log(err)
    }

    res.redirect("/");
});

/** show one book with full notes */
app.get("/books/:id", async (req, res) => {

    try {

        const results = await db.query("select * from books");
        const books = results.rows;
        const book = books.find((b) => b.id === Number(req.params.id));

        if (!book) {
            return res.status(404).render("error.ejs", { status: 404, message: "We couldn't find that book." });
        }
    
        res.render("book.ejs", { book });

    } catch(err) {
        console.log(err);
    }
});

/** show edit form for one book */
app.get("/books/:id/edit", async (req, res) => {

    try {

        const results = await db.query("SELECT * FROM books WHERE id = $1",[req.params.id]);
        const book = results.rows[0];

        if (!book) {
            return res.status(404).render("error.ejs", { status: 404, message: "We couldn't find that book." });
        }

        res.render("form.ejs", { book });

    } catch(err) {
        console.log(err);  
    }
});

/** handle edit form */
app.post("/books/:id/edit", async (req, res) => {
    const id = req.params.id;

    try {

        const results = await db.query("SELECT * FROM books WHERE id = $1",[id]);
        const book = results.rows[0];

        if(book.length === 0) {
            return res.status(404).render("error.ejs", { status: 404, message: "We couldn't find that book." });
        }

        const { title, author, isbn, rating, date_read, summary, notes } = req.body;

        if (!title || !author) {
            return res.render("form.ejs", {
                book: { ...req.body, id: id },
                errors: ["Title and author are required."],
            });
        }

        await db.query("update books set title=$1, author=$2, isbn=$3, rating=$4, date_read=$5, summary=$6, notes=$7 where id=$8", [title, author, isbn, rating, date_read, summary, notes, id])

        res.redirect("/books/" + id);

    }catch(err) {
        console.log(err);
    }
});

/** delete a book */
app.post("/books/:id/delete", async (req, res) => {

    try {
        const id = req.params.id;
        await db.query("delete from books where id=$1", [id]);
        res.redirect("/");

    } catch(err) {
        console.log(err);
    }
});

/** starting server */
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});