import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Todo, TodoStatus } from '../types/todo';

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [statusFilter, setStatusFilter] = useState<TodoStatus | ''>('');

  // Fetch Todos
  const fetchTodos = async (status?: string) => {
    const res = await api.get('/todos', { params: { status } });
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos(statusFilter || undefined);
  }, [statusFilter]);

  // Add Todo
  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/todos', { title, description });
    setTitle('');
    setDescription('');
    fetchTodos(statusFilter || undefined);
  };

  // Mark as Done
  const markDone = async (id: string) => {
    await api.put(`/todos/${id}`, { status: 'DONE' });
    fetchTodos(statusFilter || undefined);
  };

  // Delete Todo
  const deleteTodo = async (id: string) => {
    await api.delete(`/todos/${id}`);
    fetchTodos(statusFilter || undefined);
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h1> Todo List</h1>

      {/* Filter */}
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as TodoStatus | '')}
      >
        <option value="">All</option>
        <option value="PENDING">Pending</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="DONE">Done</option>
      </select>

      {/* Add Form */}
      <form onSubmit={addTodo} style={{ marginTop: 20 }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          required
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* Todo List */}
      <ul style={{ marginTop: 20 }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: 10 }}>
            <b>{todo.title}</b> – {todo.status}
            <div>
              {todo.status !== 'DONE' && (
                <button onClick={() => markDone(todo.id)}>✔ Done</button>
              )}
              <button onClick={() => deleteTodo(todo.id)}>🗑 Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
