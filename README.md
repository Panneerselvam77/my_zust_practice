# Learn Zustand with a Todo App

This app demonstrates the basic Zustand workflow: keep shared state and the
actions that update it in a store, then let React components subscribe to the
parts of that state they use.

## Run it

```sh
npm install
npm run dev
```

## How it works

### 1. Create a store

In `src/store/index.js`, `create` builds a hook called `useStore`. The store
contains:

- `todos`: the shared application state.
- `addTodo`, `toggleTodo`, and `deleteTodo`: actions that update that state.

Each action calls Zustand's `set` function. `set` accepts an updater that
receives the current state and returns the changed fields. Zustand merges those
fields into the store and notifies components subscribed to the changed data.
The todo array and todo objects are copied when changed instead of being
mutated.

### 2. Select state in a component

For example, `TodoList` reads the todos with:

```js
const todos = useStore((state) => state.todos);
```

That selector subscribes the component to `todos`; when the selected value
changes, React renders the updated list. `TodoForm` selects the `addTodo`
action, while `App` selects todos to show the summary.

### 3. Call actions to update it

Submitting the form calls `addTodo(title)`. Checking a task calls
`toggleTodo(id)`, and deleting it calls `deleteTodo(id)`. Those actions update
the store, so every component subscribed to the affected state sees the new
value without passing props through `App`.

The input's temporary text uses React `useState` instead: it is only needed by
the form. A useful rule of thumb is to keep state local until multiple parts of
the app need to share it.
