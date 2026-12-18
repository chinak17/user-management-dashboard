import {
    render,
    screen,
    within
} from '@testing-library/react'

import Footer from '../../components/Footer'

describe('Footer Component Testing', () => {

    // Test Case 1 - Footer rendering

    test('should render the footer component correctly', () => {

        render(<Footer />)

        expect(
            screen.getByRole('contentinfo')
        ).toBeInTheDocument()

    })

    // Test Case 2 - Dashboard name

    test('should display the dashboard name in the footer', () => {

        render(<Footer />)

        expect(
            screen.getByText(/User Management Dashboard/i)
        ).toBeInTheDocument()

    })

    // Test Case 3 - Copyright information

    test('should display the copyright symbol', () => {

        render(<Footer />)

        expect(
            screen.getByText(/©/)
        ).toBeInTheDocument()

    })

    // Test Case 4 - Dynamic current year

    test('should display the current year dynamically', () => {

        render(<Footer />)

        const currentYear = new Date().getFullYear()

        expect(
            screen.getByRole('contentinfo')
        ).toHaveTextContent(`© ${currentYear}`)

    })

    // Test Case 5 - Rights reserved message

    test('should display the all rights reserved message', () => {

        render(<Footer />)

        expect(
            screen.getByText(/All rights reserved/i)
        ).toBeInTheDocument()

    })

    // Test Case 6 - Footer styling

    test('should apply the correct footer CSS classes', () => {

        render(<Footer />)

        const footer = screen.getByRole('contentinfo')

        expect(footer).toHaveClass(
            'bg-white',
            'border-t',
            'border-gray-200',
            'p-5',
            'text-center'
        )

    })

    // Test Case 7 - Footer content structure

    test('should display the complete copyright text with correct styling inside the footer', () => {

        render(<Footer />)

        const footer = screen.getByRole('contentinfo')

        const currentYear = new Date().getFullYear()

        const copyrightText = within(footer).getByText(
            `© ${currentYear} User Management Dashboard. All rights reserved.`
        )

        expect(
            copyrightText
        ).toBeInTheDocument()

        expect(
            copyrightText
        ).toHaveClass(
            'text-sm',
            'text-gray-500'
        )

    })

})