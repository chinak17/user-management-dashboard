import {
    render,
    screen,
    fireEvent
} from '@testing-library/react'

import {
    MemoryRouter,
    Routes,
    Route
} from 'react-router-dom'

import NotFoundPage from '../../pages/NotFoundPage'

// Render NotFoundPage with Router

function renderNotFoundPage() {

    return render(

        <MemoryRouter initialEntries={['/invalid-page']}>

            <Routes>

                <Route
                    path="/"
                    element={<h1>Dashboard Home</h1>}
                />

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

            </Routes>

        </MemoryRouter>

    )

}

describe('NotFoundPage Testing', () => {

    // Test Case 1 - Page rendering

    test('should render the NotFoundPage correctly', () => {

        renderNotFoundPage()

        expect(
            screen.getByRole('heading', {
                name: '404',
                level: 1
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('heading', {
                name: 'Page Not Found',
                level: 2
            })
        ).toBeInTheDocument()

    })

    // Test Case 2 - Error code

    test('should display the 404 error code', () => {

        renderNotFoundPage()

        expect(
            screen.getByRole('heading', {
                name: '404',
                level: 1
            })
        ).toBeInTheDocument()

    })

    // Test Case 3 - Page heading

    test('should display the Page Not Found heading', () => {

        renderNotFoundPage()

        expect(
            screen.getByRole('heading', {
                name: 'Page Not Found',
                level: 2
            })
        ).toBeInTheDocument()

    })

    // Test Case 4 - Error description

    test('should display the correct error description', () => {

        renderNotFoundPage()

        expect(
            screen.getByText(
                'The page you are looking for does not exist.'
            )
        ).toBeInTheDocument()

    })

    // Test Case 5 - Navigation link

    test('should display the Back to Dashboard link', () => {

        renderNotFoundPage()

        expect(
            screen.getByRole('link', {
                name: 'Back to Dashboard'
            })
        ).toBeInTheDocument()

    })

    // Test Case 6 - Navigation URL

    test('should have the correct dashboard navigation URL', () => {

        renderNotFoundPage()

        const dashboardLink = screen.getByRole('link', {
            name: 'Back to Dashboard'
        })

        expect(
            dashboardLink
        ).toHaveAttribute('href', '/')

    })

    // Test Case 7 - Dashboard navigation

    test('should navigate to the dashboard when Back to Dashboard is clicked', async () => {

        renderNotFoundPage()

        fireEvent.click(
            screen.getByRole('link', {
                name: 'Back to Dashboard'
            })
        )

        expect(
            await screen.findByRole('heading', {
                name: 'Dashboard Home'
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('heading', {
                name: '404'
            })
        ).not.toBeInTheDocument()

        expect(
            screen.queryByRole('heading', {
                name: 'Page Not Found'
            })
        ).not.toBeInTheDocument()

    })

    // Test Case 8 - CSS styling

    test('should apply the correct CSS classes to the page elements', () => {

        renderNotFoundPage()

        const errorCode = screen.getByRole('heading', {
            name: '404',
            level: 1
        })

        expect(errorCode).toHaveClass(
            'text-6xl',
            'font-bold',
            'text-indigo-600'
        )

        const heading = screen.getByRole('heading', {
            name: 'Page Not Found',
            level: 2
        })

        expect(heading).toHaveClass(
            'text-2xl',
            'font-semibold',
            'text-gray-800',
            'mt-4'
        )

        const description = screen.getByText(
            'The page you are looking for does not exist.'
        )

        expect(description).toHaveClass(
            'text-gray-500',
            'mt-2'
        )

        const dashboardLink = screen.getByRole('link', {
            name: 'Back to Dashboard'
        })

        expect(dashboardLink).toHaveClass(
            'inline-block',
            'mt-6',
            'bg-indigo-600',
            'text-white',
            'px-5',
            'py-2',
            'rounded-lg'
        )

    })

})