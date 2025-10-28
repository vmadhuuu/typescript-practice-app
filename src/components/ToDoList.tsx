import React from "react";
import type { Task } from "../types";
import ToDoItem from "./ToDoItem";

type Props = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const ToDoList: React.FC<Props> = ({ tasks, onToggle, onDelete }) => {
  if (tasks.length === 0) {
    return <p className="ghost"> No tasks yet. Add something!</p>;
  }
  return (
    <ul className="list">
      {tasks.map((t) => (
        <ToDoItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
};

export default ToDoList;
