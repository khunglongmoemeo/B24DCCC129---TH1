import React, { useState } from "react";
import { List, Checkbox, Button, Input, Space } from "antd";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface Props {
  todos: Todo[];
  deleteTodo: (id: number) => void;
  editTodo: (id: number, text: string) => void;
  toggleTodo: (id: number) => void;
}

const TodoList: React.FC<Props> = ({
  todos,
  deleteTodo,
  editTodo,
  toggleTodo,
}) => {
  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [editText, setEditText] = useState("");

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id: number) => {
    if (editText.trim()) {
      editTodo(id, editText.trim());
      setEditingId(null);
    }
  };

  return (
    <List
      dataSource={todos}
      renderItem={(todo) => (
        <List.Item>
          <Space style={{ width: "100%" }}>
            <Checkbox
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />

            {editingId === todo.id ? (
              <Input
                value={editText}
                autoFocus
                onChange={(e) =>
                  setEditText(e.target.value)
                }
                onPressEnter={() =>
                  saveEdit(todo.id)
                }
              />
            ) : (
              <span
                style={{
                  flex: 1,
                  textDecoration: todo.completed
                    ? "line-through"
                    : "none",
                  color: todo.completed
                    ? "gray"
                    : "black",
                }}
              >
                {todo.text}
              </span>
            )}

            {editingId === todo.id ? (
              <Button
                type="primary"
                onClick={() =>
                  saveEdit(todo.id)
                }
              >
                Lưu
              </Button>
            ) : (
              <Button
                onClick={() =>
                  startEdit(todo)
                }
              >
                Sửa
              </Button>
            )}

            <Button
              danger
              onClick={() =>
                deleteTodo(todo.id)
              }
            >
              Xóa
            </Button>
          </Space>
        </List.Item>
      )}
    />
  );
};

export default TodoList;
