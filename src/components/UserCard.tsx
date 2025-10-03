import React from 'react';
import type { UserWithTodos } from '../services/api';
import './UserCard.css';
import { useNavigate } from 'react-router';

export interface UserCardProps {
    user: UserWithTodos;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
    const completedTodos = user.todos.filter(todo => todo.completed).length;
    const totalTodos = user.todos.length;
    const percentage = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;
    const initials = user.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
    
    const navigate = useNavigate();

    return (
      <div className="user-card" role="article" aria-label={`Profil de ${user.name}`}> 
        <div className="user-avatar" aria-label={`Avatar de ${user.name}`}> 
          {initials}
        </div>
        <h3>{user.name}</h3>
        <p><span className="icon" role="img" aria-label="Email">📧</span><strong>Email: </strong> {user.email}</p>
        <p><span className="icon" role="img" aria-label="Téléphone">📞</span><strong>Téléphone: </strong> {user.phone}</p>
        <p><span className="icon" role="img" aria-label="Entreprise">🏢</span><strong>Entreprise: </strong> {user.company?.name || 'N/A'}</p>
        <div className="todos-progress" role="region" aria-label={`Progression des tâches de ${user.name}`}> 
          <p><span className="icon" role="img" aria-label="Todos">📊</span><strong>Todos complétées: </strong> {completedTodos}/{totalTodos}</p>
          <div className="progress-bar" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100} aria-label={`Progression: ${percentage}% de tâches complétées`}>
            <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
          </div>
          <span className="progress-percentage" aria-hidden="true">{percentage}%</span>
        </div>
        <button onClick={() => navigate(`/user/${user.id}`)} className="user-details-btn" aria-label={`Voir les détails de ${user.name}`}>Voir →</button>
      </div>    
    );
};

export default UserCard;