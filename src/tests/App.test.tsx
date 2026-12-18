import {
    render,
    screen,
    fireEvent,
    within
} from '@testing-library/react'

import {
    MemoryRouter,
    Link,
    useParams
} from 'react-router-dom'

import App from '../App'

// Mock UserListPage

jest.mock('../pages/UserListPage', () => ({

    __esModule: true,

    default: function MockUserListPage() {

        return (

            <div>

                <h2>All Users</h2>

                <Link to="/users/1">
                    View User Details
                </Link>

            </div>

        )

    }

}))

// Mock UserDetailPage

jest.mock('../pages/UserDetailPage', () => ({

    __esModule: true,

    default: function MockUserDetailPage() {

        const { id } = useParams<{ id: string }>()

        return (

            <div>

                <h2>User Details Page</h2>

                <p>User ID: {id}</p>

                <Link to="/">
                    Back to Users
                </Link>

            </div>

        )

    }

}))

// Render App with Router

function renderApp(path = '/') {

    return render(

        <MemoryRouter initialEntries={[path]}>

            <App />

        </MemoryRouter>

    )

}

describe('App Integration Testing', () => {

    // Test Case 1 - Application rendering

    test('should render the application correctly', () => {

        renderApp()

        expect(
            screen.getByRole('banner')
        ).toBeInTheDocument()

        expect(
            screen.getByRole('main')
        ).toBeInTheDocument()

        expect(
            screen.getByRole('contentinfo')
        ).toBeInTheDocument()

    })

    // Test Case 2 - Header rendering

    test('should display the application header', () => {

        renderApp()

        const header = screen.getByRole('banner')

        expect(
            within(header).getByRole('heading', {
                name: 'User Management Dashboard',
                level: 1
            })
        ).toBeInTheDocument()

        expect(
            within(header).getByText(
                'Manage and explore user information'
            )
        ).toBeInTheDocument()

    })

    // Test Case 3 - Footer rendering

    test('should display the application footer', () => {

        renderApp()

        const footer = screen.getByRole('contentinfo')

        const currentYear = new Date().getFullYear()

        expect(footer).toHaveTextContent(
            `© ${currentYear} User Management Dashboard. All rights reserved.`
        )

    })

    // Test Case 4 - Main content area

    test('should display the main content area correctly', () => {

        renderApp()

        const main = screen.getByRole('main')

        expect(main).toBeInTheDocument()

        expect(main).toHaveClass('flex-1')

        expect(
            within(main).getByRole('heading', {
                name: 'All Users'
            })
        ).toBeInTheDocument()

    })

    // Test Case 5 - Application layout

    test('should apply the correct application layout CSS classes', () => {

        const { container } = renderApp()

        const appWrapper = container.firstElementChild

        expect(appWrapper).toHaveClass(
            'min-h-screen',
            'bg-slate-100',
            'flex',
            'flex-col'
        )

    })

    // Test Case 6 - Layout structure

    test('should render the header, main content and footer in the correct order', () => {

        const { container } = renderApp()

        const appWrapper = container.firstElementChild

        expect(appWrapper?.children).toHaveLength(3)

        expect(
            appWrapper?.children[0]
        ).toBe(screen.getByRole('banner'))

        expect(
            appWrapper?.children[1]
        ).toBe(screen.getByRole('main'))

        expect(
            appWrapper?.children[2]
        ).toBe(screen.getByRole('contentinfo'))

    })

    // Test Case 7 - Home route

    test('should display the user list page for the home route', () => {

        renderApp('/')

        const main = screen.getByRole('main')

        expect(
            within(main).getByRole('heading', {
                name: 'All Users'
            })
        ).toBeInTheDocument()

        expect(
            within(main).getByRole('link', {
                name: 'View User Details'
            })
        ).toBeInTheDocument()

    })

    // Test Case 8 - User details route

    test('should display the user details page for a valid user route', async () => {

        renderApp('/users/1')

        expect(
            await screen.findByRole('heading', {
                name: 'User Details Page'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('User ID: 1')
        ).toBeInTheDocument()

        expect(
            screen.getByRole('banner')
        ).toBeInTheDocument()

        expect(
            screen.getByRole('contentinfo')
        ).toBeInTheDocument()

    })

    // Test Case 9 - Navigation and persistent layout

    test('should keep the header and footer visible during page navigation', async () => {

        renderApp('/')

        const header = screen.getByRole('banner')

        const footer = screen.getByRole('contentinfo')

        // Navigate to user details

        fireEvent.click(
            screen.getByRole('link', {
                name: 'View User Details'
            })
        )

        expect(
            await screen.findByRole('heading', {
                name: 'User Details Page'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('banner')
        ).toBe(header)

        expect(
            screen.getByRole('contentinfo')
        ).toBe(footer)

        expect(header).toBeVisible()

        expect(footer).toBeVisible()

        // Navigate back to user list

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

        expect(
            screen.getByRole('banner')
        ).toBe(header)

        expect(
            screen.getByRole('contentinfo')
        ).toBe(footer)

    })

    // Test Case 10 - Unknown route

    test('should display the NotFoundPage with the application layout for an unknown route', async () => {

        renderApp('/invalid-page')

        const main = screen.getByRole('main')

        expect(
            within(main).getByRole('heading', {
                name: '404',
                level: 1
            })
        ).toBeInTheDocument()

        expect(
            within(main).getByRole('heading', {
                name: 'Page Not Found',
                level: 2
            })
        ).toBeInTheDocument()

        expect(
            within(main).getByText(
                'The page you are looking for does not exist.'
            )
        ).toBeInTheDocument()

        expect(
            screen.getByRole('banner')
        ).toBeInTheDocument()

        expect(
            screen.getByRole('contentinfo')
        ).toBeInTheDocument()

        // Navigate back to dashboard

        fireEvent.click(
            within(main).getByRole('link', {
                name: 'Back to Dashboard'
            })
        )

        expect(
            await screen.findByRole('heading', {
                name: 'All Users'
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('heading', {
                name: 'Page Not Found'
            })
        ).not.toBeInTheDocument()

    })

})