import { render, screen, fireEvent } from '@testing-library/react'
import FilterSelect from '../../components/FilterSelect'

const mockOnChange = jest.fn()

const mockOptions = [
    'Gwenborough',
    'Wisokyburgh',
    'McKenziehaven',
    'Bartholomebury'
]

function renderFilterSelect(value = '') {

    return render(
        <FilterSelect
            label="Filter by City"
            value={value}
            options={mockOptions}
            placeholder="All Cities"
            onChange={mockOnChange}
        />
    )

}

describe('FilterSelect Component', () => {

    beforeEach(() => {
        jest.clearAllMocks()
    })

    // Test Case 1 - Render dropdown

    test('should render filter dropdown correctly', () => {

        renderFilterSelect()

        const dropdown = screen.getByRole('combobox')

        expect(dropdown).toBeInTheDocument()

    })

    // Test Case 2 - Verify filter label

    test('should display filter label', () => {

        renderFilterSelect()

        expect(
            screen.getByText('Filter by City')
        ).toBeInTheDocument()

        expect(
            screen.getByRole('combobox', {
                name: 'Filter by City'
            })
        ).toBeInTheDocument()

    })

    // Test Case 3 - Verify default option

    test('should display default option', () => {

        renderFilterSelect()

        const defaultOption = screen.getByRole('option', {
            name: 'All Cities'
        })

        expect(defaultOption).toBeInTheDocument()

        expect(defaultOption).toHaveValue('')

        expect(
            screen.getByRole('combobox')
        ).toHaveValue('')

    })

    // Test Case 4 - Verify all dropdown options

    test('should render all dropdown options', () => {

        renderFilterSelect()

        mockOptions.forEach((option) => {

            expect(
                screen.getByRole('option', {
                    name: option
                })
            ).toBeInTheDocument()

        })

        expect(
            screen.getAllByRole('option')
        ).toHaveLength(mockOptions.length + 1)

    })

    // Test Case 5 - Verify selected value

    test('should display currently selected value', () => {

        renderFilterSelect('Gwenborough')

        const dropdown = screen.getByRole('combobox')

        expect(dropdown).toHaveValue('Gwenborough')

    })

    // Test Case 6 - Verify onChange callback

    test('should call onChange when selecting an option', () => {

        renderFilterSelect()

        const dropdown = screen.getByRole('combobox')

        fireEvent.change(dropdown, {
            target: {
                value: 'Wisokyburgh'
            }
        })

        expect(
            mockOnChange
        ).toHaveBeenCalledTimes(1)

        expect(
            mockOnChange
        ).toHaveBeenCalledWith('Wisokyburgh')

    })

})