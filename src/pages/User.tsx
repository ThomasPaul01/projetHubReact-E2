import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useUsersWithTodos } from '../hooks/useData';
import Header from '../components/Header';
import UserProfileCard from '../components/UserProfileCard';
import UserTodos from '../components/UserTodos';
import TaskFormModal from '../components/TaskFormModal';
import { postUserTodo } from '../services/api';
import { useToast } from '../components/ToastProvider';
import './User.css';


const User: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { data: usersWithTodos, isLoading, isError } = useUsersWithTodos();
    const [showForm, setShowForm] = useState(false);

    const user = usersWithTodos?.find(u => u.id === Number(id));
    const [todos, setTodos] = useState(user ? user.todos : []);
    const { showToast } = useToast();

    useEffect(() => {
        if (user) setTodos(user.todos);
    }, [user]);

    if (isLoading) return <div className="container"><p>Chargement...</p></div>;
    if (isError || !usersWithTodos) return <div className="container"><p>Erreur lors du chargement des données.</p></div>;
    if (!user) return <div className="container"><p>Utilisateur non trouvé.</p></div>;

    // Gestion de la soumission du formulaire
    const handleTaskSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newTodo = {
            title: formData.get('title') as string,
            completed: formData.get('completed') === 'true',
            userId: user.id,
            id: Date.now(),
        };
        try {
            await postUserTodo(user.id, {
                title: newTodo.title,
                completed: newTodo.completed,
            });
            setTodos(prev => [newTodo, ...prev]);
            setShowForm(false);
            showToast('Tâche créée avec succès !', 'success');
        } catch (err) {
            showToast('Erreur lors de la création de la tâche.', 'error');
        }
    };

    return (
        <>
            <Header />
            <main>
                <section id="user-details" className="section">
                    <div className="container">
                        <a href="/" className="back-button" aria-label="Retourner à la liste des collaborateurs">← Retour aux collaborateurs</a>
                        <UserProfileCard user={{ ...user, todos }} />
                        <div className="user-todos" role="region" aria-label="Tâches du collaborateur">
                            <div className="todos-header">
                                <h2>Tâches et Projets</h2>
                                <button className="add-task-btn" aria-label="Ajouter une nouvelle tâche" onClick={() => setShowForm(true)}>+ Nouvelle tâche</button>
                            </div>
                            <UserTodos todos={todos} />
                        </div>
                        <TaskFormModal show={showForm} onClose={() => setShowForm(false)} onSubmit={handleTaskSubmit} />
                    </div>
                </section>
            </main>
        </>
    );
};

export default User;