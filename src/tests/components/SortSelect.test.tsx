import { render, screen, fireEvent, within } from '@testing-library/react'
import SortSelect from '../../components/SortSelect'

describe('SortSelect Component', () => {

    const mockOnSortByChange = jest.fn()
    const mockOnSortOrderChange = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
    })

    // Test Case 1
    test('should render sorting dropdowns correctly', () => {

        render(
            <SortSelect
                sortBy="name"
                sortOrder="asc"
                onSortByChange={mockOnSortByChange}
                onSortOrderChange={mockOnSortOrderChange}
            />
        )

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

        expect(
            screen.getAllByRole('combobox')
        ).toHaveLength(2)

    })

    // Test Case 2
    test('should display sorting labels', () => {

        render(
            <SortSelect
                sortBy="name"
                sortOrder="asc"
                onSortByChange={mockOnSortByChange}
                onSortOrderChange={mockOnSortOrderChange}
            />
        )

        expect(
            screen.getByText('Sort By')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Sort Order')
        ).toBeInTheDocument()

    })

    // Test Case 3
    test('should render all sorting options', () => {

        render(
            <SortSelect
                sortBy="name"
                sortOrder="asc"
                onSortByChange={mockOnSortByChange}
                onSortOrderChange={mockOnSortOrderChange}
            />
        )

        const sortByDropdown = screen.getByRole(
            'combobox',
            { name: 'Sort By' }
        )

        const sortOrderDropdown = screen.getByRole(
            'combobox',
            { name: 'Sort Order' }
        )

        expect(
            within(sortByDropdown).getByRole('option', {
                name: 'Name'
            })
        ).toBeInTheDocument()

        expect(
            within(sortByDropdown).getByRole('option', {
                name: 'Username'
            })
        ).toBeInTheDocument()

        expect(
            within(sortByDropdown).getByRole('option', {
                name: 'Email'
            })
        ).toBeInTheDocument()

        expect(
            within(sortByDropdown).getAllByRole('option')
        ).toHaveLength(3)

        expect(
            within(sortOrderDropdown).getByRole('option', {
                name: 'Ascending (A-Z)'
            })
        ).toBeInTheDocument()

        expect(
            within(sortOrderDropdown).getByRole('option', {
                name: 'Descending (Z-A)'
            })
        ).toBeInTheDocument()

        expect(
            within(sortOrderDropdown).getAllByRole('option')
        ).toHaveLength(2)

    })

    // Test Case 4
    test('should display currently selected sorting values', () => {

        render(
            <SortSelect
                sortBy="email"
                sortOrder="desc"
                onSortByChange={mockOnSortByChange}
                onSortOrderChange={mockOnSortOrderChange}
            />
        )

        expect(
            screen.getByRole('combobox', {
                name: 'Sort By'
            })
        ).toHaveValue('email')

        expect(
            screen.getByRole('combobox', {
                name: 'Sort Order'
            })
        ).toHaveValue('desc')

    })

    // Test Case 5
    test('should call onSortByChange when selecting a sorting option', () => {

        render(
            <SortSelect
                sortBy="name"
                sortOrder="asc"
                onSortByChange={mockOnSortByChange}
                onSortOrderChange={mockOnSortOrderChange}
            />
        )

        const sortByDropdown = screen.getByRole(
            'combobox',
            { name: 'Sort By' }
        )

        fireEvent.change(sortByDropdown, {
            target: {
                value: 'email'
            }
        })

        expect(
            mockOnSortByChange
        ).toHaveBeenCalledTimes(1)

        expect(
            mockOnSortByChange
        ).toHaveBeenCalledWith('email')

        expect(
            mockOnSortOrderChange
        ).not.toHaveBeenCalled()

    })

    // Test Case 6
    test('should handle ascending and descending sorting options', () => {

        const { rerender } = render(
            <SortSelect
                sortBy="name"
                sortOrder="asc"
                onSortByChange={mockOnSortByChange}
                onSortOrderChange={mockOnSortOrderChange}
            />
        )

        const sortOrderDropdown = screen.getByRole(
            'combobox',
            { name: 'Sort Order' }
        )

        expect(
            sortOrderDropdown
        ).toHaveValue('asc')

        // Change ascending to descending

        fireEvent.change(sortOrderDropdown, {
            target: {
                value: 'desc'
            }
        })

        expect(
            mockOnSortOrderChange
        ).toHaveBeenNthCalledWith(1, 'desc')

        // Update controlled component props

        rerender(
            <SortSelect
                sortBy="name"
                sortOrder="desc"
                onSortByChange={mockOnSortByChange}
                onSortOrderChange={mockOnSortOrderChange}
            />
        )

        expect(
            sortOrderDropdown
        ).toHaveValue('desc')

        // Change descending to ascending

        fireEvent.change(sortOrderDropdown, {
            target: {
                value: 'asc'
            }
        })

        expect(
            mockOnSortOrderChange
        ).toHaveBeenNthCalledWith(2, 'asc')

        expect(
            mockOnSortOrderChange
        ).toHaveBeenCalledTimes(2)

        rerender(
            <SortSelect
                sortBy="name"
                sortOrder="asc"
                onSortByChange={mockOnSortByChange}
                onSortOrderChange={mockOnSortOrderChange}
            />
        )

        expect(
            sortOrderDropdown
        ).toHaveValue('asc')

        expect(
            mockOnSortByChange
        ).not.toHaveBeenCalled()

    })

})