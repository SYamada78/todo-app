import { useState } from 'react';
import { useTodos } from './hooks/useTodos';
import { TodoForm } from './components/TodoForm';
import { TodoFilter } from './components/TodoFilter';
import { TodoList } from './components/TodoList';
import type { FilterType } from './types/todo';

function App() {
  const { todos, addTodo, updateTodo, deleteTodo, toggleTodo } = useTodos();
  const [filter, setFilter] = useState<FilterType>('all');

  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();
  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">TODO アプリ</h1>
          <p className="text-gray-600">
            {activeCount} 件の未完了タスク / {completedCount} 件の完了タスク
          </p>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <TodoForm onAdd={addTodo} />
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <TodoFilter currentFilter={filter} onFilterChange={setFilter} />
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
