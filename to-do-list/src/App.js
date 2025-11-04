import React, { useState } from 'react';
import { Card, List, Input, Button, Checkbox, Space, message, Row, Col } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

// Simple counter for unique IDs
let nextId = 0;

// Type definition for a Task object
// We don't need actual TypeScript, but it helps visualize the data structure
// { id: number, text: string, completed: boolean }

function AntdTodoApp() {
  // State for the list of tasks
  const [todos, setTodos] = useState([]);
  // State for the current input value
  const [inputValue, setInputValue] = useState('');

  // CREATE: Adds a new task
  const handleAddTask = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue === '') {
      message.warning('Task description cannot be empty!');
      return;
    }

    const newTodo = {
      id: nextId++,
      text: trimmedValue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
    message.success(`Task "${trimmedValue}" added!`);
  };

  // UPDATE: Toggles the completed status of a task
  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      })
    );
  };

  // DELETE: Removes a task from the list
  const handleDeleteTask = (id, text) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
    message.info(`Task "${text}" deleted.`);
  };

  // Helper for 'Enter' key press on the input
  const handlePressEnter = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  // READ: Render the list using Ant Design's List component
  const renderItem = (todo) => (
    <List.Item
      actions={[
        // Delete Button
        <Button 
          type="primary" 
          danger 
          icon={<DeleteOutlined />} 
          size="small"
          onClick={() => handleDeleteTask(todo.id, todo.text)}
        >
          Delete
        </Button>,
      ]}
      style={{
        padding: '12px 0',
        borderBottom: '1px solid #f0f0f0',
        // Text style for completed tasks
        textDecoration: todo.completed ? 'line-through' : 'none',
        color: todo.completed ? '#999' : 'inherit',
      }}
    >
      <Space>
        {/* Checkbox for Update (Toggle Complete) */}
        <Checkbox 
          checked={todo.completed} 
          onChange={() => handleToggleComplete(todo.id)} 
        />
        {todo.text}
      </Space>
    </List.Item>
  );

  return (
    <Row justify="center" style={{ padding: '40px' }}>
      <Col xs={24} sm={20} md={12} lg={8}>
        <Card 
          title="" 
          bordered={false}
          headStyle={{ textAlign: 'center' }}
        >
          {/* CREATE: Input and Button */}
          <Space.Compact style={{ width: '100%', marginBottom: 20 }}>
            <Input
              placeholder="Add task"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onPressEnter={handlePressEnter}
              size="large"
            />
            <Button 
              type="primary" 
              onClick={handleAddTask} 
              icon={<PlusOutlined />}
              size="large"
            >
              Add
            </Button>
          </Space.Compact>

          {/* READ: List component */}
          <List
            header={<div>**Total Tasks: {todos.length}**</div>}
            bordered
            dataSource={todos}
            renderItem={renderItem}
          />
        </Card>
      </Col>
    </Row>
  );
}

export default AntdTodoApp;