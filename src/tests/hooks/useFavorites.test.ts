import { renderHook, act } from '@testing-library/react'
import { useFavorites } from '../../hooks/useFavorites'

const STORAGE_KEY = 'favoriteUsers'

describe('useFavorites Hook', () => {

    beforeEach(() => {
        localStorage.clear()
    })

    afterEach(() => {
        jest.restoreAllMocks()
        localStorage.clear()
    })

    // Test Case 1 - Initial favorites

    test('should return an empty favorites list initially', () => {

        const { result } = renderHook(() =>
            useFavorites()
        )

        expect(result.current.favorites).toEqual([])

    })

    // Test Case 2 - Add favorite

    test('should add a user to favorites', () => {

        const { result } = renderHook(() =>
            useFavorites()
        )

        act(() => {
            result.current.toggleFavorite(1)
        })

        expect(result.current.favorites).toEqual([1])

    })

    // Test Case 3 - Remove favorite

    test('should remove a user from favorites', () => {

        const { result } = renderHook(() =>
            useFavorites()
        )

        act(() => {
            result.current.toggleFavorite(1)
        })

        expect(result.current.favorites).toEqual([1])

        act(() => {
            result.current.toggleFavorite(1)
        })

        expect(result.current.favorites).toEqual([])

    })

    // Test Case 4 - Multiple favorites

    test('should add multiple users to favorites', () => {

        const { result } = renderHook(() =>
            useFavorites()
        )

        act(() => {
            result.current.toggleFavorite(1)
            result.current.toggleFavorite(2)
            result.current.toggleFavorite(3)
        })

        expect(
            result.current.favorites
        ).toEqual([1, 2, 3])

    })

    // Test Case 5 - Prevent duplicate favorites

    test('should toggle an existing favorite instead of adding a duplicate', () => {

        const { result } = renderHook(() =>
            useFavorites()
        )

        act(() => {
            result.current.toggleFavorite(1)
            result.current.toggleFavorite(2)
            result.current.toggleFavorite(1)
        })

        expect(result.current.favorites).toEqual([2])

    })

    // Test Case 6 - Check favorite status

    test('should return the correct favorite status', () => {

        const { result } = renderHook(() =>
            useFavorites()
        )

        expect(result.current.isFavorite(1)).toBe(false)

        act(() => {
            result.current.toggleFavorite(1)
        })

        expect(result.current.isFavorite(1)).toBe(true)

        expect(result.current.isFavorite(2)).toBe(false)

        act(() => {
            result.current.toggleFavorite(1)
        })

        expect(result.current.isFavorite(1)).toBe(false)

    })

    // Test Case 7 - Save favorites to localStorage

    test('should save favorites to localStorage', () => {

        const { result } = renderHook(() =>
            useFavorites()
        )

        act(() => {
            result.current.toggleFavorite(1)
            result.current.toggleFavorite(3)
        })

        expect(
            localStorage.getItem(STORAGE_KEY)
        ).toBe(JSON.stringify([1, 3]))

    })

    // Test Case 8 - Load existing favorites

    test('should load existing favorites from localStorage', () => {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([2, 4, 6])
        )

        const { result } = renderHook(() =>
            useFavorites()
        )

        expect(
            result.current.favorites
        ).toEqual([2, 4, 6])

        expect(result.current.isFavorite(4)).toBe(true)

    })

    // Test Case 9 - Update localStorage after removal

    test('should update localStorage when a favorite is removed', () => {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([1, 2, 3])
        )

        const { result } = renderHook(() =>
            useFavorites()
        )

        act(() => {
            result.current.toggleFavorite(2)
        })

        expect(
            result.current.favorites
        ).toEqual([1, 3])

        expect(
            localStorage.getItem(STORAGE_KEY)
        ).toBe(JSON.stringify([1, 3]))

    })

    // Test Case 10 - Invalid JSON

    test('should handle invalid JSON in localStorage', () => {

        localStorage.setItem(
            STORAGE_KEY,
            'invalid-json'
        )

        const { result } = renderHook(() =>
            useFavorites()
        )

        expect(result.current.favorites).toEqual([])

    })

    // Test Case 11 - Invalid data type

    test('should return an empty array when stored data is not an array', () => {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ id: 1 })
        )

        const { result } = renderHook(() =>
            useFavorites()
        )

        expect(result.current.favorites).toEqual([])

    })

    // Test Case 12 - Invalid array values

    test('should reject favorites containing non-numeric values', () => {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([1, '2', 3])
        )

        const { result } = renderHook(() =>
            useFavorites()
        )

        expect(result.current.favorites).toEqual([])

    })

    // Test Case 13 - localStorage read error

    test('should handle localStorage read errors', () => {

        jest.spyOn(Storage.prototype, 'getItem')
            .mockImplementation(() => {
                throw new Error('Storage read failed')
            })

        const { result } = renderHook(() =>
            useFavorites()
        )

        expect(result.current.favorites).toEqual([])

    })

    // Test Case 14 - localStorage write error

    test('should handle localStorage write errors', () => {

        const storageError = new Error(
            'Storage write failed'
        )

        jest.spyOn(Storage.prototype, 'setItem')
            .mockImplementation(() => {
                throw storageError
            })

        const consoleErrorSpy = jest
            .spyOn(console, 'error')
            .mockImplementation(() => {})

        const { result } = renderHook(() =>
            useFavorites()
        )

        act(() => {
            result.current.toggleFavorite(1)
        })

        expect(result.current.favorites).toEqual([1])

        expect(
            consoleErrorSpy
        ).toHaveBeenCalledWith(
            'Unable to save favorites',
            storageError
        )

    })

    // Test Case 15 - Persistence after remount

    test('should persist favorites after unmounting and remounting', () => {

        const { result, unmount } = renderHook(() =>
            useFavorites()
        )

        act(() => {
            result.current.toggleFavorite(5)
            result.current.toggleFavorite(7)
        })

        unmount()

        const { result: newResult } = renderHook(() =>
            useFavorites()
        )

        expect(
            newResult.current.favorites
        ).toEqual([5, 7])

    })

})