import './TaskFormModal.css';
import React, { useState } from 'react';

interface TaskFormModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
}


const TaskFormModal: React.FC<TaskFormModalProps> = ({ show, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');

  if (!show) return null;

  const validateTitle = (value: string) => {
    if (!value) return 'Le titre est obligatoire.';
    if (value.length < 5) return 'Le titre doit contenir au moins 5 caractères.';
    return '';
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (touched) setError(validateTitle(e.target.value));
  };

  const handleBlur = () => {
    setTouched(true);
    setError(validateTitle(title));
  };

  const isValid = !validateTitle(title);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    setTouched(true);
    setError(validateTitle(title));
    if (!isValid) {
      e.preventDefault();
      return;
    }
    if (onSubmit) onSubmit(e);
  };

  return (
    <div className="task-form-overlay" role="dialog" aria-modal="true">
      <div className="task-form-modal">
        <div className="task-form-header">
          <h3>Nouvelle tâche</h3>
          <button className="close-form-btn" type="button" aria-label="Fermer le formulaire" onClick={onClose}>×</button>
        </div>
        <form className="task-form" onSubmit={handleFormSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="task-title">Titre de la tâche</label>
            <input
              type="text"
              id="task-title"
              name="title"
              required
              minLength={5}
              placeholder="Saisir le titre de la tâche..."
              value={title}
              onChange={handleTitleChange}
              onBlur={handleBlur}
              className={
                touched
                  ? error
                    ? 'input-error'
                    : 'input-success'
                  : ''
              }
              aria-invalid={!!error}
              aria-describedby="task-title-error"
            />
            {touched && error && (
              <span className="error-message" id="task-title-error">{error}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="task-description">Description (optionnelle)</label>
            <textarea id="task-description" name="description" rows={3} placeholder="Ajouter une description..." />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="task-priority">Priorité</label>
              <select id="task-priority" name="priority" defaultValue="medium">
                <option value="low">Faible</option>
                <option value="medium">Moyenne</option>
                <option value="high">Élevée</option>
                <option value="urgent">Urgente</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="task-status">Statut</label>
              <select id="task-status" name="completed" defaultValue="false">
                <option value="false">En cours</option>
                <option value="true">Terminé</option>
              </select>
            </div>
          </div>
          <div className="form-actions" role="group" aria-label="Actions du formulaire">
            <button type="button" className="btn-cancel" onClick={onClose}>Annuler</button>
            <button type="submit" className="btn-primary" disabled={!isValid}>Créer la tâche</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskFormModal;
