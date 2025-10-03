import React, { useState, useMemo } from 'react';
import { useUsersWithTodos } from "../hooks/useData";
import Header from "../components/Header";
import SearchFilter from "../components/SearchFilter";
import CollaboratorsList from "../components/CollaboratorsList";
import type { UserWithTodos } from '../services/api';
import './Home.css';

const Home: React.FC = () => {
    const { data: usersWithTodos, isLoading, isError, error } = useUsersWithTodos();
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('');

    // Filtrage et tri des utilisateurs
    const filteredAndSortedUsers = useMemo(() => {
        if (!usersWithTodos) return [];

        let filtered = usersWithTodos.filter((user: UserWithTodos) => {
            const searchLower = searchTerm.toLowerCase();
            return (
                user.name.toLowerCase().includes(searchLower) ||
                user.email.toLowerCase().includes(searchLower) ||
                user.company.name.toLowerCase().includes(searchLower) ||
                user.username.toLowerCase().includes(searchLower)
            );
        });

        // Tri
        switch (sortOption) {
            case 'name-asc':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                filtered.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case 'todos-completed-asc':
                filtered.sort((a, b) => {
                    const aCompleted = a.todos.filter(todo => todo.completed).length;
                    const bCompleted = b.todos.filter(todo => todo.completed).length;
                    return aCompleted - bCompleted;
                });
                break;
            case 'todos-completed-desc':
                filtered.sort((a, b) => {
                    const aCompleted = a.todos.filter(todo => todo.completed).length;
                    const bCompleted = b.todos.filter(todo => todo.completed).length;
                    return bCompleted - aCompleted;
                });
                break;
            default:
                // Tri par défaut par nom
                filtered.sort((a, b) => a.name.localeCompare(b.name));
        }

        return filtered;
    }, [usersWithTodos, searchTerm, sortOption]);

    return (
        <div className="app">
            <Header />
            <main>
                <section id="home" className="section">
                    <div className="container">
                        <h2 aria-label="Gestion des Collaborateurs">
                            Gestion des Collaborateurs
                        </h2>
                        {isLoading && (
                          <div className="loader" style={{textAlign: 'center', margin: '2rem'}}>
                            Chargement des collaborateurs...
                          </div>
                        )}
                        {isError && (
                          <div className="error-message" style={{color: '#d32f2f', textAlign: 'center', margin: '2rem'}}>
                            Erreur lors du chargement des collaborateurs : {error?.message}
                          </div>
                        )}
                        <SearchFilter 
                            searchTerm={searchTerm}
                            onSearchChange={setSearchTerm}
                            sortOption={sortOption}
                            onSortChange={setSortOption}
                        />
                        <CollaboratorsList 
                            users={filteredAndSortedUsers}
                            isLoading={isLoading}
                            isError={isError}
                            error={error}
                        />
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Home;