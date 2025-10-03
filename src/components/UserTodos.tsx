import './UserTodos.css';
import React from 'react';
import type { Todo } from '../services/api';

interface UserTodosProps {
  todos: Todo[];
}

const UserTodos: React.FC<UserTodosProps> = ({ todos }) => {
  if (!todos || todos.length === 0) {
    return <p className="no-todos">Aucune tâche pour cet utilisateur</p>;
  }
  return (
    <div className="todos-list" role="list" aria-label="Liste des tâches">
      {todos.map(todo => (
        <div key={todo.id} className={`todo-card ${todo.completed ? 'completed' : 'pending'}`} role="listitem" aria-label={`Tâche ${todo.completed ? 'terminée' : 'en cours'}: ${todo.title}`}> 
          <div className="todo-checkbox">
            <input type="checkbox" checked={todo.completed} readOnly aria-label={`Tâche ${todo.title} ${todo.completed ? 'terminée' : 'en cours'}`} />
          </div>
          <div className="todo-content">
            <span className="todo-title">{todo.title}</span>
            <div className="todo-meta">
              <span className={`todo-status-badge ${todo.completed ? 'completed' : 'pending'}`}>{todo.completed ? 'Terminé' : 'En cours'}</span>
              <span className="todo-id">ID: {todo.id}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserTodos;
