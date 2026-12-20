import { useState, useEffect } from "react";
import "./App.css";
function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  useEffect(() => {
    let data = localStorage.getItem("tasks");
    if (data !== null) {
      setTasks(JSON.parse(data));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    let count = tasks.filter((t) => t.completed === false).length;
    document.title = count + " Pending Tasks";
  }, [tasks]);
  function addTask() {
    if (task === "") {
      alert("Enter a task");
    } else {
      let newTask = {
        id: Date.now(),
        name: task,
        completed: false
      };
      setTasks([...tasks, newTask]);
      setTask("");
    }
  }
  function changeTask(id) {
    let updated = tasks.map((t) => {
      if (t.id === id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
    setTasks(updated);
  }
  function deleteTask(id) {
    let updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
  }
  function clearAll() {
    setTasks([]);
  }
  let completed = tasks.filter((t) => t.completed).length;
  let pending = tasks.length - completed;
  let showTasks = tasks.filter((t) => {
    if (filter === "Completed") {
      return t.completed;
    } else if (filter === "Pending") {
      return !t.completed;
    } else {
      return true;
    }
  });
  return (
    <div className="container">
      <h1>Daily Task Tracker</h1>
      <div className="input-box">
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>
      <div className="counts">
        <div>
          <h3>{tasks.length}</h3>
          <p>Total</p>
        </div>
        <div>
          <h3>{completed}</h3>
          <p>Completed</p>
        </div>
        <div>
          <h3>{pending}</h3>
          <p>Pending</p>
        </div>
      </div>
      <div className="filters">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Completed")}>Completed</button>
        <button onClick={() => setFilter("Pending")}>Pending</button>
      </div>
      <div className="task-list">
        {showTasks.map((t) => (
          <div className="task-item" key={t.id}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => changeTask(t.id)}
              />
              <span className={t.completed ? "done" : ""}>
                {t.name}
              </span>
            <button onClick={() => deleteTask(t.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
      <button className="clear-btn" onClick={clearAll}>
        Clear All
      </button>
    </div>
  );
}

export default App;