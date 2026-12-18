import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'favoriteUsers'

export function useFavorites() {

    const [favorites, setFavorites] = useState<number[]>(() => {

        try {

            const storedFavorites =
                localStorage.getItem(STORAGE_KEY)

            if (!storedFavorites) {
                return []
            }

            const parsed: unknown = JSON.parse(storedFavorites)

            if (
                Array.isArray(parsed) &&
                parsed.every(
                    (id: unknown) => typeof id === 'number'
                )
            ) {
                return parsed
            }

            return []

        } catch {
            return []
        }

    })

    // Save favorites in localStorage

    useEffect(() => {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(favorites)
            )

        } catch (error) {

            console.error(
                'Unable to save favorites',
                error
            )

        }

    }, [favorites])

    // Add or Remove Favorite

    const toggleFavorite = useCallback((userId: number) => {

        setFavorites((previousFavorites) => {

            if (previousFavorites.includes(userId)) {

                return previousFavorites.filter(
                    id => id !== userId
                )

            }

            return [...previousFavorites, userId]

        })

    }, [])

    // Check Favorite Status

    const isFavorite = useCallback((userId: number) => {

        return favorites.includes(userId)

    }, [favorites])

    return {
        favorites,
        toggleFavorite,
        isFavorite
    }
}