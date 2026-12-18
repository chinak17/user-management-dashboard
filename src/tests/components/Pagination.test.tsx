import { render, screen, fireEvent } from '@testing-library/react'
import Pagination from '../../components/Pagination'

describe('Pagination Component', () => {

    const mockOnPageChange = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
    })

    function renderPagination(
        currentPage = 1,
        totalPages = 3
    ) {
        return render(
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={mockOnPageChange}
            />
        )
    }

    // Test Case 1 - Component rendering

    test('should render pagination component correctly', () => {

        renderPagination()

        expect(
            screen.getByRole('navigation', {
                name: 'User pagination'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('button', {
                name: 'Previous'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('button', {
                name: 'Next'
            })
        ).toBeInTheDocument()

    })

    // Test Case 2 - Page number buttons

    test('should display all page number buttons', () => {

        renderPagination()

        expect(
            screen.getByRole('button', {
                name: 'Page 1'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('button', {
                name: 'Page 2'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('button', {
                name: 'Page 3'
            })
        ).toBeInTheDocument()

    })

    // Test Case 3 - Current page highlight

    test('should highlight the current page', () => {

        renderPagination(2, 3)

        const currentPageButton = screen.getByRole(
            'button',
            { name: 'Page 2' }
        )

        expect(
            currentPageButton
        ).toHaveAttribute('aria-current', 'page')

        expect(
            currentPageButton
        ).toHaveClass('bg-indigo-600')

        expect(
            screen.getByRole('button', {
                name: 'Page 1'
            })
        ).not.toHaveAttribute('aria-current')

    })

    // Test Case 4 - Previous button disabled

    test('should disable Previous button on the first page', () => {

        renderPagination(1, 3)

        expect(
            screen.getByRole('button', {
                name: 'Previous'
            })
        ).toBeDisabled()

        expect(
            screen.getByRole('button', {
                name: 'Next'
            })
        ).toBeEnabled()

    })

    // Test Case 5 - Next button disabled

    test('should disable Next button on the last page', () => {

        renderPagination(3, 3)

        expect(
            screen.getByRole('button', {
                name: 'Next'
            })
        ).toBeDisabled()

        expect(
            screen.getByRole('button', {
                name: 'Previous'
            })
        ).toBeEnabled()

    })

    // Test Case 6 - Page number click

    test('should call onPageChange when clicking a page number', () => {

        renderPagination(1, 3)

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Page 3'
            })
        )

        expect(
            mockOnPageChange
        ).toHaveBeenCalledTimes(1)

        expect(
            mockOnPageChange
        ).toHaveBeenCalledWith(3)

    })

    // Test Case 7 - Next button click

    test('should navigate to the next page when clicking Next', () => {

        renderPagination(1, 3)

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Next'
            })
        )

        expect(
            mockOnPageChange
        ).toHaveBeenCalledTimes(1)

        expect(
            mockOnPageChange
        ).toHaveBeenCalledWith(2)

    })

    // Test Case 8 - Previous button click

    test('should navigate to the previous page when clicking Previous', () => {

        renderPagination(3, 3)

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Previous'
            })
        )

        expect(
            mockOnPageChange
        ).toHaveBeenCalledTimes(1)

        expect(
            mockOnPageChange
        ).toHaveBeenCalledWith(2)

    })

    // Test Case 9 - Page indicator

    test('should display the correct page indicator', () => {

        renderPagination(2, 3)

        expect(
            screen.getByText('Page 2 of 3')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Page 2 of 3')
        ).toHaveAttribute('aria-live', 'polite')

    })

    // Test Case 10 - Single page

    test('should not render pagination when there is only one page', () => {

        const { container } = renderPagination(1, 1)

        expect(container).toBeEmptyDOMElement()

    })

    // Test Case 11 - Zero pages

    test('should not render pagination when there are no pages', () => {

        const { container } = renderPagination(1, 0)

        expect(container).toBeEmptyDOMElement()

    })

})