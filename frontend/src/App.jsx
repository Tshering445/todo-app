import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoItem from "./components/TodoItem.jsx";
import Login from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";
import "./style.css";

export default function App() {
  const [userId, setUserId] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [showSignup, setShowSignup] = useState(false); // toggle

  const fetchTasks = async () => {
    if (!userId) return;
    const res = await fetch(`http://localhost:5000/api/tasks/${userId}`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, [userId]);

  if (!userId) {
    return showSignup ? (
      <>
        <Signup setUserId={setUserId} />
        <p style={{ textAlign: "center" }}>
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => setShowSignup(false)}
          >
            Login here
          </span>
        </p>
      </>
    ) : (
      <>
        <Login setUserId={setUserId} />
        <p style={{ textAlign: "center" }}>
          Don't have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => setShowSignup(true)}
          >
            Sign up here
          </span>
        </p>
      </>
    );
  }

  return (
    <div className="container">
      <h1>My To-Do List</h1>
      <TodoForm fetchTasks={fetchTasks} userId={userId} />
      {tasks.length === 0 && <p style={{ textAlign: "center" }}>No tasks yet.</p>}
      {tasks.map((task) => (
        <TodoItem key={task._id} task={task} fetchTasks={fetchTasks} />
      ))}
    </div>
  );
}
