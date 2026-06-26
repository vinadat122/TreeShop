const express = require("express");
const methodOverride = require("method-override");

const app = express();

require("./config/database");

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use(express.static("public"));

app.use("/uploads", express.static("uploads"));

app.use(methodOverride("_method"));

const treeRoutes = require("./routes/treeRoutes");

app.use("/", treeRoutes);

const PORT = 3000;

app.listen(PORT, () => {

    console.log("Server Running...");

});