import {
    fetchUsers,
    fetchUserById
} from '../../api/userApi'

import type { User } from '../../types/user'

const API_URL =
    'https://jsonplaceholder.typicode.com/users'

// Mock fetch function

const mockFetch = jest.fn()

const originalFetch = globalThis.fetch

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

const mockUsers: User[] = [
    mockUser,
    mockSecondUser
]

// Helper function to create mock API responses

function createMockResponse(
    data: unknown,
    status = 200
) {

    return {
        ok: status >= 200 && status < 300,
        status,
        json: jest.fn().mockResolvedValue(data)
    }

}

beforeAll(() => {
    globalThis.fetch = mockFetch
})

beforeEach(() => {
    mockFetch.mockReset()
})

afterAll(() => {
    globalThis.fetch = originalFetch
})

describe('User API Service', () => {

    describe('fetchUsers', () => {

        // Test Case 1 - Successful API response

        test('should fetch all users successfully', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse(mockUsers)
            )

            const result = await fetchUsers()

            expect(result).toEqual(mockUsers)
            expect(result).toHaveLength(2)

        })

        // Test Case 2 - Correct API URL

        test('should call the correct users API URL', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse(mockUsers)
            )

            await fetchUsers()

            expect(
                mockFetch
            ).toHaveBeenCalledTimes(1)

            expect(
                mockFetch
            ).toHaveBeenCalledWith(
                API_URL,
                { signal: undefined }
            )

        })

        // Test Case 3 - Empty response

        test('should handle an empty users response', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse([])
            )

            const result = await fetchUsers()

            expect(result).toEqual([])
            expect(result).toHaveLength(0)

        })

        // Test Case 4 - HTTP error

        test('should throw an error when the API response is unsuccessful', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse(null, 500)
            )

            await expect(
                fetchUsers()
            ).rejects.toThrow(
                'Failed to fetch users'
            )

        })

        // Test Case 5 - Network error

        test('should handle network errors', async () => {

            mockFetch.mockRejectedValue(
                new Error('Network error')
            )

            await expect(
                fetchUsers()
            ).rejects.toThrow('Network error')

        })

        // Test Case 6 - AbortSignal

        test('should pass AbortSignal to the fetch request', async () => {

            const controller = new AbortController()

            mockFetch.mockResolvedValue(
                createMockResponse(mockUsers)
            )

            await fetchUsers(controller.signal)

            expect(
                mockFetch
            ).toHaveBeenCalledWith(
                API_URL,
                {
                    signal: controller.signal
                }
            )

        })

        // Test Case 7 - Request cancellation

        test('should propagate an aborted request error', async () => {

            const controller = new AbortController()

            const abortError = new DOMException(
                'The operation was aborted',
                'AbortError'
            )

            mockFetch.mockImplementation(
                (
                    _url: string,
                    options: RequestInit
                ) => {

                    return new Promise((_resolve, reject) => {

                        options.signal?.addEventListener(
                            'abort',
                            () => reject(abortError),
                            { once: true }
                        )

                    })

                }
            )

            const request = fetchUsers(controller.signal)

            const assertion = expect(
                request
            ).rejects.toMatchObject({
                name: 'AbortError'
            })

            controller.abort()

            await assertion

        })

        // Test Case 8 - Invalid JSON response

        test('should handle invalid JSON responses', async () => {

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: jest.fn().mockRejectedValue(
                    new SyntaxError('Invalid JSON')
                )
            })

            await expect(
                fetchUsers()
            ).rejects.toThrow('Invalid JSON')

        })

    })

    describe('fetchUserById', () => {

        // Test Case 9 - Successful user details response

        test('should fetch individual user details successfully', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse(mockUser)
            )

            const result = await fetchUserById('1')

            expect(result).toEqual(mockUser)
            expect(result.id).toBe(1)
            expect(result.name).toBe('John Doe')

        })

        // Test Case 10 - Correct API URL

        test('should call the correct user details API URL', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse(mockUser)
            )

            await fetchUserById('1')

            expect(
                mockFetch
            ).toHaveBeenCalledTimes(1)

            expect(
                mockFetch
            ).toHaveBeenCalledWith(
                `${API_URL}/1`,
                { signal: undefined }
            )

        })

        // Test Case 11 - Different user ID

        test('should fetch details using the specified user ID', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse(mockSecondUser)
            )

            const result = await fetchUserById('2')

            expect(
                mockFetch
            ).toHaveBeenCalledWith(
                `${API_URL}/2`,
                { signal: undefined }
            )

            expect(result.id).toBe(2)
            expect(result.name).toBe('David Smith')

        })

        // Test Case 12 - User not found

        test('should throw User not found error for a 404 response', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse(null, 404)
            )

            await expect(
                fetchUserById('999')
            ).rejects.toThrow('User not found')

        })

        // Test Case 13 - Server error

        test('should handle a 500 server error', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse(null, 500)
            )

            await expect(
                fetchUserById('1')
            ).rejects.toThrow(
                'Failed to fetch user details'
            )

        })

        // Test Case 14 - Other HTTP errors

        test('should handle other unsuccessful HTTP responses', async () => {

            mockFetch.mockResolvedValue(
                createMockResponse(null, 403)
            )

            await expect(
                fetchUserById('1')
            ).rejects.toThrow(
                'Failed to fetch user details'
            )

        })

        // Test Case 15 - Network error

        test('should handle network errors when fetching user details', async () => {

            mockFetch.mockRejectedValue(
                new Error('Network error')
            )

            await expect(
                fetchUserById('1')
            ).rejects.toThrow('Network error')

        })

        // Test Case 16 - AbortSignal

        test('should pass AbortSignal when fetching user details', async () => {

            const controller = new AbortController()

            mockFetch.mockResolvedValue(
                createMockResponse(mockUser)
            )

            await fetchUserById(
                '1',
                controller.signal
            )

            expect(
                mockFetch
            ).toHaveBeenCalledWith(
                `${API_URL}/1`,
                {
                    signal: controller.signal
                }
            )

        })

        // Test Case 17 - Request cancellation

        test('should propagate an aborted user details request error', async () => {

            const controller = new AbortController()

            const abortError = new DOMException(
                'The operation was aborted',
                'AbortError'
            )

            mockFetch.mockImplementation(
                (
                    _url: string,
                    options: RequestInit
                ) => {

                    return new Promise((_resolve, reject) => {

                        options.signal?.addEventListener(
                            'abort',
                            () => reject(abortError),
                            { once: true }
                        )

                    })

                }
            )

            const request = fetchUserById(
                '1',
                controller.signal
            )

            const assertion = expect(
                request
            ).rejects.toMatchObject({
                name: 'AbortError'
            })

            controller.abort()

            await assertion

        })

        // Test Case 18 - Invalid JSON response

        test('should handle invalid JSON in user details response', async () => {

            mockFetch.mockResolvedValue({
                ok: true,
                status: 200,
                json: jest.fn().mockRejectedValue(
                    new SyntaxError('Invalid JSON')
                )
            })

            await expect(
                fetchUserById('1')
            ).rejects.toThrow('Invalid JSON')

        })

    })

})