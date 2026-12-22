import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Expense from "./models/Expense.js";

const PORT = process.env.PORT || 3000;

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("The get route is working now");
});

app.get("/api/expenses", async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ createdAt: -1 });
        res.json(expenses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch expenses" });
    }
});

app.post("/api/expenses", async (req, res) => {
    try {
        const { title, amount, category, date } = req.body;
        const parsedAmount = Number(amount);

        if (typeof title !== "string" || !category || !date || !Number.isFinite(parsedAmount)) {
            return res.status(400).json({ error: "Invalid input" });
        }

         const newExpense = await Expense.create({
            title: title.trim(),
            amount: parsedAmount,
            category,
            date,
        });

        res.status(201).json(newExpense);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to add expense" });
    }
});

app.delete("/api/expenses/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ error: "Invalid expense ID" });
        }

        const deleted = await Expense.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({ error: "Expense not found" });
        }

        res.json({ message: "Expense deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to delete expense" });
    }
});

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB");

        const count = await Expense.countDocuments();

        if (count === 0) {
            await Expense.create({
                title: "Launch",
                amount: 45,
                category: "FOOD",
                date: "2026-12-17",
            });
        }

        app.listen(PORT, () => {
            console.log(`app is running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("MongoDB connection error: ", err);
    }
}

startServer();