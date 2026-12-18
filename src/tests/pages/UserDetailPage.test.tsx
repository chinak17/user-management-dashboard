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
    Route,
    Link
} from 'react-router-dom'

import UserDetailPage from '../../pages/UserDetailPage'
import { fetchUserById } from '../../api/userApi'
import type { User } from '../../types/user'

// Mock API service

jest.mock('../../api/userApi', () => ({
    fetchUserById: jest.fn()
}))

const mockFetchUserById =
    fetchUserById as jest.MockedFunction<
        typeof fetchUserById
    >

// Mock user data

const mockUser: User = {
    id: 1,
    name: 'John Doe',
    username: 'john123',
    email: 'john@example.com',
    phone: '1234567890',
    website: 'john.com',
    address: {
        street: 'Main Street',
        suite: 'Suite 101',
        city: 'Kochi',
        zipcode: '682001',
        geo: {
            lat: '9.9312',
            lng: '76.2673'
        }
    },
    company: {
        name: 'ABC Technologies',
        catchPhrase: 'Innovative Solutions',
        bs: 'Software Development'
    }
}

const mockSecondUser: User = {
    ...mockUser,
    id: 2,
    name: 'David Smith',
    username: 'david456',
    email: 'david@example.com'
}

// Render page with Router

function renderUserDetailPage(
    path = '/users/1'
) {

    return render(

        <MemoryRouter initialEntries={[path]}>

            <Routes>

                <Route
                    path="/"
                    element={<h1>All Users</h1>}
                />

                <Route
                    path="/users/:id?"
                    element={<UserDetailPage />}
                />

            </Routes>

        </MemoryRouter>

    )

}

// Wait until user details are loaded

async function waitForUserDetails() {

    await screen.findByRole('heading', {
        name: 'John Doe',
        level: 1
    })

}

// Get information section

function getInformationSection(
    heading: string
): HTMLElement {

    const section = screen.getByRole('heading', {
        name: heading,
        level: 2
    }).closest('section')

    if (!section) {
        throw new Error(
            `Section not found: ${heading}`
        )
    }

    return section

}

