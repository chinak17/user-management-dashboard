import type { User, UserApiResponse } from '../types/user'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

// Fetch all users
export async function fetchUsers(
    signal?: AbortSignal
): Promise<UserApiResponse> {

    const response = await fetch(API_URL, { signal })

    if (!response.ok) {
        throw new Error('Failed to fetch users')
    }

    const data: UserApiResponse = await response.json()

    return data
}

// Fetch individual user details
export async function fetchUserById(
    id: string,
    signal?: AbortSignal
): Promise<User> {

    const response = await fetch(
        `${API_URL}/${id}`,
        { signal }
    )

    if (response.status === 404) {
        throw new Error('User not found')
    }

    if (!response.ok) {
        throw new Error('Failed to fetch user details')
    }

    const data: User = await response.json()

    return data
}