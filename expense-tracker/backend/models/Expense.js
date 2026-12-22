import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
        title:{
            type: String,
            required: true,
            trim: true
        },
        amount:{
            type: Number,
            required: true,
            min: 0.01
        },
        category:{
            type: String,
            required: true,
            enum: ["FOOD", "TRANSPORT", "ENTERTAINMENT", "BILLS", "OTHERS"]
        },
        date:{
            type: String,
            required: true
        },
    },
    {timestamps: true}
);

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;
