import React, { useState, useEffect } from "react";
import "./App.css";
import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/TodoList";
import FilterBar from "./Components/FilterBar";

function App() {
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });

  const [filter, setFilter] = useState("all"); // all | pending | done

  // Guardar tareas en localStorage cuando cambian
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Agregar tarea
  const handleAdd = (text) => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  // Cambiar estado (completada / no)
  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Eliminar tarea
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Filtrar tareas
  const filteredTodos = todos.filter((todo) => {
    if (filter === "pending") return !todo.completed;
    if (filter === "done") return todo.completed;
    return true;
  });

  // Contadores
  const total = todos.length;
  const done = todos.filter((t) => t.completed).length;
  const pending = total - done;

  return (
    <div className="container">
      <h1>📝 Lista de Tareas</h1>

      <TodoForm onAdd={handleAdd} />
      <FilterBar filter={filter} onFilterChange={setFilter} />

      <div className="counter">
        Total: {total} | Pendientes: {pending} | Hechas: {done}
      </div>

      <TodoList
        todos={filteredTodos}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;

