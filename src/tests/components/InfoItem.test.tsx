import { render, screen } from '@testing-library/react'
import InfoItem from '../../components/InfoItem'

describe('InfoItem Component', () => {

    test('should render the label correctly', () => {

        render(
            <InfoItem
                label="Full Name"
                value="Ervin Howell"
            />
        )

        expect(
            screen.getByText('Full Name')
        ).toBeInTheDocument()

    })

    test('should render the value correctly', () => {

        render(
            <InfoItem
                label="Full Name"
                value="Ervin Howell"
            />
        )

        expect(
            screen.getByText('Ervin Howell')
        ).toBeInTheDocument()

    })

    test('should render different label and value', () => {

        render(
            <InfoItem
                label="Email"
                value="test@example.com"
            />
        )

        expect(
            screen.getByText('Email')
        ).toBeInTheDocument()

        expect(
            screen.getByText('test@example.com')
        ).toBeInTheDocument()

    })

})