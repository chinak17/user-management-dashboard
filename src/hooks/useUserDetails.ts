import { useState, useEffect } from 'react'
import { fetchUserById } from '../api/userApi'
import type { User } from '../types/user'

export function useUserDetails(id: string | undefined) {

    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [retryCount, setRetryCount] = useState(0)

    useEffect(() => {

        const controller = new AbortController()

        async function loadUserDetails() {

            setLoading(true)
            setError(null)
            setUser(null)

            try {

                if (!id || !/^[1-9]\d*$/.test(id)) {
                    throw new Error('Invalid user ID')
                }

                const data = await fetchUserById(
                    id,
                    controller.signal
                )

                if (!controller.signal.aborted) {
                    setUser(data)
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

        loadUserDetails()

        return () => controller.abort()

    }, [id, retryCount])

    function retry() {
        setRetryCount(previous => previous + 1)
    }

    return {
        user,
        loading,
        error,
        retry
    }
}