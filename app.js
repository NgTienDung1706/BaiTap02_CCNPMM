const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Kết nối MongoDB
mongoose.connect("mongodb+srv://nguyentiendung17062k4:AbT0YnM7gbN0uIdn@cluster0.9rklo.mongodb.net/BT02?retryWrites=true&w=majority&appName=Cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Middleware
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Routes
app.use("/", studentRoutes);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
