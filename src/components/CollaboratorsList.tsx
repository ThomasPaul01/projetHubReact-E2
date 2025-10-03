import React from 'react';
import UserCard from './UserCard';
import type { UserWithTodos } from '../services/api';
import './CollaboratorsList.css';

export interface CollaboratorsListProps {
    users: UserWithTodos[];
    isLoading: boolean;
    isError: boolean;
    error?: Error | null;
}

const CollaboratorsList: React.FC<CollaboratorsListProps> = ({
    users,
    isLoading,
    isError,
    error
}) => {
    if (isLoading) {
        return (
            <div className="loading-container" role="region" aria-label="Chargement des collaborateurs">
                <div className="loading-spinner"></div>
                <p>Chargement des collaborateurs...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="error-container" role="alert">
                <div className="error-icon">⚠️</div>
                <h3>Erreur lors du chargement</h3>
                <p>{error?.message || 'Une erreur est survenue lors du chargement des collaborateurs.'}</p>
                <button className="retry-button" onClick={() => window.location.reload()}>
                    Réessayer
                </button>
            </div>
        );
    }

    if (!users || users.length === 0) {
        return (
            <div className="empty-container" role="region" aria-label="Aucun collaborateur trouvé">
                <div className="empty-icon">👥</div>
                <h3>Aucun collaborateur trouvé</h3>
                <p>Aucun collaborateur ne correspond à vos critères de recherche.</p>
            </div>
        );
    }

    return (
        <div 
            id="collaborators-list" 
            className="collaborators-list"
            role="region" 
            aria-label="Liste des collaborateurs" 
            aria-live="polite"
        >
            <div className="list-header">
                <h3>
                    {users.length} collaborateur{users.length > 1 ? 's' : ''} trouvé{users.length > 1 ? 's' : ''}
                </h3>
            </div>
            <div className="users-grid">
                {users.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
};

export default CollaboratorsList;