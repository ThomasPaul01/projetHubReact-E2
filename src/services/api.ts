// Types pour les données de l'API
export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface UserWithTodos extends User {
  todos: Todo[];
}

export interface TodoData {
  title: string;
  completed: boolean;
}

// Configuration pour JSONPlaceholder API
const JSONPLACEHOLDER_CONFIG = {
  BASE_URL: "https://jsonplaceholder.typicode.com"
};

// Fonction pour récupérer tous les utilisateurs
async function getUsers(): Promise<User[]> {
  try {
    const response = await fetch(`${JSONPLACEHOLDER_CONFIG.BASE_URL}/users`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    const users = await response.json();
    return users;
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error);
    throw error;
  }
}

// Fonction pour récupérer les todos d'un utilisateur spécifique
async function getUserTodos(userId: number): Promise<Todo[]> {
  try {
    const response = await fetch(`${JSONPLACEHOLDER_CONFIG.BASE_URL}/todos?userId=${userId}`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    const todos: Todo[] = await response.json();
    return todos;
  } catch (error) {
    console.error(`Erreur lors de la récupération des todos pour l'utilisateur ${userId}:`, error);
    throw error;
  }
}

// Fonction pour récupérer tous les utilisateurs avec leurs todos
async function getUsersWithTodos(): Promise<UserWithTodos[]> {
  try {
    const users = await getUsers();
    
    const usersWithTodos = await Promise.all(
      users.map(async (user): Promise<UserWithTodos> => {
        const todos = await getUserTodos(user.id);
        return {
          ...user,
          todos: todos
        };
      })
    );
    
    return usersWithTodos;
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs avec leurs todos:', error);
    throw error;
  }
}
// Fonction pour créer un nouveau todo pour un utilisateur spécifique
async function postUserTodo(userId: number, todoData: TodoData): Promise<Todo> {
    try {
        const response = await fetch(`${JSONPLACEHOLDER_CONFIG.BASE_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: userId,
                ...todoData
            })
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const newTodo: Todo = await response.json();
        return newTodo;
    } catch (error) {
        console.error('Erreur lors de la création d\'un todo:', error);
        throw error;
    }
}

export { 
  getUsers,
  getUserTodos,
  getUsersWithTodos,
  postUserTodo
};
