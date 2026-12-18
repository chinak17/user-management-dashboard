function LoadingSpinner() {
    return (
        <div
            role="status"
            aria-label="Loading"
            className="flex flex-col items-center justify-center py-16"
        >
            <div
                className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"
                aria-hidden="true"
            />

            <p className="mt-4 text-gray-500">
                Loading...
            </p>
        </div>
    )
}

export default LoadingSpinner