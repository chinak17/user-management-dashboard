import {
    renderHook,
    act,
    waitFor
} from '@testing-library/react'

import { useUserDetails } from '../../hooks/useUserDetails'
import { fetchUserById } from '../../api/userApi'
import type { User } from '../../types/user'

// Mock API service

jest.mock('../../api/userApi', () => ({
    fetchUserById: jest.fn()
}))

const mockFetchUserById =
    fetchUserById as jest.MockedFunction<
        typeof fetchUserById
    >

// Mock user data

const mockUser: User = {
    id: 1,
    name: 'John Doe',
    username: 'john',
    email: 'john@example.com',
    phone: '1234567890',
    website: 'john.com',
    address: {
        street: 'Main Street',
        suite: 'Suite 101',
        city: 'Kochi',
        zipcode: '682001',
        geo: {
            lat: '9.9312',
            lng: '76.2673'
        }
    },
    company: {
        name: 'ABC Technologies',
        catchPhrase: 'Innovative Solutions',
        bs: 'Software Development'
    }
}

const mockSecondUser: User = {
    ...mockUser,
    id: 2,
    name: 'David Smith',
    username: 'david',
    email: 'david@example.com'
}

describe('useUserDetails Hook', () => {

    beforeEach(() => {

        jest.resetAllMocks()

        mockFetchUserById.mockResolvedValue(mockUser)

    })

    // Test Case 1 - Initial loading state

    test('should return the correct initial loading state', async () => {

        const { result } = renderHook(() =>
            useUserDetails('1')
        )

        expect(result.current.loading).toBe(true)

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
        })

    })

    // Test Case 2 - Initial user and error state

    test('should return null user and null error initially', async () => {

        const { result } = renderHook(() =>
            useUserDetails('1')
        )

        expect(result.current.user).toBeNull()
        expect(result.current.error).toBeNull()

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
        })

    })

    // Test Case 3 - Correct API parameters

    test('should call fetchUserById with the correct user ID and AbortSignal', async () => {

        const { result } = renderHook(() =>
            useUserDetails('1')
        )

        expect(
            mockFetchUserById
        ).toHaveBeenCalledTimes(1)

        expect(
            mockFetchUserById
        ).toHaveBeenCalledWith(
            '1',
            expect.any(AbortSignal)
        )

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
        })

    })

    // Test Case 4 - Successful API response

    test('should fetch user details successfully', async () => {

        const { result } = renderHook(() =>
            useUserDetails('1')
        )

        await waitFor(() => {

            expect(
                result.current.user
            ).toEqual(mockUser)

        })

        expect(result.current.user?.name).toBe('John Doe')
        expect(result.current.error).toBeNull()

    })

    // Test Case 5 - Loading after success

    test('should set loading to false after successful fetching', async () => {

        const { result } = renderHook(() =>
            useUserDetails('1')
        )

        await waitFor(() => {

            expect(
                result.current.loading
            ).toBe(false)

        })

        expect(result.current.user).toEqual(mockUser)
        expect(result.current.error).toBeNull()

    })

    // Test Case 6 - API error

    test('should handle API errors correctly', async () => {

        mockFetchUserById.mockRejectedValue(
            new Error('Failed to fetch user details')
        )

        const { result } = renderHook(() =>
            useUserDetails('1')
        )

        await waitFor(() => {

            expect(
                result.current.error
            ).toBe('Failed to fetch user details')

        })

        expect(result.current.user).toBeNull()
        expect(result.current.loading).toBe(false)

    })

    // Test Case 7 - Invalid user IDs

    test('should reject invalid user IDs without calling the API', () => {

        const invalidIds = [
            'abc',
            '0',
            '-1',
            '1.5',
            '01',
            '1abc',
            ' '
        ]

        invalidIds.forEach((id) => {

            const { result, unmount } = renderHook(() =>
                useUserDetails(id)
            )

            expect(
                result.current.error
            ).toBe('Invalid user ID')

            expect(result.current.user).toBeNull()
            expect(result.current.loading).toBe(false)

            unmount()

        })

        expect(
            mockFetchUserById
        ).not.toHaveBeenCalled()

    })

    // Test Case 8 - Missing user ID

    test('should handle an undefined user ID', () => {

        const { result } = renderHook(() =>
            useUserDetails(undefined)
        )

        expect(
            result.current.error
        ).toBe('Invalid user ID')

        expect(result.current.user).toBeNull()
        expect(result.current.loading).toBe(false)

        expect(
            mockFetchUserById
        ).not.toHaveBeenCalled()

    })

    // Test Case 9 - Empty user ID

    test('should handle an empty user ID', () => {

        const { result } = renderHook(() =>
            useUserDetails('')
        )

        expect(
            result.current.error
        ).toBe('Invalid user ID')

        expect(result.current.user).toBeNull()
        expect(result.current.loading).toBe(false)

        expect(
            mockFetchUserById
        ).not.toHaveBeenCalled()

    })

    // Test Case 10 - Unknown error

    test('should handle errors that are not Error objects', async () => {

        mockFetchUserById.mockRejectedValue(
            'Unknown API error'
        )

        const { result } = renderHook(() =>
            useUserDetails('1')
        )

        await waitFor(() => {

            expect(
                result.current.error
            ).toBe('Something went wrong')

        })

        expect(result.current.loading).toBe(false)
        expect(result.current.user).toBeNull()

    })

    // Test Case 11 - Retry functionality

    test('should fetch user details again when retry is called', async () => {

        const { result } = renderHook(() =>
            useUserDetails('1')
        )

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
        })

        expect(
            mockFetchUserById
        ).toHaveBeenCalledTimes(1)

        act(() => {
            result.current.retry()
        })

        await waitFor(() => {

            expect(
                mockFetchUserById
            ).toHaveBeenCalledTimes(2)

            expect(
                result.current.loading
            ).toBe(false)

        })

        expect(result.current.user).toEqual(mockUser)

    })

    // Test Case 12 - Retry after failure

    test('should successfully fetch user details after retrying a failed request', async () => {

        mockFetchUserById
            .mockRejectedValueOnce(
                new Error('Network error')
            )
            .mockResolvedValueOnce(mockUser)

        const { result } = renderHook(() =>
            useUserDetails('1')
        )

        await waitFor(() => {

            expect(
                result.current.error
            ).toBe('Network error')

        })

        act(() => {
            result.current.retry()
        })

        expect(result.current.loading).toBe(true)
        expect(result.current.error).toBeNull()
        expect(result.current.user).toBeNull()

        await waitFor(() => {

            expect(
                result.current.user
            ).toEqual(mockUser)

            expect(
                result.current.loading
            ).toBe(false)

        })

        expect(result.current.error).toBeNull()

        expect(
            mockFetchUserById
        ).toHaveBeenCalledTimes(2)

    })

    // Test Case 13 - User ID change

    test('should fetch new user details when the user ID changes', async () => {

        mockFetchUserById
            .mockResolvedValueOnce(mockUser)
            .mockResolvedValueOnce(mockSecondUser)

        const { result, rerender } = renderHook(
            ({ id }) => useUserDetails(id),
            {
                initialProps: {
                    id: '1'
                }
            }
        )

        await waitFor(() => {

            expect(
                result.current.user
            ).toEqual(mockUser)

        })

        rerender({
            id: '2'
        })

        expect(result.current.loading).toBe(true)
        expect(result.current.user).toBeNull()

        await waitFor(() => {

            expect(
                result.current.user
            ).toEqual(mockSecondUser)

            expect(
                result.current.loading
            ).toBe(false)

        })

        expect(
            mockFetchUserById
        ).toHaveBeenNthCalledWith(
            2,
            '2',
            expect.any(AbortSignal)
        )

    })

    // Test Case 14 - Abort request on unmount

    test('should abort the API request when the hook unmounts', () => {

        mockFetchUserById.mockImplementation(
            () => new Promise<User>(() => {})
        )

        const { unmount } = renderHook(() =>
            useUserDetails('1')
        )

        const signal =
            mockFetchUserById.mock.calls[0][1] as AbortSignal

        expect(signal.aborted).toBe(false)

        unmount()

        expect(signal.aborted).toBe(true)

    })

    // Test Case 15 - Abort request when user ID changes

    test('should abort the previous request when the user ID changes', () => {

        mockFetchUserById.mockImplementation(
            () => new Promise<User>(() => {})
        )

        const { rerender, unmount } = renderHook(
            ({ id }) => useUserDetails(id),
            {
                initialProps: {
                    id: '1'
                }
            }
        )

        const firstSignal =
            mockFetchUserById.mock.calls[0][1] as AbortSignal

        expect(firstSignal.aborted).toBe(false)

        rerender({
            id: '2'
        })

        expect(firstSignal.aborted).toBe(true)

        expect(
            mockFetchUserById
        ).toHaveBeenCalledTimes(2)

        const secondSignal =
            mockFetchUserById.mock.calls[1][1] as AbortSignal

        expect(secondSignal.aborted).toBe(false)

        unmount()

        expect(secondSignal.aborted).toBe(true)

    })

    // Test Case 16 - Abort previous request on retry

    test('should abort the previous request when retry is called', () => {

        mockFetchUserById.mockImplementation(
            () => new Promise<User>(() => {})
        )

        const { result, unmount } = renderHook(() =>
            useUserDetails('1')
        )

        const firstSignal =
            mockFetchUserById.mock.calls[0][1] as AbortSignal

        act(() => {
            result.current.retry()
        })

        expect(firstSignal.aborted).toBe(true)

        expect(
            mockFetchUserById
        ).toHaveBeenCalledTimes(2)

        const secondSignal =
            mockFetchUserById.mock.calls[1][1] as AbortSignal

        expect(secondSignal.aborted).toBe(false)

        unmount()

        expect(secondSignal.aborted).toBe(true)

    })

    // Test Case 17 - Ignore outdated API response

    test('should ignore the previous API response after the user ID changes', async () => {

        let resolveFirstRequest!: (user: User) => void

        const firstRequest = new Promise<User>((resolve) => {
            resolveFirstRequest = resolve
        })

        mockFetchUserById
            .mockReturnValueOnce(firstRequest)
            .mockResolvedValueOnce(mockSecondUser)

        const { result, rerender } = renderHook(
            ({ id }) => useUserDetails(id),
            {
                initialProps: {
                    id: '1'
                }
            }
        )

        rerender({
            id: '2'
        })

        await waitFor(() => {

            expect(
                result.current.user
            ).toEqual(mockSecondUser)

        })

        await act(async () => {
            resolveFirstRequest(mockUser)
            await firstRequest
        })

        expect(
            result.current.user
        ).toEqual(mockSecondUser)

        expect(result.current.loading).toBe(false)
        expect(result.current.error).toBeNull()

    })

})