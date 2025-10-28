import { useState } from "react";
import "./App.css";
import type { Task } from "./types";
import ToDoInput from "./components/ToDoInput";
import ToDoList from "./components/ToDoList";

function App() {
  type Filter = "all" | "active" | "done";

  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  const visibleTasks = tasks.filter((t) =>
    filter === "all" ? true : filter === "active" ? !t.done : t.done
  );

  const remaining = tasks.filter((t) => !t.done).length;

  const addTask = (text: string) => {
    const newTask: Task = { id: crypto.randomUUID(), text, done: false };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="app">
      <h1 className="title">To-Do Application</h1>
      <div className="glass-bar">
        <p className="subtitle">
          Total: {tasks.length} | Active: {remaining} | Done:{" "}
          {tasks.length - remaining}
        </p>
      </div>

      <ToDoInput onAdd={addTask} />

      <div className="filters">
        {(["all", "active", "done"] as Filter[]).map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "is-active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ToDoList
        tasks={visibleTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
}

export default App;
