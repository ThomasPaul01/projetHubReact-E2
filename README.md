# 🚀 ProjetHub React

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=react-query&logoColor=white)](https://tanstack.com/query/latest)

Une application web moderne pour la gestion des collaborateurs et de leurs tâches, développée dans le cadre d'un projet académique.

## 📸 Aperçu

| ![Accueil](src/assets/images/home-projethub.png) |
|:--:|
| *Page d'accueil de l'application* |

| ![Page utilisateur](src/assets/images/user-projethub.png) |
|:--:|
| *Page utilisateur* |

| ![Nouvelle tâche](src/assets/images/new-task.png) |
|:--:|
| *Création d'une nouvelle tâche* |

### 📄 Cahier des charges

| [![Documentation PDF](https://img.shields.io/badge/EPREUVES--CERTIFIANTES--E2-pdf-red?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](src/assets/doc/EPREUVES-CERTIFIANTES-E2.pdf)

## 🚀 Installation et démarrage rapide

### Prérequis
- [Node.js](https://nodejs.org/) (version 16+ recommandée)
- Un navigateur web moderne

### Installation

```bash
# Cloner le repository
git clone https://github.com/ThomasPaul01/projetHubReact-E2.git

# Naviguer dans le dossier
cd projetHubReact-E2

# Installer les dépendances
npm install
```

### Lancement

```bash
# Démarrer le serveur de développement
npm run dev

# Le projet sera accessible sur http://localhost:5173
```

## ✨ Fonctionnalités

### 👥 Gestion des collaborateurs
- ✅ Affichage de la liste des collaborateurs
- 🔍 Recherche avancée (nom, email, entreprise)
- 📊 Tri intelligent (nom, tâches complétées)
- 📱 Interface responsive

### 📝 Gestion des tâches
- ➕ Création de nouvelles tâches
- ✔️ Suivi du statut (En cours/Terminé)
- 📋 Interface intuitive de gestion
- 🔔 Notifications de succès/erreur
- 🛑 Gestion des erreurs API
- ⏳ Loader pendant les requêtes

### 🛑 Page 404
- Affichage d'une page dédiée pour les routes invalides

## 🏗️ Architecture du projet

```
projetHubReact-E2/
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   ├── home-projetHub.png
│   ├── user-projetHub.png
│   ├── new-task.png
│   └── task-sucess.png
├── src/
│   ├── main.tsx
│   ├── index.css
│   ├── constants/
│   │   └── routes.ts
│   ├── hooks/
│   │   └── useData.ts
│   ├── services/
│   │   └── api.ts
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── CollaboratorsList.tsx
│   │   ├── SearchFilter.tsx
│   │   ├── UserCard.tsx
│   │   ├── UserProfileCard.tsx
│   │   ├── UserTodos.tsx
│   │   ├── TaskFormModal.tsx
│   │   └── ToastProvider.tsx
│   └── pages/
│       ├── Home.tsx
│       ├── User.tsx
│       └── NotFound.tsx
```

## 🔧 Technologies utilisées

- **Frontend**: React, TypeScript, Vite
- **API**: [JSONPlaceholder](https://jsonplaceholder.typicode.com/) pour les données de test
- **State Management**: TanStack Query
- **Design**: CSS Modules, Flexbox, Responsive Design

## 📱 Responsive Design

✅ **Breakpoints supportés :**
- 📱 Mobile : < 768px
- 📟 Tablette : 768px - 1024px  
- 🖥️ Desktop : > 1024px

## 📄 Licence

Ce projet est développé dans un cadre pédagogique.
