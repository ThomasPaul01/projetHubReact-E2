import { useQuery } from '@tanstack/react-query'
import { getUsers, getUserTodos, getUsersWithTodos } from '../services/api'

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  })
}

export const useUserTodos = (userId: number) => {
    return useQuery({
        queryKey: ['userTodos', userId],
        queryFn: () => getUserTodos(userId),
        enabled: !!userId,
    })
}

export const useUsersWithTodos = () => {
    return useQuery({
        queryKey: ['usersWithTodos'],
        queryFn: getUsersWithTodos,
    })
}



