
const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            enum: ["Work", "Study", "Health", "Personal"]
        },

        dueDate: {
            type: Date,
            required: true
        },

        priority: {
            type: String,
            required: true,
            enum: ["High", "Medium", "Low"]
        },

        status: {
            type: String,
            enum: ["Pending", "Completed"],
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Todo", todoSchema);
