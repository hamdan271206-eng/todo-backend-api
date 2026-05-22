const Todo = require("../models/Todo");



// CREATE TODO
exports.createTodo = async (req, resp) => {

    const newTodo = await Todo.create({
        ...req.body,
        user: req.user.id
    });

    resp.status(201).json({
        success: true,
        message: "todo created",
        todo: newTodo
    });

};



// GET TODOS
exports.getTodos = async (req, resp) => {

    const todo = await Todo.find({
        user: req.user.id
    });

    resp.json({
        success: true,
        count: todo.length,
        todos: todo
    });

};



// DELETE TODO
exports.deleteTodo = async (req, resp) => {

    const id = req.params.id;

    try {

        await Todo.findOneAndDelete({
            _id: id,
            user: req.user.id
        });

        resp.json({
            success: true,
            message: "todo deleted"
        });
    }

    catch (err) {

        resp.status(500).json({
            success: false,
            message: "invalid id"
        });

    }

};



// UPDATE TODO
exports.updateTodo = async (req, resp) => {

    const id = req.params.id;
    const data = req.body;

    try {

        const updatedtodo = await Todo.findOneAndUpdate(
            {
                _id: id,
                user: req.user.id
            },
            data,
            { new: true }
        );

        resp.json({
            success: true,
            message: "todo updated",
            todo: updatedtodo
        });

    }

    catch (err) {

        resp.status(500).json({
            success: false,
            message: "invalid id"
        });
    }

};