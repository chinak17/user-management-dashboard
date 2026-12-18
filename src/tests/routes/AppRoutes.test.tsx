import {
    render,
    screen,
    fireEvent
} from '@testing-library/react'

import {
    MemoryRouter,
    Link,
    useParams
} from 'react-router-dom'

import AppRoutes from '../../routes/AppRoutes'

// Mock UserListPage

jest.mock('../../pages/UserListPage', () => ({

    __esModule: true,

    default: function MockUserListPage() {

        return (

            <div>

                <h1>All Users</h1>

                <Link to="/users/1">
                    View User 1
                </Link>

                <Link to="/users/2">
                    View User 2
                </Link>

            </div>

        )

    }

}))

// Mock UserDetailPage

jest.mock('../../pages/UserDetailPage', () => ({

    __esModule: true,

    default: function MockUserDetailPage() {

        const { id } = useParams<{ id: string }>()

        return (

            <div>

                <h1>User Details Page</h1>

                <p>User ID: {id}</p>

                <Link to="/">
                    Back to Users
                </Link>

            </div>

        )

    }

}))

// Mock NotFoundPage

jest.mock('../../pages/NotFoundPage', () => ({

    __esModule: true,

    default: function MockNotFoundPage() {

        return (

            <div>

                <h1>404 - Page Not Found</h1>

                <Link to="/">
                    Go to Home
                </Link>

            </div>

        )

    }

}))

// Render AppRoutes with MemoryRouter

function renderAppRoutes(path = '/') {

    return render(

        <MemoryRouter initialEntries={[path]}>

            <AppRoutes />

        </MemoryRouter>

    )

}

describe('AppRoutes Integration Testing', () => {

    // Test Case 1 - Home route

    test('should render the user list page for the home route', () => {

        renderAppRoutes('/')

        expect(
            screen.getByRole('heading', {
                name: 'All Users'
            })
        ).toBeInTheDocument()

    })

    // Test Case 2 - Lazy loading fallback
    // Keep this before other user details route tests

    test('should display the loading spinner while the details page is lazy loaded', async () => {

        renderAppRoutes('/users/1')

        expect(
            screen.getByRole('status', {
                name: 'Loading'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('Loading...')
        ).toBeInTheDocument()

        expect(
            await screen.findByRole('heading', {
                name: 'User Details Page'
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('status', {
                name: 'Loading'
            })
        ).not.toBeInTheDocument()

    })

    // Test Case 3 - User details route

    test('should render the user details page for a valid user route', async () => {

        renderAppRoutes('/users/1')

        expect(
            await screen.findByRole('heading', {
                name: 'User Details Page'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('User ID: 1')
        ).toBeInTheDocument()

    })

    // Test Case 4 - Dynamic route parameter

    test('should pass the correct dynamic user ID to the details page', async () => {

        renderAppRoutes('/users/5')

        expect(
            await screen.findByText('User ID: 5')
        ).toBeInTheDocument()

    })

    // Test Case 5 - Different user ID

    test('should support different user IDs in the route', async () => {

        renderAppRoutes('/users/10')

        expect(
            await screen.findByText('User ID: 10')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('User ID: 1')
        ).not.toBeInTheDocument()

    })

    // Test Case 6 - Unknown route

    test('should render the Not Found page for an unknown route', () => {

        renderAppRoutes('/unknown-page')

        expect(
            screen.getByRole('heading', {
                name: '404 - Page Not Found'
            })
        ).toBeInTheDocument()

    })

    // Test Case 7 - Missing user ID

    test('should render the Not Found page when the user ID is missing', () => {

        renderAppRoutes('/users')

        expect(
            screen.getByRole('heading', {
                name: '404 - Page Not Found'
            })
        ).toBeInTheDocument()

    })

    // Test Case 8 - Invalid nested route

    test('should render the Not Found page for an unmatched nested route', () => {

        renderAppRoutes('/users/1/settings')

        expect(
            screen.getByRole('heading', {
                name: '404 - Page Not Found'
            })
        ).toBeInTheDocument()

    })

    // Test Case 9 - Navigate to user details

    test('should navigate from the user list page to the user details page', async () => {

        renderAppRoutes('/')

        fireEvent.click(
            screen.getByRole('link', {
                name: 'View User 1'
            })
        )

        expect(
            await screen.findByRole('heading', {
                name: 'User Details Page'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('User ID: 1')
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('heading', {
                name: 'All Users'
            })
        ).not.toBeInTheDocument()

    })

    // Test Case 10 - Navigate back to users

    test('should navigate back to the user list page from the details page', async () => {

        renderAppRoutes('/users/1')

        const backLink = await screen.findByRole(
            'link',
            {
                name: 'Back to Users'
            }
        )

        fireEvent.click(backLink)

        expect(
            await screen.findByRole('heading', {
                name: 'All Users'
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('heading', {
                name: 'User Details Page'
            })
        ).not.toBeInTheDocument()

    })

    // Test Case 11 - Navigate from 404 to home

    test('should navigate to the home page from the Not Found page', async () => {

        renderAppRoutes('/invalid-url')

        expect(
            screen.getByRole('heading', {
                name: '404 - Page Not Found'
            })
        ).toBeInTheDocument()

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

        expect(
            screen.queryByRole('heading', {
                name: '404 - Page Not Found'
            })
        ).not.toBeInTheDocument()

    })

    // Test Case 12 - Multiple route navigations

    test('should support multiple navigations between user pages', async () => {

        renderAppRoutes('/')

        // Navigate to User 1

        fireEvent.click(
            screen.getByRole('link', {
                name: 'View User 1'
            })
        )

        expect(
            await screen.findByText('User ID: 1')
        ).toBeInTheDocument()

        // Navigate back to home

        fireEvent.click(
            screen.getByRole('link', {
                name: 'Back to Users'
            })
        )

        expect(
            await screen.findByRole('heading', {
                name: 'All Users'
            })
        ).toBeInTheDocument()

        // Navigate to User 2

        fireEvent.click(
            screen.getByRole('link', {
                name: 'View User 2'
            })
        )

        expect(
            await screen.findByText('User ID: 2')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('User ID: 1')
        ).not.toBeInTheDocument()

    })

})