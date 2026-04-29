const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("jo jo jo");
});

app.post("/login", (req, res) => {
  const { name, password } = req.body;
  console.log(req.body);

  if (!name || !password) {
    res.status(404).json({ message: "name or password missing" });
  }

  if (name === "admin" && password == "admin123") {
    res.status(200).json({ message: "login successfully" });
  } else {
    res.status(401).json({ message: "invalid password or name" });
  }
});

module.exports = app;
