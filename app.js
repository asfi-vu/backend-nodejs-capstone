const express = require("express");
const app = express();

app.use(express.json());

const searchRoutes = require("./searchRoutes");

app.use("/api/secondchance/search", searchRoutes);

module.exports = app;
