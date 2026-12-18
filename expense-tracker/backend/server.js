import express from 'express';
import cors from 'cors';
const PORT = 3000;

const app = express();

app.use(cors());
app.use(express.json());

let expenses = [{
    id: 1,
    title: "Lunch",
    amount: 45,
    category: "Food",
    date: "2026-12-17"
}]

app.get("/", (req, res) => {
    res.send("The get route is working now")
});

app.get("/api/expenses", (req, res) => {
    res.json(expenses);
});

app.post("/api/expenses", (req, res) => {
    const {title, amount, category, date} = req.body;
    const parsedAmount = Number(amount);

    if( typeof title !== "string" || !category || !date || !Number.isFinite(parsedAmount)){
        return res.status(400).json("Invalid input");
    }

    const newExpenses = {
        id: Date.now(),
        title: String(title).trim(),
        amount: parsedAmount,
        category,
        date: date

    }

    expenses = [newExpenses, ...expenses];

    res.status(201).json(newExpenses);
});

app.delete("/api/expenses/:id", (req, res) => {

    const id = Number(req.params.id);
    expenses = expenses.filter(expense => expense.id !== id);
    res.json({message: "Expense deleted"});
});


app.listen(PORT, () => {
    console.log(`app is running on http://localhost:${PORT}`)
})