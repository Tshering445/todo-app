import { useState } from "react";
import axios from "axios";

export default function TodoForm({ fetchTasks, userId }) {
    const [title, setTitle] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        await axios.post("http://localhost:5000/api/tasks", { title, userId });
        setTitle("");
        fetchTasks();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <button>Add Task</button>
        </form>
    );
}
