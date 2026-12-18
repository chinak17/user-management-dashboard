import { render, screen } from '@testing-library/react'
import LoadingSpinner from '../../components/LoadingSpinner'

describe('LoadingSpinner Component', () => {

    test('should render loading text', () => {

        render(<LoadingSpinner />)

        expect(
            screen.getByText('Loading...')
        ).toBeInTheDocument()

    })

    test('should render loading indicator', () => {

        render(<LoadingSpinner />)

        expect(
            screen.getByRole('status')
        ).toBeInTheDocument()

    })

    test('should have accessible loading label', () => {

        render(<LoadingSpinner />)

        expect(
            screen.getByRole('status', {
                name: 'Loading'
            })
        ).toBeInTheDocument()

    })

})