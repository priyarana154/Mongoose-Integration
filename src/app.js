const express = require("express");
const app = express();
const postmodel = require("./db/model/post.model");

app.get("/", (req, res) => {
  res.send("Server Running");
});

app.use(express.json());

// CREATE
app.post("/add-book", async (req, res) => {
  const data = await postmodel.create(req.body);

  res.json({
    message: "book Added",
    data,
  });
});

// READ
app.get("/book", async (req, res) => {
  const data = await postmodel.find();

  res.json(data);
});


module.exports = app;
