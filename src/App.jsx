import "./App.css";
import TodoForm from "./component/TodoForm";
import TodoList from "./component/TodoList";
import useStore from "./store";

function App() {
  const todos = useStore((state) => state.todos);
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <main className="app">
      <header className="intro">
        <p className="eyebrow">A small React + Zustand example</p>
        <h1>Learn state by doing.</h1>
        <p className="intro-copy">
          Add a task, mark it done, or delete it. The todo list and summary read
          the same shared state from one store.
        </p>
      </header>

      <section className="todo-card" aria-label="Todo application">
        <div className="summary" aria-live="polite">
          <span>{todos.length} total</span>
          <span>{completedCount} completed</span>
        </div>
        <TodoForm />
        <TodoList />
      </section>

      <section className="learning-card" aria-labelledby="flow-heading">
        <h2 id="flow-heading">How the state flows</h2>
        <ol className="flow-list">
          <li>
            <strong>Store:</strong> <code>src/store/index.js</code> holds todos
            and the actions that change them.
          </li>
          <li>
            <strong>Select:</strong> components call{" "}
            <code>useStore((state) =&gt; state.todos)</code> to subscribe to
            just the data they need.
          </li>
          <li>
            <strong>Update:</strong> an action calls <code>set</code> with a new
            state. Zustand notifies subscribers, and React updates the UI.
          </li>
        </ol>
        <p className="local-state-note">
          The input text stays in <code>TodoForm</code> with React{" "}
          <code>useState</code> because only that form needs it. Shared todo
          data belongs in Zustand.
        </p>
      </section>
    </main>
  );
}

export default App;
