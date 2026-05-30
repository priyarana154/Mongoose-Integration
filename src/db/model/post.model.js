const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2,
  },
  author: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  pages: {
    type: Number,
    required: true,
    min: 1,
  },
  genre: {
    type: String,
    required: true,
  },
});

const Bookmodel = mongoose.model("post", bookSchema);
module.exports = Bookmodel;
