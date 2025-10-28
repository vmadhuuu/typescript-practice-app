import React, { useState } from "react";

type Props = {
  onAdd: (text: string) => void;
};

const ToDoInput: React.FC<Props> = ({ onAdd }) => {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    onAdd(v);
    setText("");
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn" type="submit">
        {" "}
        Add{" "}
      </button>
    </form>
  );
};

export default ToDoInput;
