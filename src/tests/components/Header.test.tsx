import {
    render,
    screen,
    within
} from '@testing-library/react'

import Header from '../../components/Header'

describe('Header Component Testing', () => {

    // Test Case 1 - Header rendering

    test('should render the header component correctly', () => {

        render(<Header />)

        expect(
            screen.getByRole('banner')
        ).toBeInTheDocument()

    })

    // Test Case 2 - Dashboard title

    test('should display the dashboard title', () => {

        render(<Header />)

        expect(
            screen.getByRole('heading', {
                name: 'User Management Dashboard',
                level: 1
            })
        ).toBeInTheDocument()

    })

    // Test Case 3 - Dashboard description

    test('should display the dashboard description', () => {

        render(<Header />)

        expect(
            screen.getByText(
                'Manage and explore user information'
            )
        ).toBeInTheDocument()

    })

    // Test Case 4 - Header styling

    test('should apply the correct header CSS classes', () => {

        render(<Header />)

        const header = screen.getByRole('banner')

        expect(header).toHaveClass(
            'bg-indigo-600',
            'text-white',
            'p-6',
            'shadow-md'
        )

    })

    // Test Case 5 - Title styling

    test('should apply the correct dashboard title CSS classes', () => {

        render(<Header />)

        const heading = screen.getByRole('heading', {
            name: 'User Management Dashboard',
            level: 1
        })

        expect(heading).toHaveClass(
            'text-2xl',
            'font-bold'
        )

    })

    // Test Case 6 - Header content structure

    test('should display the title and description inside the header', () => {

        render(<Header />)

        const header = screen.getByRole('banner')

        expect(
            within(header).getByRole('heading', {
                name: 'User Management Dashboard',
                level: 1
            })
        ).toBeInTheDocument()

        const description = within(header).getByText(
            'Manage and explore user information'
        )

        expect(description).toBeInTheDocument()

        expect(description).toHaveClass(
            'mt-1',
            'text-indigo-100'
        )

    })

})