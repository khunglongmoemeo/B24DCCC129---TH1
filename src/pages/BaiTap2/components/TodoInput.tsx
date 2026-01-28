import React, { useState } from "react";

interface Props {
  addTodo: (text: string) => void;
}

const TodoInput: React.FC<Props> = ({ addTodo }) => {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (value.trim()) {
      addTodo(value.trim());
      setValue("");
    }
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        value={value}
        placeholder="Nhập công việc..."
        aria-label="Nhập công việc"
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleAdd();
          }
        }}
      />

      <button onClick={handleAdd}>Thêm</button>
    </div>
  );
};

export default TodoInput;