describe('UserDetailPage Integration Testing', () => {

    beforeEach(() => {

        jest.resetAllMocks()

        mockFetchUserById.mockResolvedValue(
            mockUser
        )

    })

    // Test Case 1 - Loading spinner

    test('should display the loading spinner while fetching user details', async () => {

        renderUserDetailPage()

        expect(
            screen.getByRole('status', {
                name: 'Loading'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('Loading...')
        ).toBeInTheDocument()

        await waitForUserDetails()

        expect(
            screen.queryByRole('status', {
                name: 'Loading'
            })
        ).not.toBeInTheDocument()

    })

    // Test Case 2 - Correct user ID

    test('should fetch user details using the ID from the route', async () => {

        renderUserDetailPage('/users/1')

        expect(
            mockFetchUserById
        ).toHaveBeenCalledTimes(1)

        expect(
            mockFetchUserById
        ).toHaveBeenCalledWith(
            '1',
            expect.any(AbortSignal)
        )

        await waitForUserDetails()

    })

    // Test Case 3 - Successful page rendering

    test('should render the user details page successfully', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        expect(
            screen.getByRole('heading', {
                name: 'John Doe',
                level: 1
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('heading', {
                name: 'Basic Information'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('heading', {
                name: 'Address Information'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('heading', {
                name: 'Company Information'
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('alert')
        ).not.toBeInTheDocument()

    })

    // Test Case 4 - User profile header

    test('should display the user profile name and username', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        expect(
            screen.getByRole('heading', {
                name: 'John Doe',
                level: 1
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('@john123')
        ).toBeInTheDocument()

        expect(
            screen.getAllByText('ABC Technologies')
        ).toHaveLength(2)

    })

    // Test Case 5 - User initials

    test('should display the correct user initials', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        expect(
            screen.getByText('JD')
        ).toBeInTheDocument()

    })

    // Test Case 6 - Basic information

    test('should display the basic user information correctly', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        const section = getInformationSection(
            'Basic Information'
        )

        expect(
            within(section).getByText('Full Name')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('John Doe')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('Username')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('john123')
        ).toBeInTheDocument()

    })

    // Test Case 7 - Contact information

    test('should display the user email and phone number', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        const section = getInformationSection(
            'Basic Information'
        )

        expect(
            within(section).getByText('Email')
        ).toBeInTheDocument()

        expect(
            within(section).getByText(
                'john@example.com'
            )
        ).toBeInTheDocument()

        expect(
            within(section).getByText('Phone')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('1234567890')
        ).toBeInTheDocument()

    })

    // Test Case 8 - Website information

    test('should display the user website information', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        const section = getInformationSection(
            'Basic Information'
        )

        expect(
            within(section).getByText('Website')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('john.com')
        ).toBeInTheDocument()

    })

    // Test Case 9 - Address information

    test('should display the complete user address information', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        const section = getInformationSection(
            'Address Information'
        )

        expect(
            within(section).getByText('Street')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('Main Street')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('Suite')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('Suite 101')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('City')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('Kochi')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('Zipcode')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('682001')
        ).toBeInTheDocument()

    })

    // Test Case 10 - Geographic information

    test('should display latitude and longitude correctly', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        const section = getInformationSection(
            'Address Information'
        )

        expect(
            within(section).getByText('Latitude')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('9.9312')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('Longitude')
        ).toBeInTheDocument()

        expect(
            within(section).getByText('76.2673')
        ).toBeInTheDocument()

    })

    // Test Case 11 - Company information

    test('should display the complete company information', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        const section = getInformationSection(
            'Company Information'
        )

        expect(
            within(section).getByText('Company Name')
        ).toBeInTheDocument()

        expect(
            within(section).getByText(
                'ABC Technologies'
            )
        ).toBeInTheDocument()

        expect(
            within(section).getByText('Catch Phrase')
        ).toBeInTheDocument()

        expect(
            within(section).getByText(
                'Innovative Solutions'
            )
        ).toBeInTheDocument()

        expect(
            within(section).getByText(
                'Business Description'
            )
        ).toBeInTheDocument()

        expect(
            within(section).getByText(
                'Software Development'
            )
        ).toBeInTheDocument()

    })

    // Test Case 12 - API error handling

    test('should display an error message when the API request fails', async () => {

        mockFetchUserById.mockRejectedValue(
            new Error('Failed to fetch user details')
        )

        renderUserDetailPage()

        const alert = await screen.findByRole('alert')

        expect(
            within(alert).getByRole('heading', {
                name: 'Unable to load user details'
            })
        ).toBeInTheDocument()

        expect(
            within(alert).getByText(
                'Failed to fetch user details'
            )
        ).toBeInTheDocument()

        expect(
            within(alert).getByRole('button', {
                name: 'Retry'
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('heading', {
                name: 'John Doe'
            })
        ).not.toBeInTheDocument()

    })

    // Test Case 13 - User not found

    test('should display the user not found error', async () => {

        mockFetchUserById.mockRejectedValue(
            new Error('User not found')
        )

        renderUserDetailPage('/users/999')

        const alert = await screen.findByRole('alert')

        expect(
            within(alert).getByText('User not found')
        ).toBeInTheDocument()

        expect(
            mockFetchUserById
        ).toHaveBeenCalledWith(
            '999',
            expect.any(AbortSignal)
        )

    })

    // Test Case 14 - Invalid user ID

    test('should display an error for an invalid user ID without calling the API', async () => {

        renderUserDetailPage('/users/abc')

        const alert = await screen.findByRole('alert')

        expect(
            within(alert).getByText('Invalid user ID')
        ).toBeInTheDocument()

        expect(
            mockFetchUserById
        ).not.toHaveBeenCalled()

    })

    // Test Case 15 - Missing user ID

    test('should display an error when the user ID is missing', async () => {

        renderUserDetailPage('/users')

        const alert = await screen.findByRole('alert')

        expect(
            within(alert).getByText('Invalid user ID')
        ).toBeInTheDocument()

        expect(
            mockFetchUserById
        ).not.toHaveBeenCalled()

    })

    // Test Case 16 - Retry functionality

    test('should call the API again when Retry is clicked', async () => {

        mockFetchUserById.mockRejectedValue(
            new Error('Network error')
        )

        renderUserDetailPage()

        await screen.findByText('Network error')

        expect(
            mockFetchUserById
        ).toHaveBeenCalledTimes(1)

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Retry'
            })
        )

        await waitFor(() => {

            expect(
                mockFetchUserById
            ).toHaveBeenCalledTimes(2)

        })

        expect(
            await screen.findByText('Network error')
        ).toBeInTheDocument()

        expect(
            mockFetchUserById
        ).toHaveBeenNthCalledWith(
            2,
            '1',
            expect.any(AbortSignal)
        )

    })

    // Test Case 17 - Successful retry

    test('should successfully load user details after retrying a failed request', async () => {

        mockFetchUserById
            .mockRejectedValueOnce(
                new Error('Network error')
            )
            .mockResolvedValueOnce(mockUser)

        renderUserDetailPage()

        await screen.findByText('Network error')

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Retry'
            })
        )

        expect(
            screen.getByRole('status', {
                name: 'Loading'
            })
        ).toBeInTheDocument()

        await waitForUserDetails()

        expect(
            screen.getByRole('heading', {
                name: 'John Doe',
                level: 1
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('alert')
        ).not.toBeInTheDocument()

        expect(
            screen.queryByRole('button', {
                name: 'Retry'
            })
        ).not.toBeInTheDocument()

        expect(
            mockFetchUserById
        ).toHaveBeenCalledTimes(2)

    })

    // Test Case 18 - Back to Users navigation

    test('should navigate back to the users page when Back to Users is clicked', async () => {

        renderUserDetailPage()

        await waitForUserDetails()

        const backLink = screen.getByRole('link', {
            name: 'Back to Users'
        })

        expect(
            backLink
        ).toHaveAttribute('href', '/')

        fireEvent.click(backLink)

        expect(
            await screen.findByRole('heading', {
                name: 'All Users'
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('heading', {
                name: 'John Doe'
            })
        ).not.toBeInTheDocument()

    })

    // Test Case 19 - Different user ID

    test('should display the correct details for a different user ID', async () => {

        mockFetchUserById.mockResolvedValue(
            mockSecondUser
        )

        renderUserDetailPage('/users/2')

        expect(
            await screen.findByRole('heading', {
                name: 'David Smith',
                level: 1
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('@david456')
        ).toBeInTheDocument()

        expect(
            screen.getByText('DS')
        ).toBeInTheDocument()

        expect(
            mockFetchUserById
        ).toHaveBeenCalledWith(
            '2',
            expect.any(AbortSignal)
        )

    })

    // Test Case 20 - Request cancellation on navigation

    test('should abort the API request when navigating away from the user details page', async () => {

        mockFetchUserById.mockImplementation(
            () => new Promise<User>(() => {})
        )

        render(

            <MemoryRouter initialEntries={['/users/1']}>

                <Link to="/">
                    Go to Home
                </Link>

                <Routes>

                    <Route
                        path="/"
                        element={<h1>All Users</h1>}
                    />

                    <Route
                        path="/users/:id"
                        element={<UserDetailPage />}
                    />

                </Routes>

            </MemoryRouter>

        )

        expect(
            screen.getByRole('status', {
                name: 'Loading'
            })
        ).toBeInTheDocument()

        const signal =
            mockFetchUserById.mock.calls[0][1]

        expect(signal).toBeDefined()

        expect(signal?.aborted).toBe(false)

        fireEvent.click(
            screen.getByRole('link', {
                name: 'Go to Home'
            })
        )

        expect(
            await screen.findByRole('heading', {
                name: 'All Users'
            })
        ).toBeInTheDocument()

        expect(signal?.aborted).toBe(true)

        expect(
            screen.queryByRole('status', {
                name: 'Loading'
            })
        ).not.toBeInTheDocument()

    })

})