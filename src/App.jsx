import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const data = JSON.stringify(todos);
    localStorage.setItem('todos', data);
  }, [todos]);

  const addTodo = (text) => setTodos([...todos, { id: Date.now(), text, completed: false }]);
  const toggleTodo = (id) => setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));
  const clearCompleted = () => setTodos(todos.filter(t => !t.completed));
  const editTodo = (id, text) => setTodos(todos.map(t => t.id === id ? { ...t, text } : t));

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });
  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div>
      <TodoForm onAdd={addTodo} />
      <TodoFilters filter={filter} onFilterChange={setFilter} />
      <p>Осталось задач: {activeCount}</p>
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
      <button onClick={clearCompleted} disabled={!todos.some(t => t.completed)}>
        Очистить выполненные
      </button>

    </div>
  );
}

export default App;
