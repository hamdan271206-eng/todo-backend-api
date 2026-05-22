const express = require("express");
const router = express.Router();

const auth = require("../middleware/authmiddleware");

const {
    createTodo,
    getTodos,
    deleteTodo,
    updateTodo
} = require("../controllers/todoController");



router.post("/todos", auth, createTodo);

router.get("/todos", auth, getTodos);

router.delete("/todos/:id", auth, deleteTodo);

router.put("/todos/:id", auth, updateTodo);



module.exports = router;