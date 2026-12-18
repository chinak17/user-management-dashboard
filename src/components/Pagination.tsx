import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

function Pagination({
    currentPage,
    totalPages,
    onPageChange
}: PaginationProps) {

    if (totalPages <= 1) {
        return null
    }

    return (
        <nav
            aria-label="User pagination"
            className="bg-white rounded-xl border border-gray-200 p-4 mt-6"
        >

            <div className="flex flex-wrap items-center justify-center gap-3">

                {/* Previous Button */}

                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() =>
                        onPageChange(currentPage - 1)
                    }
                    className="flex items-center gap-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-indigo-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                    <ChevronLeft size={18} />
                    Previous
                </button>

                {/* Page Numbers */}

                {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                ).map((page) => (

                    <button
                        type="button"
                        key={page}
                        aria-label={`Page ${page}`}
                        aria-current={
                            currentPage === page
                                ? 'page'
                                : undefined
                        }
                        onClick={() => onPageChange(page)}
                        className={`w-10 h-10 rounded-lg font-medium cursor-pointer ${
                            currentPage === page
                                ? 'bg-indigo-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-indigo-100'
                        }`}
                    >
                        {page}
                    </button>

                ))}

                {/* Next Button */}

                <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                        onPageChange(currentPage + 1)
                    }
                    className="flex items-center gap-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-indigo-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                    Next
                    <ChevronRight size={18} />
                </button>

            </div>

            {/* Page Indicator */}

            <p
                aria-live="polite"
                className="text-center text-sm text-gray-500 mt-3"
            >
                Page {currentPage} of {totalPages}
            </p>

        </nav>
    )
}

export default Pagination