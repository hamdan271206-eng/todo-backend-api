require("dotenv").config();
const express = require("express");

const connectDB = require("./dbs");

const app = express();



const authRoutes = require ("./routes/authRoutes");
const todoRoutes = require("./routes/todoRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

connectDB();

app.use(express.json());

app.use(authRoutes);
app.use(todoRoutes);






app.get("/", (req, res) => {
    res.send("API is working");
});


app.use(errorMiddleware)

app.listen(process.env.PORT, () => {
    console.log("server is running");
});