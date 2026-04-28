const express = require("express");
const mysql = require("mysql2");

const app = express();

const db = mysql.createConnection({
  host: "db",
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE
});

db.connect(err => {
  if (err) {
    console.log("DB connection error:", err);
  } else {
    console.log("Connected to MySQL ✅");
  }
});

app.get("/", (req, res) => {
  res.send("Backend connected to DB 🚀 Live Update Working 🔥");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
