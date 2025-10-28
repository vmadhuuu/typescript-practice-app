import React from "react";
import type { Task } from "../types";

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const ToDoItem: React.FC<Props> = ({ task, onToggle, onDelete }) => {
  return (
    <li className={`item ${task.done ? "done" : ""}`}>
      <label className="label">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span>{task.text}</span>
      </label>
      <button
        className="delete"
        onClick={() => onDelete(task.id)}
        title="Delete"
      >
        X
      </button>
    </li>
  );
};

export default ToDoItem;
