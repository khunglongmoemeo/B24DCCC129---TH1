import React, { useEffect, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";


export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const Index: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load localStorage
  useEffect(() => {
    const data = localStorage.getItem("todos");
    if (data) {
      setTodos(JSON.parse(data));
    }
  }, []);

  // Save localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Thêm
  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  };

  // Xóa
  const deleteTodo = (id: number) => {
    if (confirm("Bạn có chắc muốn xóa?")) {
      setTodos(todos.filter((t) => t.id !== id));
    }
  };

  // Sửa
  const editTodo = (id: number, newText: string) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: newText } : t
      )
    );
  };

  // Hoàn thành
  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto" }}>
      <h1>Todo List</h1>

      <TodoInput addTodo={addTodo} />

      <TodoList
        todos={todos}
        onDelete={deleteTodo}
        onEdit={editTodo}
        onToggle={toggleTodo}
      />
    </div>
  );
};

export default Index;
