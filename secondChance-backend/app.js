
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const itemRoutes = require("./routes/secondChanceItemsRoutes");
const searchRoutes = require("./routes/searchRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("uploads"));

app.use("/api/secondchance/items", itemRoutes);
app.use("/api/secondchance/search", searchRoutes);
app.use("/api/secondchance/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Second Chance Items API is running"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
