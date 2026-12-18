import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import UserCard from '../../components/UserCard'
import type { User } from '../../types/user'

const mockUser: User = {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',

    address: {
        street: 'Kulas Light',
        suite: 'Apt. 556',
        city: 'Gwenborough',
        zipcode: '92998-3874',

        geo: {
            lat: '-37.3159',
            lng: '81.1496'
        }
    },

    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',

    company: {
        name: 'Romaguera-Crona',
        catchPhrase: 'Multi-layered client-server neural-net',
        bs: 'harness real-time e-markets'
    }
}

const mockToggleFavorite = jest.fn()

function renderUserCard(isFavorite = false) {

    return render(
        <MemoryRouter>
            <UserCard
                user={mockUser}
                isFavorite={isFavorite}
                onToggleFavorite={mockToggleFavorite}
            />
        </MemoryRouter>
    )

}

describe('UserCard Component', () => {

    beforeEach(() => {
        jest.clearAllMocks()
    })

    // Test Case 1 - Name and username

    test('should render user name and username', () => {

        renderUserCard()

        expect(
            screen.getByText('Leanne Graham')
        ).toBeInTheDocument()

        expect(
            screen.getByText('@Bret')
        ).toBeInTheDocument()

    })

    // Test Case 2 - Contact information

    test('should render user contact information', () => {

        renderUserCard()

        expect(
            screen.getByText(mockUser.email)
        ).toBeInTheDocument()

        expect(
            screen.getByText(mockUser.phone)
        ).toBeInTheDocument()

        expect(
            screen.getByText(mockUser.website)
        ).toBeInTheDocument()

    })

    // Test Case 3 - Company and city

    test('should render company name and city', () => {

        renderUserCard()

        expect(
            screen.getByText(mockUser.company.name)
        ).toBeInTheDocument()

        expect(
            screen.getByText(mockUser.address.city)
        ).toBeInTheDocument()

    })

    // Test Case 4 - Favorite button click

    test('should call favorite function when clicked', () => {

        renderUserCard()

        const favoriteButton = screen.getByRole('button', {
            name: `Favorite ${mockUser.name}`
        })

        expect(favoriteButton).toHaveAttribute(
            'aria-pressed',
            'false'
        )

        fireEvent.click(favoriteButton)

        expect(
            mockToggleFavorite
        ).toHaveBeenCalledTimes(1)

        expect(
            mockToggleFavorite
        ).toHaveBeenCalledWith(mockUser.id)

    })

    // Test Case 5 - Selected favorite state

    test('should display selected favorite button', () => {

        renderUserCard(true)

        const favoriteButton = screen.getByRole('button', {
            name: `Favorite ${mockUser.name}`
        })

        expect(
            favoriteButton
        ).toBeInTheDocument()

        expect(favoriteButton).toHaveAttribute(
            'aria-pressed',
            'true'
        )

        expect(favoriteButton).toHaveAttribute(
            'title',
            'Remove from favorites'
        )

    })

    // Test Case 6 - View Details navigation

    test('should render correct user details link', () => {

        renderUserCard()

        const detailsLink = screen.getByRole('link', {
            name: 'View Details'
        })

        expect(detailsLink).toBeInTheDocument()

        expect(detailsLink).toHaveAttribute(
            'href',
            `/users/${mockUser.id}`
        )

    })

})