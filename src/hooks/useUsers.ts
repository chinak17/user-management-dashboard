import { useState, useEffect } from 'react'
import { fetchUsers } from '../api/userApi'
import type { User } from '../types/user'

export function useUsers() {

    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [retryCount, setRetryCount] = useState(0)

    useEffect(() => {

        const controller = new AbortController()

        async function loadUsers() {

            setLoading(true)
            setError(null)

            try {

                const data = await fetchUsers(controller.signal)

                if (!controller.signal.aborted) {
                    setUsers(data)
                }

            } catch (err: unknown) {

                if (!controller.signal.aborted) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : 'Something went wrong'
                    )
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false)
                }

            }
        }

        loadUsers()

        return () => controller.abort()

    }, [retryCount])

    function retry() {
        setRetryCount(previous => previous + 1)
    }

    return {
        users,
        loading,
        error,
        retry
    }
}