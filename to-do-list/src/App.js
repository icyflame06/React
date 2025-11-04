import React, { useState } from 'react';
import { Button } from "antd";
import {PlusOutlined, DeleteOutlined, BgColorsOutlined} from "@ant-design/icons"
let nextId = 0; // Simple counter for unique IDs

function App() {
  // State for the array of tasks (objects)
  const [todos, setTodos] = useState([]);
  // State for the current input value
  const [inputValue, setInputValue] = useState('');

  // 1. CREATE (Add a new task)
  const handleCreateTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: nextId++,
      text: inputValue.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  // 2. READ (Tasks are rendered/read from the 'todos' state below)
  
  // 3. UPDATE (Toggle task completion status)
  const handleUpdateTodo = (id) => {
    setTodos(
      todos.map((todo) => {
        // Find the task by ID and toggle its 'completed' status
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      })
    );
  };

  // 4. DELETE (Remove a task)
  const handleDeleteTodo = (id) => {
    // Filter out the task with the matching ID
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  return (
    <div className="todo-list-crud">
      <h2>CRUD To-Do List</h2>

      {/* CREATE - Input Form */}
      <form onSubmit={handleCreateTodo}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="New task"
        />
        <Button
         type="primary" 
         size='small'
         icon={<PlusOutlined />}
         >
          </Button>
      </form>

      <hr />

      {/* READ & UPDATE/DELETE - Task List */}
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            // Apply a style for completed tasks
            style={{ 
              textDecoration: todo.completed ? 'line-through' : 'none',
              marginBottom: '10px'
            }}
          >
            {/* UPDATE - Click to toggle completion */}
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleUpdateTodo(todo.id)}
            />
            
            <span style={{ margin: '0 10px' }}>{todo.text}</span>
            
            {/* DELETE - Button to remove task */}
            <Button 
            onClick={() => handleDeleteTodo(todo.id)}
             icon={<DeleteOutlined />}
             style={
              {background:'red'}
             }
             >
            </Button>
          </li>
        ))}
      </ul>
      
      {todos.length === 0 && <p>No Task</p>}
    </div>
  );
}


export default App;
