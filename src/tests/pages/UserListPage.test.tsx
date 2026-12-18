import {
    render,
    screen,
    fireEvent,
    waitFor,
    within
} from '@testing-library/react'

import {
    MemoryRouter,
    Routes,
    Route
} from 'react-router-dom'

import UserListPage from '../../pages/UserListPage'
import { fetchUsers } from '../../api/userApi'
import type { User } from '../../types/user'

// Mock API service

jest.mock('../../api/userApi', () => ({
    fetchUsers: jest.fn()
}))

const mockFetchUsers =
    fetchUsers as jest.MockedFunction<typeof fetchUsers>

// Create mock users

function createUser(
    id: number,
    name: string,
    username: string,
    email: string,
    city: string,
    company: string
): User {

    return {
        id,
        name,
        username,
        email,
        phone: '1234567890',
        website: `${username}.com`,
        address: {
            street: 'Main Street',
            suite: 'Suite 101',
            city,
            zipcode: '682001',
            geo: {
                lat: '9.9312',
                lng: '76.2673'
            }
        },
        company: {
            name: company,
            catchPhrase: 'Innovative Solutions',
            bs: 'Software Development'
        }
    }

}

const mockUsers: User[] = [

    createUser(
        1,
        'John Doe',
        'john123',
        'john@example.com',
        'Kochi',
        'ABC Technologies'
    ),

    createUser(
        2,
        'David Smith',
        'david456',
        'david@example.com',
        'Trivandrum',
        'XYZ Solutions'
    ),

    createUser(
        3,
        'Emma Wilson',
        'emma789',
        'emma@example.com',
        'Kochi',
        'ABC Technologies'
    ),

    createUser(
        4,
        'Alice Brown',
        'alice123',
        'alice@example.com',
        'Calicut',
        'Global Systems'
    ),

    createUser(
        5,
        'Michael Clark',
        'michael456',
        'michael@example.com',
        'Trivandrum',
        'XYZ Solutions'
    ),

    createUser(
        6,
        'Zara Thomas',
        'zara789',
        'zara@example.com',
        'Kochi',
        'Global Systems'
    )

]

// Render page with Router

function renderUserListPage() {

    return render(
        <MemoryRouter initialEntries={['/']}>

            <Routes>

                <Route
                    path="/"
                    element={<UserListPage />}
                />

                <Route
                    path="/users/:id"
                    element={
                        <h1>User Details Page</h1>
                    }
                />

            </Routes>

        </MemoryRouter>
    )

}

// Wait until users are loaded

async function waitForUsers() {

    await screen.findByRole('heading', {
        name: 'User Directory'
    })

    await screen.findByText('Alice Brown')

}

// Get search input

function getSearchInput() {

    return screen.getByPlaceholderText(
        /search by name, username or email/i
    )

}

// Get visible user names in display order

function getVisibleUserNames() {

    return screen
        .getAllByRole('button', {
            name: /^Favorite /i
        })
        .map(button =>
            button
                .getAttribute('aria-label')
                ?.replace(/^Favorite /i, '')
        )

}

