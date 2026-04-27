import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "https://task-manager-6q9p.onrender.com/tasks";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        const updated = data.map(t => ({
          ...t,
          completed: false
        }));
        setTasks(updated);
      });
  }, []);

  const handleAdd = async () => {
    if (!task.trim()) return;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: task })
    });

    const newTask = await res.json();
    setTasks([...tasks, { ...newTask, completed: false }]);
    setTask("");
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  return (
    <div className="wrapper">
      <div className="container">
        <h1>Task Manager App</h1>

        <div className="add-task">
          <input
            type="text"
            placeholder="Enter a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={handleAdd}>Add</button>
        </div>

        <ul>
          {tasks.map((t) => (
            <li key={t.id}>
              <span className={t.completed ? "completed" : ""}>
                {t.text}
              </span>

              <div className="btn-group">
                <button onClick={() => toggleComplete(t.id)}>
                  {t.completed ? "Undo" : "Complete"}
                </button>

                <button onClick={() => handleDelete(t.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;