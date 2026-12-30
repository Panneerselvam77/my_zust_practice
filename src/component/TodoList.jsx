import useStore from "../store";

export default function TodoList() {
  const todos = useStore((state) => state.todos);
  const toggleTodo = useStore((state) => state.toggleTodo);
  const deleteTodo = useStore((state) => state.deleteTodo);

  return (
    <section aria-labelledby="todo-heading">
      <div className="list-heading">
        <h2 id="todo-heading">Your tasks</h2>
        <span className="task-count">{todos.length}</span>
      </div>

      {todos.length === 0 ? (
        <p className="empty-state">No tasks yet. Add one above to get started.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li className="todo-item" key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span
                  className={
                    todo.completed ? "todo-title completed" : "todo-title"
                  }
                >
                  {todo.title}
                </span>
              </label>
              <button
                className="remove-button"
                type="button"
                onClick={() => deleteTodo(todo.id)}
                aria-label={`Remove ${todo.title}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