describe('UserListPage Integration Testing', () => {

    beforeEach(() => {

        jest.resetAllMocks()

        localStorage.clear()

        mockFetchUsers.mockResolvedValue(mockUsers)

    })

    afterEach(() => {

        localStorage.clear()

    })

    // Test Case 1 - Page rendering

    test('should render the user list page correctly', async () => {

        renderUserListPage()

        expect(
            screen.getByRole('heading', {
                name: 'All Users'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText(
                'View, search and manage user information.'
            )
        ).toBeInTheDocument()

        expect(
            getSearchInput()
        ).toBeInTheDocument()

        expect(
            screen.getByRole('combobox', {
                name: 'Filter by City'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('combobox', {
                name: 'Filter by Company'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('combobox', {
                name: 'Sort By'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('combobox', {
                name: 'Sort Order'
            })
        ).toBeInTheDocument()

        await waitForUsers()

    })

    // Test Case 2 - Loading state (CORRECTED)

    test('should display the loading message while fetching users', async () => {

        renderUserListPage()

        expect(
            screen.getByRole('status', {
                name: 'Loading'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('Loading...')
        ).toBeInTheDocument()

        await waitForUsers()

        expect(
            screen.queryByRole('status', {
                name: 'Loading'
            })
        ).not.toBeInTheDocument()

    })

    // Test Case 3 - Successful user listing

    test('should display users after successful API fetching', async () => {

        renderUserListPage()

        await waitForUsers()

        expect(
            screen.getByText('John Doe')
        ).toBeInTheDocument()

        expect(
            screen.getByText('David Smith')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Emma Wilson')
        ).toBeInTheDocument()

        expect(
            screen.getByText(
                'Showing 1–5 of 6 matching users'
            )
        ).toBeInTheDocument()

        expect(
            screen.getAllByRole('link', {
                name: /view details/i
            })
        ).toHaveLength(5)

    })

    // Test Case 4 - API error

    test('should display an error message when the API fails', async () => {

        mockFetchUsers.mockRejectedValue(
            new Error('Failed to fetch users')
        )

        renderUserListPage()

        const alert = await screen.findByRole('alert')

        expect(
            within(alert).getByText(
                'Unable to load users'
            )
        ).toBeInTheDocument()

        expect(
            within(alert).getByText(
                'Failed to fetch users'
            )
        ).toBeInTheDocument()

        expect(
            within(alert).getByRole('button', {
                name: 'Retry'
            })
        ).toBeInTheDocument()

    })

    // Test Case 5 - Retry functionality

    test('should load users successfully after clicking Retry', async () => {

        mockFetchUsers
            .mockRejectedValueOnce(
                new Error('Network error')
            )
            .mockResolvedValueOnce(mockUsers)

        renderUserListPage()

        await screen.findByText('Network error')

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Retry'
            })
        )

        await waitForUsers()

        expect(
            mockFetchUsers
        ).toHaveBeenCalledTimes(2)

        expect(
            screen.queryByRole('alert')
        ).not.toBeInTheDocument()

    })

    // Test Case 6 - Search by name

    test('should search users by name', async () => {

        renderUserListPage()

        await waitForUsers()

        fireEvent.change(getSearchInput(), {
            target: {
                value: 'John Doe'
            }
        })

        await waitFor(() => {

            expect(
                screen.getByText(
                    'Showing 1–1 of 1 matching users'
                )
            ).toBeInTheDocument()

        })

        expect(
            screen.getByText('John Doe')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('David Smith')
        ).not.toBeInTheDocument()

    })

    // Test Case 7 - Search by username

    test('should search users by username', async () => {

        renderUserListPage()

        await waitForUsers()

        fireEvent.change(getSearchInput(), {
            target: {
                value: 'david456'
            }
        })

        await waitFor(() => {

            expect(
                screen.getByText(
                    'Showing 1–1 of 1 matching users'
                )
            ).toBeInTheDocument()

        })

        expect(
            screen.getByText('David Smith')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('John Doe')
        ).not.toBeInTheDocument()

    })

    // Test Case 8 - Search by email

    test('should search users by email', async () => {

        renderUserListPage()

        await waitForUsers()

        fireEvent.change(getSearchInput(), {
            target: {
                value: 'emma@example.com'
            }
        })

        await waitFor(() => {

            expect(
                screen.getByText(
                    'Showing 1–1 of 1 matching users'
                )
            ).toBeInTheDocument()

        })

        expect(
            screen.getByText('Emma Wilson')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('John Doe')
        ).not.toBeInTheDocument()

    })

    // Test Case 9 - City filtering

    test('should filter users by city', async () => {

        renderUserListPage()

        await waitForUsers()

        fireEvent.change(
            screen.getByRole('combobox', {
                name: 'Filter by City'
            }),
            {
                target: {
                    value: 'Kochi'
                }
            }
        )

        expect(
            screen.getByText('John Doe')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Emma Wilson')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Zara Thomas')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('David Smith')
        ).not.toBeInTheDocument()

        expect(
            screen.getByText(
                'Showing 1–3 of 3 matching users'
            )
        ).toBeInTheDocument()

    })

    // Test Case 10 - Company filtering

    test('should filter users by company', async () => {

        renderUserListPage()

        await waitForUsers()

        fireEvent.change(
            screen.getByRole('combobox', {
                name: 'Filter by Company'
            }),
            {
                target: {
                    value: 'ABC Technologies'
                }
            }
        )

        expect(
            screen.getByText('John Doe')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Emma Wilson')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('David Smith')
        ).not.toBeInTheDocument()

        expect(
            screen.getByText(
                'Showing 1–2 of 2 matching users'
            )
        ).toBeInTheDocument()

    })

    // Test Case 11 - Ascending sorting

    test('should sort users in ascending order by name', async () => {

        renderUserListPage()

        await waitForUsers()

        expect(
            screen.getByRole('combobox', {
                name: 'Sort Order'
            })
        ).toHaveValue('asc')

        expect(getVisibleUserNames()).toEqual([
            'Alice Brown',
            'David Smith',
            'Emma Wilson',
            'John Doe',
            'Michael Clark'
        ])

    })

    // Test Case 12 - Descending sorting

    test('should sort users in descending order by name', async () => {

        renderUserListPage()

        await waitForUsers()

        fireEvent.change(
            screen.getByRole('combobox', {
                name: 'Sort Order'
            }),
            {
                target: {
                    value: 'desc'
                }
            }
        )

        expect(getVisibleUserNames()).toEqual([
            'Zara Thomas',
            'Michael Clark',
            'John Doe',
            'Emma Wilson',
            'David Smith'
        ])

        expect(
            screen.queryByText('Alice Brown')
        ).not.toBeInTheDocument()

    })

    // Test Case 13 - Pagination

    test('should navigate between user pages', async () => {

        renderUserListPage()

        await waitForUsers()

        expect(
            screen.getByText('Page 1 of 2')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('Zara Thomas')
        ).not.toBeInTheDocument()

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Next'
            })
        )

        expect(
            screen.getByText('Zara Thomas')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Page 2 of 2')
        ).toBeInTheDocument()

        expect(
            screen.getByText(
                'Showing 6–6 of 6 matching users'
            )
        ).toBeInTheDocument()

        expect(
            screen.getByRole('button', {
                name: 'Next'
            })
        ).toBeDisabled()

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Previous'
            })
        )

        expect(
            screen.getByText('Alice Brown')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Page 1 of 2')
        ).toBeInTheDocument()

    })

    // Test Case 14 - Add favorite

    test('should add a user to favorites', async () => {

        renderUserListPage()

        await waitForUsers()

        const favoriteButton = screen.getByRole(
            'button',
            {
                name: 'Favorite John Doe'
            }
        )

        fireEvent.click(favoriteButton)

        expect(
            screen.getByText('1 Favorites')
        ).toBeInTheDocument()

        expect(
            favoriteButton
        ).toHaveAttribute('aria-pressed', 'true')

        expect(
            localStorage.getItem('favoriteUsers')
        ).toBe(JSON.stringify([1]))

    })

    // Test Case 15 - Remove favorite

    test('should remove a user from favorites', async () => {

        renderUserListPage()

        await waitForUsers()

        const favoriteButton = screen.getByRole(
            'button',
            {
                name: 'Favorite John Doe'
            }
        )

        fireEvent.click(favoriteButton)

        expect(
            screen.getByText('1 Favorites')
        ).toBeInTheDocument()

        fireEvent.click(favoriteButton)

        expect(
            screen.getByText('0 Favorites')
        ).toBeInTheDocument()

        expect(
            favoriteButton
        ).toHaveAttribute('aria-pressed', 'false')

        expect(
            localStorage.getItem('favoriteUsers')
        ).toBe(JSON.stringify([]))

    })

    // Test Case 16 - Favorites filter

    test('should display only favorite users when Favorites Only is selected', async () => {

        renderUserListPage()

        await waitForUsers()

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Favorite John Doe'
            })
        )

        fireEvent.click(
            screen.getByRole('checkbox', {
                name: 'Favorites Only'
            })
        )

        expect(
            screen.getByRole('heading', {
                name: 'Favorite Users'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('John Doe')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('David Smith')
        ).not.toBeInTheDocument()

        expect(
            screen.getByText(
                'Showing 1–1 of 1 matching users'
            )
        ).toBeInTheDocument()

    })

    // Test Case 17 - No matching users

    test('should display an empty state when no users match the search', async () => {

        renderUserListPage()

        await waitForUsers()

        fireEvent.change(getSearchInput(), {
            target: {
                value: 'Nonexistent User'
            }
        })

        expect(
            await screen.findByRole('heading', {
                name: 'No users found'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText(
                'Try changing your search or selected filters.'
            )
        ).toBeInTheDocument()

        expect(
            screen.getByText(
                'Showing 0–0 of 0 matching users'
            )
        ).toBeInTheDocument()

    })

    // Test Case 18 - Reset filters

    test('should reset search, filters, sorting and favorites filter', async () => {

        renderUserListPage()

        await waitForUsers()

        fireEvent.change(getSearchInput(), {
            target: {
                value: 'John'
            }
        })

        fireEvent.change(
            screen.getByRole('combobox', {
                name: 'Filter by City'
            }),
            {
                target: {
                    value: 'Kochi'
                }
            }
        )

        fireEvent.change(
            screen.getByRole('combobox', {
                name: 'Filter by Company'
            }),
            {
                target: {
                    value: 'ABC Technologies'
                }
            }
        )

        fireEvent.change(
            screen.getByRole('combobox', {
                name: 'Sort By'
            }),
            {
                target: {
                    value: 'email'
                }
            }
        )

        fireEvent.change(
            screen.getByRole('combobox', {
                name: 'Sort Order'
            }),
            {
                target: {
                    value: 'desc'
                }
            }
        )

        fireEvent.click(
            screen.getByRole('checkbox', {
                name: 'Favorites Only'
            })
        )

        // Two Reset Filters buttons may be present
        // when the empty state is displayed.

        fireEvent.click(
            screen.getAllByRole('button', {
                name: 'Reset Filters'
            })[0]
        )

        expect(
            getSearchInput()
        ).toHaveValue('')

        expect(
            screen.getByRole('combobox', {
                name: 'Filter by City'
            })
        ).toHaveValue('')

        expect(
            screen.getByRole('combobox', {
                name: 'Filter by Company'
            })
        ).toHaveValue('')

        expect(
            screen.getByRole('combobox', {
                name: 'Sort By'
            })
        ).toHaveValue('name')

        expect(
            screen.getByRole('combobox', {
                name: 'Sort Order'
            })
        ).toHaveValue('asc')

        expect(
            screen.getByRole('checkbox', {
                name: 'Favorites Only'
            })
        ).not.toBeChecked()

        await waitFor(() => {

            expect(
                screen.getByText(
                    'Showing 1–5 of 6 matching users'
                )
            ).toBeInTheDocument()

        })

        expect(
            screen.getByText('Page 1 of 2')
        ).toBeInTheDocument()

    })

    // Test Case 19 - View Details navigation

    test('should navigate to the user details page when View Details is clicked', async () => {

        renderUserListPage()

        await waitForUsers()

        const detailsLink = screen.getAllByRole(
            'link',
            {
                name: /view details/i
            }
        )[0]

        // Alice Brown is the first user
        // in ascending order. Her ID is 4.

        expect(
            detailsLink
        ).toHaveAttribute('href', '/users/4')

        fireEvent.click(detailsLink)

        expect(
            await screen.findByRole('heading', {
                name: 'User Details Page'
            })
        ).toBeInTheDocument()

    })

})