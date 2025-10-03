import './UserProfileCard.css';

import React from 'react';
import type { UserWithTodos } from '../services/api';

interface UserProfileCardProps {
  user: UserWithTodos;
}

const icons = {
  email: <span style={{ color: '#6366f1', fontSize: '1.5rem' }}> <i className="fa-solid fa-envelope"></i> 📧</span>,
  phone: <span style={{ color: '#ec4899', fontSize: '1.5rem' }}> <i className="fa-solid fa-phone"></i> 📞</span>,
  company: <span style={{ color: '#60a5fa', fontSize: '1.5rem' }}> <i className="fa-solid fa-building"></i> 🏢</span>,
  website: <span style={{ color: '#38bdf8', fontSize: '1.5rem' }}> <i className="fa-solid fa-globe"></i> 🌐</span>,
  progress: <span style={{ color: '#a3e635', fontSize: '1.5rem' }}> <i className="fa-solid fa-chart-bar"></i> 📊</span>,
  location: <span style={{ color: '#f43f5e', fontSize: '1.5rem' }}> <i className="fa-solid fa-location-dot"></i> 📍</span>,
};

const UserProfileCard: React.FC<UserProfileCardProps> = ({ user }) => {
  const completedTodos = user.todos.filter(todo => todo.completed).length;
  const totalTodos = user.todos.length;
  const percentage = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;
  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="user-profile-card" role="main" aria-label={`Profil détaillé de ${user.name}`}>
      <div className="user-profile-header">
        <div className="user-avatar" aria-label={`Avatar de ${user.name}`}>{initials}</div>
        <div className="user-main-info">
          <h1 className="user-name">{user.name}</h1>
          <p className="user-username">@{user.username}</p>
        </div>
      </div>
      <div className="user-info-grid" role="region" aria-label="Informations de contact et détails" style={{ gridTemplateRows: 'repeat(2, 1fr)' }}>
        <div className="info-card" role="group" aria-label="Adresse email">
          <div className="info-icon" aria-hidden="true">{icons.email}</div>
          <div className="info-content">
            <span className="info-label">EMAIL</span>
            <span className="info-value" style={{ fontWeight: 'bold' }}>{user.email}</span>
          </div>
        </div>
        <div className="info-card" role="group" aria-label="Numéro de téléphone">
          <div className="info-icon" aria-hidden="true">{icons.phone}</div>
          <div className="info-content">
            <span className="info-label">TÉLÉPHONE</span>
            <span className="info-value" style={{ fontWeight: 'bold' }}>{user.phone}</span>
          </div>
        </div>
        <div className="info-card" role="group" aria-label="Entreprise">
          <div className="info-icon" aria-hidden="true">{icons.company}</div>
          <div className="info-content">
            <span className="info-label">ENTREPRISE</span>
            <span className="info-value" style={{ fontWeight: 'bold' }}>{user.company?.name || 'N/A'}</span>
          </div>
        </div>
        <div className="info-card" role="group" aria-label="Site web">
          <div className="info-icon" aria-hidden="true">{icons.website}</div>
          <div className="info-content">
            <span className="info-label">SITE WEB</span>
            <span className="info-value" style={{ fontWeight: 'bold' }}>{user.website}</span>
          </div>
        </div>
        <div className="info-card" role="group" aria-label="Progression des tâches">
          <div className="info-icon" aria-hidden="true">{icons.progress}</div>
          <div className="info-content">
            <span className="info-label">PROGRESSION</span>
            <span className="info-value" style={{ fontWeight: 'bold' }}>{completedTodos}/{totalTodos} tâches ({percentage}%)</span>
          </div>
        </div>
        <div className="info-card" role="group" aria-label="Localisation géographique">
          <div className="info-icon" aria-hidden="true">{icons.location}</div>
          <div className="info-content">
            <span className="info-label">LOCALISATION</span>
            <span className="info-value" style={{ fontWeight: 'bold' }}>{user.address?.city || 'N/A'}, {user.company?.name || ''}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;
