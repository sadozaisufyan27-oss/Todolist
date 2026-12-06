
const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// GET: Get All Tasks
router.get("/", async (req, res) => {
    try {
        const tasks = await Todo.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tasks",
            error: error.message
        });
    }
});

// POST: Add New Task
router.post("/", async (req, res) => {
    try {
        const { title, category, dueDate, priority } = req.body;

        if (!title || !category || !dueDate || !priority) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const newTask = new Todo({
            title,
            category,
            dueDate,
            priority,
            status: "Pending"
        });

        await newTask.save();

        res.status(201).json({
            message: "Task added successfully",
            task: newTask
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add task",
            error: error.message
        });
    }
});

// PATCH: Update Task
router.patch("/:id", async (req, res) => {
    try {
        const updatedTask = await Todo.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update task",
            error: error.message
        });
    }
});

// PATCH: Complete Task
router.patch("/:id/complete", async (req, res) => {
    try {
        const task = await Todo.findByIdAndUpdate(
            req.params.id,
            { status: "Completed" },
            { new: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task completed successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to complete task",
            error: error.message
        });
    }
});

// DELETE: Delete Single Task
router.delete("/:id", async (req, res) => {
    try {
        const task = await Todo.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete task",
            error: error.message
        });
    }
});

// DELETE: Clear Completed Tasks
router.delete("/completed/clear", async (req, res) => {
    try {
        const result = await Todo.deleteMany({
            status: "Completed"
        });

        res.status(200).json({
            message: "Completed tasks cleared successfully",
            deletedCount: result.deletedCount
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to clear completed tasks",
            error: error.message
        });
    }
});

module.exports = router;
