const express = require("express");
const { ObjectId } = require("mongodb");
const { connectToDatabase } = require("./db");

const router = express.Router();

// List all items
router.get("/", async (req, res) => {
    try {
        const db = await connectToDatabase();
        const items = await db.collection("items").find().toArray();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get item details
router.get("/:id", async (req, res) => {
    try {
        const db = await connectToDatabase();
        const item = await db.collection("items").findOne({
            _id: new ObjectId(req.params.id)
        });

        if (!item) return res.status(404).json({ message: "Item not found" });
        res.json(item);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Upload item
router.post("/", async (req, res) => {
    try {
        const db = await connectToDatabase();
        const result = await db.collection("items").insertOne(req.body);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete item
router.delete("/:id", async (req, res) => {
    try {
        const db = await connectToDatabase();
        const result = await db.collection("items").deleteOne({
            _id: new ObjectId(req.params.id)
        });

        res.json({ deletedCount: result.deletedCount });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;
