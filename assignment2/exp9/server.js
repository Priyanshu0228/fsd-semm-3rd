const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/Student");

const app = express();

app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// 1. POST - Create student
app.post("/students", async (req, res) => {
    const student = await Student.create(req.body);
    res.status(201).json(student);
});

// 2. GET - Read all students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// 3. PUT - Update student
app.put("/students/:id", async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(student);
});

// 4. DELETE - Delete student
app.delete("/students/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});