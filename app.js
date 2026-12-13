
require("dotenv").config();

const express = require("express");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import route files
const secondChanceItemsRoutes = require("./secondChanceItemsRoutes");
const searchRoutes = require("./searchRoutes");
const authRoutes = require("./authRoutes");

// Register API routes
app.use(
    "/api/secondchance/items",
    secondChanceItemsRoutes
);

app.use(
    "/api/secondchance/search",
    searchRoutes
);

app.use(
    "/api/auth",
    authRoutes
);

// Health check
app.get("/", (req, res) => {
    res.send("SecondChance API is running!");
});

// Start server
const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
