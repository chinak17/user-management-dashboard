import type {
    User,
    SortField,
    SortOrder
} from '../types/user'

// Search Users

export function searchUsers(
    users: User[],
    search: string
): User[] {

    const keyword = search.trim().toLowerCase()

    return users.filter((user) =>

        user.name.toLowerCase().includes(keyword) ||

        user.username.toLowerCase().includes(keyword) ||

        user.email.toLowerCase().includes(keyword)

    )
}

// Filter Users

export function filterUsers(
    users: User[],
    city: string,
    company: string
): User[] {

    return users.filter((user) => {

        const matchesCity =
            city === '' || user.address.city === city

        const matchesCompany =
            company === '' || user.company.name === company

        return matchesCity && matchesCompany

    })
}

// Sort Users

export function sortUsers(
    users: User[],
    sortBy: SortField,
    sortOrder: SortOrder
): User[] {

    return [...users].sort((a, b) => {

        const comparison = a[sortBy].localeCompare(
            b[sortBy],
            undefined,
            { sensitivity: 'base' }
        )

        return sortOrder === 'asc'
            ? comparison
            : -comparison

    })
}


export function paginateUsers(
    users: User[],
    currentPage: number,
    usersPerPage: number
): User[] {

    const startIndex =
        (currentPage - 1) * usersPerPage

    const endIndex =
        startIndex + usersPerPage

    return users.slice(startIndex, endIndex)
}