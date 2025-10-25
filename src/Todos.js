import React, { useEffect, useState } from "react";
import todoService from "./services/todoService";
import { useParams, Link, useNavigate } from "react-router-dom";
import authService from "./services/authService.ts";

const Todos = () => {
  const { username } = useParams();
  const navigate = useNavigate();

  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editedText, setEditedText] = useState("");

  // Load todos on mount
  useEffect(() => {
    setTodos(todoService.getAllTodos());
  }, []);

  // Add todo
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      todoService.addTodo(newTodo.trim());
      setTodos(todoService.getAllTodos());
      setNewTodo("");
    }
  };

  // Toggle completed
  const handleToggleComplete = (id) => {
    const todo = todos.find((t) => t.id === id);
    todoService.updateTodo(id, { completed: !todo.completed });
    setTodos(todoService.getAllTodos());
  };

  // Delete todo
  const handleDeleteTodo = (id) => {
    todoService.deleteTodo(id);
    setTodos(todoService.getAllTodos());
  };

  // Start editing
  const handleEditTodo = (id, currentText) => {
    setEditingId(id);
    setEditedText(currentText);
  };

  // Save edited todo
  const handleSaveTodo = (id) => {
    if (editedText.trim()) {
      todoService.updateTodo(id, { text: editedText.trim() });
      setTodos(todoService.getAllTodos());
      setEditingId(null);
      setEditedText("");
    }
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditedText("");
  };

  // Logout
  const handleLogout = () => {
    authService.logout();
    navigate("/");
  };

  // Filtered list
  const filteredTodos = todoService.getFilteredTodos(filter);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg p-4 rounded-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="text-primary">{username}'s Todos</h2>
              <div>
                <Link
                  to={`/welcome/${username}`}
                  className="btn btn-outline-secondary me-2"
                >
                  Back to Welcome
                </Link>
                <button
                  className="btn btn-outline-danger"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Add Todo Form */}
            <form className="d-flex mb-3" onSubmit={handleAddTodo}>
              <input
                type="text"
                className="form-control me-2"
                placeholder="Add new todo"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-success">
                Add
              </button>
            </form>

            {/* Filter Buttons */}
            <div className="mb-3 text-center">
              <button
                className={`btn me-2 ${
                  filter === "all" ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={`btn me-2 ${
                  filter === "active" ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setFilter("active")}
              >
                Active
              </button>
              <button
                className={`btn ${
                  filter === "completed" ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setFilter("completed")}
              >
                Completed
              </button>
            </div>

            {/* Todo List */}
            <ul className="list-group">
              {filteredTodos.map((todo) => (
                <li
                  key={todo.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div className="d-flex align-items-center flex-grow-1">
                    <input
                      type="checkbox"
                      className="form-check-input me-2"
                      checked={todo.completed}
                      onChange={() => handleToggleComplete(todo.id)}
                    />
                    {editingId === todo.id ? (
                      <input
                        type="text"
                        className="form-control me-2"
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                        autoFocus
                      />
                    ) : (
                      <span
                        style={{
                          textDecoration: todo.completed
                            ? "line-through"
                            : "none",
                        }}
                        className="text-break"
                      >
                        {todo.text}
                      </span>
                    )}
                  </div>

                  <div>
                    {editingId === todo.id ? (
                      <>
                        <button
                          className="btn btn-sm btn-success me-2"
                          onClick={() => handleSaveTodo(todo.id)}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={handleCancelEdit}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => handleEditTodo(todo.id, todo.text)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteTodo(todo.id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Todos;
