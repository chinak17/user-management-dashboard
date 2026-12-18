import { render, screen, fireEvent } from '@testing-library/react'
import SearchInput from '../../components/SearchInput'

const mockOnChange = jest.fn()

function renderSearchInput(value = '') {

    return render(
        <SearchInput
            value={value}
            onChange={mockOnChange}
        />
    )

}

describe('SearchInput Component', () => {

    beforeEach(() => {
        jest.clearAllMocks()
    })

    // Test Case 1 - Render search input

    test('should render search input correctly', () => {

        renderSearchInput()

        const searchInput = screen.getByPlaceholderText(
            'Search by name, username or email...'
        )

        expect(searchInput).toBeInTheDocument()

    })

    // Test Case 2 - Verify placeholder

    test('should display correct placeholder text', () => {

        renderSearchInput()

        const searchInput = screen.getByPlaceholderText(
            'Search by name, username or email...'
        )

        expect(searchInput).toHaveAttribute(
            'placeholder',
            'Search by name, username or email...'
        )

    })

    // Test Case 3 - Verify current search value

    test('should display current search value', () => {

        renderSearchInput('Leanne')

        const searchInput = screen.getByPlaceholderText(
            'Search by name, username or email...'
        )

        expect(searchInput).toHaveValue('Leanne')

    })

    // Test Case 4 - Verify onChange callback

    test('should call onChange when typing', () => {

        renderSearchInput()

        const searchInput = screen.getByPlaceholderText(
            'Search by name, username or email...'
        )

        fireEvent.change(searchInput, {
            target: {
                value: 'Ervin'
            }
        })

        expect(mockOnChange).toHaveBeenCalledTimes(1)

        expect(mockOnChange).toHaveBeenCalledWith(
            'Ervin'
        )

    })

    // Test Case 5 - Verify clear button

    test('should display clear button when search is not empty', () => {

        renderSearchInput('Leanne')

        const clearButton = screen.getByRole('button', {
            name: /clear search/i
        })

        expect(clearButton).toBeInTheDocument()

    })

    // Test Case 6 - Clear search value

    test('should clear search value when clear button is clicked', () => {

        renderSearchInput('Leanne')

        const clearButton = screen.getByRole('button', {
            name: /clear search/i
        })

        fireEvent.click(clearButton)

        expect(mockOnChange).toHaveBeenCalledTimes(1)

        expect(mockOnChange).toHaveBeenCalledWith('')

    })

})