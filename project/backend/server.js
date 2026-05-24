const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const transactionRoutes = require("./routes/transactions");

app.use("/api/transactions", transactionRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
