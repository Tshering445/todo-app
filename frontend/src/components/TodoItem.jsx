import axios from "axios";

export default function TodoItem({ task, fetchTasks }) {
    const toggleComplete = async () => {
        await axios.put(`http://localhost:5000/api/tasks/${task._id}`);
        fetchTasks();
    };

    const deleteTask = async () => {
        await axios.delete(`http://localhost:5000/api/tasks/${task._id}`);
        fetchTasks();
    };

    return (
        <div className={`task ${task.completed ? "completed" : ""}`}>
            <h3>{task.title}</h3>
            <div>
                <button onClick={toggleComplete}>
                    {task.completed ? "Undo" : "Done"}
                </button>
                <button onClick={deleteTask}>Delete</button>
            </div>
        </div>
    );
}
