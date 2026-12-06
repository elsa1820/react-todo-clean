
import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  // Add a new task
  const addTodo = (task) => {
    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTodos((previousTodos) => [
      ...previousTodos,
      newTodo
    ]);
  };

  // Complete or uncomplete a task
  const toggleTodo = (id) => {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Delete a task
  const deleteTodo = (id) => {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  };

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <div className="app">
      <div className="todo-container">

        <h1>My To-Do List</h1>

        <p className="subtitle">
          Organize your daily tasks easily
        </p>

        <TodoForm addTodo={addTodo} />

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-message">
              No tasks yet. Add your first task!
            </p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
              />
            ))
          )}
        </div>

        <div className="task-summary">
          <p>Total Tasks: {todos.length}</p>
          <p>Completed: {completedCount}</p>
          <p>Pending: {todos.length - completedCount}</p>
        </div>

      </div>
    </div>
  );
}

export default App;