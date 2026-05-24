const express = require("express");
const router = express.Router();
const db = require("../db");


// Add transaction
router.post("/", (req, res) => {

    let { title, amount, type, date } = req.body;

    if (!date) {
        date = new Date().toISOString().split('T')[0];
    }

    const sql = "INSERT INTO transactions (title, amount, type, date) VALUES (?, ?, ?, ?)";

    db.query(sql, [title, amount, type, date], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Transaction added", id: result.insertId });
    });
});


// Get all transactions
router.get("/", (req, res) => {

    db.query("SELECT * FROM transactions ORDER BY date DESC, id DESC", (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});


// Get summary
router.get("/summary", (req, res) => {

    const sql = `
        SELECT 
        SUM(CASE WHEN type='income' THEN amount ELSE 0 END) AS income,
        SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) AS expense
        FROM transactions
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);

        const income = result[0].income || 0;
        const expense = result[0].expense || 0;
        
        res.json({
            income,
            expense,
            balance: income - expense
        });
    });
});

module.exports = router;
