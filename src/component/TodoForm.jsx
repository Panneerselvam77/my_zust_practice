import { useState } from "react";
import useStore from "../store";

function TodoForm() {
  const [title, setTitle] = useState("");

  const addTodo = useStore((state) => state.addTodo);

  const handleSubmit = (event) => {
    event.preventDefault();

    const todoTitle = title.trim();
    if (!todoTitle) return;

    addTodo(todoTitle);
    setTitle("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Add a todo"
        aria-label="Todo title"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;
