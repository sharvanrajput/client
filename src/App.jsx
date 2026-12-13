
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const fetchTodos = async () => {
    try {
      const { data } = await api.get("/todos");
      setTodos(data);
      setError("");
    } catch (error) {
      setError("Unable to load todos");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      await api.post("/todos", { title });
      setTitle("");
      fetchTodos();
    } catch (error) {
      setError("Unable to add todo");
    }
  };

  const toggleTodo = async (todo) => {
    try {
      await api.patch(`/todos/${todo._id}`, {
        completed: !todo.completed
      });

      fetchTodos();
    } catch (error) {
      setError("Unable to update todo");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      fetchTodos();
    } catch (error) {
      setError("Unable to delete todo");
    }
  };

  const completed = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <main className="container">
      <h1>My Tasks</h1>
      <p>Organize your day, one task at a time.</p>

      <div className="stats">
        <div>Total: {todos.length}</div>
        <div>Completed: {completed}</div>
        <div>Pending: {todos.length - completed}</div>
      </div>

      <form onSubmit={addTodo}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a new task"
          required
        />
        <button type="submit">Add Task</button>
      </form>

      {error && <p className="error">{error}</p>}

      <div className="todo-list">
        {todos.map((todo) => (
          <div className="todo" key={todo._id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo)}
            />

            <span className={todo.completed ? "done" : ""}>
              {todo.title}
            </span>

            <button
              className="delete"
              onClick={() => deleteTodo(todo._id)}
            >
              Delete
            </button>
          </div>
        ))}

        {todos.length === 0 && <p>No tasks yet.</p>}
      </div>
    </main>
  );
}