import { renderHook, act } from '@testing-library/react'
import { useDebounce } from '../../hooks/useDebounce'

describe('useDebounce Hook', () => {

    beforeEach(() => {
        jest.useFakeTimers()
    })

    afterEach(() => {
        jest.clearAllTimers()
        jest.useRealTimers()
    })

    // Test Case 1 - Initial value

    test('should return the initial value correctly', () => {

        const { result } = renderHook(() =>
            useDebounce('John', 500)
        )

        expect(result.current).toBe('John')

    })

    // Test Case 2 - No immediate update

    test('should not update the debounced value immediately', () => {

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 500),
            {
                initialProps: {
                    value: 'John'
                }
            }
        )

        rerender({ value: 'David' })

        expect(result.current).toBe('John')

        act(() => {
            jest.advanceTimersByTime(499)
        })

        expect(result.current).toBe('John')

    })

    // Test Case 3 - Update after delay

    test('should update the value after the specified delay', () => {

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 500),
            {
                initialProps: {
                    value: 'John'
                }
            }
        )

        rerender({ value: 'David' })

        expect(result.current).toBe('John')

        act(() => {
            jest.advanceTimersByTime(500)
        })

        expect(result.current).toBe('David')

    })

    // Test Case 4 - Rapid value changes

    test('should return only the latest value after rapid changes', () => {

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 500),
            {
                initialProps: {
                    value: ''
                }
            }
        )

        rerender({ value: 'J' })

        act(() => {
            jest.advanceTimersByTime(100)
        })

        rerender({ value: 'Jo' })

        act(() => {
            jest.advanceTimersByTime(100)
        })

        rerender({ value: 'Joh' })

        act(() => {
            jest.advanceTimersByTime(100)
        })

        rerender({ value: 'John' })

        act(() => {
            jest.advanceTimersByTime(499)
        })

        expect(result.current).toBe('')

        act(() => {
            jest.advanceTimersByTime(1)
        })

        expect(result.current).toBe('John')

    })

    // Test Case 5 - Custom delay

    test('should support a custom delay', () => {

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 1000),
            {
                initialProps: {
                    value: 'John'
                }
            }
        )

        rerender({ value: 'David' })

        act(() => {
            jest.advanceTimersByTime(999)
        })

        expect(result.current).toBe('John')

        act(() => {
            jest.advanceTimersByTime(1)
        })

        expect(result.current).toBe('David')

    })

    // Test Case 6 - Timer cleanup

    test('should clear the timer when the hook unmounts', () => {

        const { rerender, unmount } = renderHook(
            ({ value }) => useDebounce(value, 500),
            {
                initialProps: {
                    value: 'John'
                }
            }
        )

        rerender({ value: 'David' })

        expect(jest.getTimerCount()).toBeGreaterThan(0)

        unmount()

        expect(jest.getTimerCount()).toBe(0)

    })

    // Test Case 7 - Default delay

    test('should use 300 milliseconds as the default delay', () => {

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value),
            {
                initialProps: {
                    value: 'John'
                }
            }
        )

        rerender({ value: 'David' })

        act(() => {
            jest.advanceTimersByTime(299)
        })

        expect(result.current).toBe('John')

        act(() => {
            jest.advanceTimersByTime(1)
        })

        expect(result.current).toBe('David')

    })

})