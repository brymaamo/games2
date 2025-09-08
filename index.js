const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database connection
const db = new sqlite3.Database("./mobile_games.db", (err) => {
  if (err) console.error(err.message);
  console.log("Connected to SQLite database.");
});

// Create table for mobile games
db.run(`CREATE TABLE IF NOT EXISTS mobile_games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    genre TEXT,
    developer TEXT,
    rating REAL,
    price REAL
)`);

// Routes
app.get("/", (req, res) => {
  res.send("Mobile Games Inventory App is running!");
});

// Add mobile game
app.post("/add", (req, res) => {
  const { title, genre, developer, rating, price } = req.body;
  db.run(
    `INSERT INTO mobile_games (title, genre, developer, rating, price) VALUES (?, ?, ?, ?, ?)`,
    [title, genre, developer, rating, price],
    function (err) {
      if (err) return res.status(500).send(err.message);
      res.send(`Mobile game added with ID: ${this.lastID}`);
    }
  );
});

// View all mobile games
app.get("/games", (req, res) => {
  db.all("SELECT * FROM mobile_games", [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
