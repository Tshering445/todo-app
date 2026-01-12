const User = require("./models/User");
const bcrypt = require("bcrypt");


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
const mongoURI = "mongodb://127.0.0.1:27017/todoapp";
mongoose
    .connect(mongoURI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log(err));


// Signup
// Signup route
app.post("/api/signup", async (req, res) => {
    const { username, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    try {
        const user = new User({ username, password: hashed });
        await user.save();
        res.json({ message: "User created" });
    } catch (err) {
        res.status(400).json({ error: "Username already exists" });
    }
});


// Login
app.post("/api/login", async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ error: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: "Invalid password" });

    res.json({ message: "Login successful", userId: user._id });
});

// Task schema
const taskSchema = new mongoose.Schema({
    title: String,
    completed: { type: Boolean, default: false },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // associate task with user
});
const Task = mongoose.model("Task", taskSchema);

// Routes
app.get("/api/tasks/:userId", async (req, res) => {
    const tasks = await Task.find({ userId: req.params.userId });
    res.json(tasks);
});


app.post("/api/tasks", async (req, res) => {
    const { title, userId } = req.body; // pass userId from frontend
    const task = new Task({ title, userId });
    await task.save();
    res.json(task);
});

app.put("/api/tasks/:id", async (req, res) => {
    const task = await Task.findById(req.params.id);
    task.completed = !task.completed;
    await task.save();
    res.json(task);
});


app.delete("/api/tasks/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
