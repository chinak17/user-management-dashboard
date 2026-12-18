import {
    renderHook,
    act,
    waitFor
} from '@testing-library/react'

import { useUsers } from '../../hooks/useUsers'
import { fetchUsers } from '../../api/userApi'
import type { User } from '../../types/user'

// Mock API service

jest.mock('../../api/userApi', () => ({
    fetchUsers: jest.fn()
}))

const mockFetchUsers = fetchUsers as jest.MockedFunction<
    typeof fetchUsers
>

// Mock user data

const mockUsers: User[] = [
    {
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
    },
    {
        id: 2,
        name: 'David Smith',
        username: 'david',
        email: 'david@example.com',
        phone: '9876543210',
        website: 'david.com',
        address: {
            street: 'Park Street',
            suite: 'Suite 202',
            city: 'Trivandrum',
            zipcode: '695001',
            geo: {
                lat: '8.5241',
                lng: '76.9366'
            }
        },
        company: {
            name: 'XYZ Solutions',
            catchPhrase: 'Digital Innovation',
            bs: 'IT Services'
        }
    }
]

describe('useUsers Hook', () => {

    beforeEach(() => {
        jest.resetAllMocks()

        mockFetchUsers.mockResolvedValue(mockUsers)
    })

    // Test Case 1 - Initial loading state

    test('should return the correct initial loading state', async () => {

        const { result } = renderHook(() =>
            useUsers()
        )

        expect(result.current.loading).toBe(true)

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
        })

    })

    // Test Case 2 - Initial users and error

    test('should return an empty users array and null error initially', async () => {

        const { result } = renderHook(() =>
            useUsers()
        )

        expect(result.current.users).toEqual([])
        expect(result.current.error).toBeNull()

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
        })

    })

    // Test Case 3 - API call

    test('should call fetchUsers with an AbortSignal', async () => {

        const { result } = renderHook(() =>
            useUsers()
        )

        expect(
            mockFetchUsers
        ).toHaveBeenCalledTimes(1)

        expect(
            mockFetchUsers
        ).toHaveBeenCalledWith(
            expect.any(AbortSignal)
        )

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
        })

    })

    // Test Case 4 - Successful API response

    test('should fetch users successfully', async () => {

        const { result } = renderHook(() =>
            useUsers()
        )

        await waitFor(() => {

            expect(
                result.current.users
            ).toEqual(mockUsers)

        })

        expect(result.current.users).toHaveLength(2)
        expect(result.current.error).toBeNull()

    })

    // Test Case 5 - Loading after success

    test('should set loading to false after successful fetching', async () => {

        const { result } = renderHook(() =>
            useUsers()
        )

        await waitFor(() => {

            expect(
                result.current.loading
            ).toBe(false)

        })

        expect(result.current.error).toBeNull()

    })

    // Test Case 6 - Empty API response

    test('should handle an empty API response', async () => {

        mockFetchUsers.mockResolvedValue([])

        const { result } = renderHook(() =>
            useUsers()
        )

        await waitFor(() => {

            expect(
                result.current.loading
            ).toBe(false)

        })

        expect(result.current.users).toEqual([])
        expect(result.current.error).toBeNull()

    })

    // Test Case 7 - API error

    test('should handle API errors correctly', async () => {

        mockFetchUsers.mockRejectedValue(
            new Error('Failed to fetch users')
        )

        const { result } = renderHook(() =>
            useUsers()
        )

        await waitFor(() => {

            expect(
                result.current.error
            ).toBe('Failed to fetch users')

        })

        expect(result.current.users).toEqual([])
        expect(result.current.loading).toBe(false)

    })

    // Test Case 8 - Unknown error

    test('should handle errors that are not Error objects', async () => {

        mockFetchUsers.mockRejectedValue(
            'Unknown API error'
        )

        const { result } = renderHook(() =>
            useUsers()
        )

        await waitFor(() => {

            expect(
                result.current.error
            ).toBe('Something went wrong')

        })

        expect(result.current.loading).toBe(false)

    })

    // Test Case 9 - Loading after failure

    test('should set loading to false after an API failure', async () => {

        mockFetchUsers.mockRejectedValue(
            new Error('Network error')
        )

        const { result } = renderHook(() =>
            useUsers()
        )

        await waitFor(() => {

            expect(
                result.current.loading
            ).toBe(false)

        })

        expect(
            result.current.error
        ).toBe('Network error')

    })

    // Test Case 10 - Retry functionality

    test('should fetch users again when retry is called', async () => {

        const { result } = renderHook(() =>
            useUsers()
        )

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
        })

        expect(
            mockFetchUsers
        ).toHaveBeenCalledTimes(1)

        act(() => {
            result.current.retry()
        })

        await waitFor(() => {

            expect(
                mockFetchUsers
            ).toHaveBeenCalledTimes(2)

            expect(
                result.current.loading
            ).toBe(false)

        })

    })

    // Test Case 11 - Retry after API failure

    test('should successfully fetch users after retrying a failed request', async () => {

        mockFetchUsers
            .mockRejectedValueOnce(
                new Error('Network error')
            )
            .mockResolvedValueOnce(mockUsers)

        const { result } = renderHook(() =>
            useUsers()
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

        await waitFor(() => {

            expect(
                result.current.users
            ).toEqual(mockUsers)

            expect(
                result.current.loading
            ).toBe(false)

        })

        expect(result.current.error).toBeNull()

        expect(
            mockFetchUsers
        ).toHaveBeenCalledTimes(2)

    })

    // Test Case 12 - Abort request on unmount

    test('should abort the API request when the hook unmounts', () => {

        mockFetchUsers.mockImplementation(
            () => new Promise<User[]>(() => {})
        )

        const { unmount } = renderHook(() =>
            useUsers()
        )

        const signal =
            mockFetchUsers.mock.calls[0][0] as AbortSignal

        expect(signal.aborted).toBe(false)

        unmount()

        expect(signal.aborted).toBe(true)

    })

    // Test Case 13 - Abort previous request on retry

    test('should abort the previous request when retry is called', () => {

        mockFetchUsers.mockImplementation(
            () => new Promise<User[]>(() => {})
        )

        const { result, unmount } = renderHook(() =>
            useUsers()
        )

        const firstSignal =
            mockFetchUsers.mock.calls[0][0] as AbortSignal

        expect(firstSignal.aborted).toBe(false)

        act(() => {
            result.current.retry()
        })

        expect(firstSignal.aborted).toBe(true)

        expect(
            mockFetchUsers
        ).toHaveBeenCalledTimes(2)

        const secondSignal =
            mockFetchUsers.mock.calls[1][0] as AbortSignal

        expect(secondSignal.aborted).toBe(false)

        unmount()

        expect(secondSignal.aborted).toBe(true)

    })

})