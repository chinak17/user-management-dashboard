import type {
    SortField,
    SortOrder
} from '../types/user'

interface SortSelectProps {
    sortBy: SortField;
    sortOrder: SortOrder;
    onSortByChange: (value: SortField) => void;
    onSortOrderChange: (value: SortOrder) => void;
}

function SortSelect({
    sortBy,
    sortOrder,
    onSortByChange,
    onSortOrderChange
}: SortSelectProps) {

    return (
        <>

            {/* Sort By */}

            <label className="block">

                <span className="block text-sm font-medium text-gray-700 mb-2">
                    Sort By
                </span>

                <select
                    value={sortBy}
                    onChange={(event) => {

                        const value = event.target.value

                        if (
                            value === 'name' ||
                            value === 'username' ||
                            value === 'email'
                        ) {
                            onSortByChange(value)
                        }

                    }}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >

                    <option value="name">
                        Name
                    </option>

                    <option value="username">
                        Username
                    </option>

                    <option value="email">
                        Email
                    </option>

                </select>

            </label>

            {/* Sort Order */}

            <label className="block">

                <span className="block text-sm font-medium text-gray-700 mb-2">
                    Sort Order
                </span>

                <select
                    value={sortOrder}
                    onChange={(event) => {

                        const value = event.target.value

                        if (
                            value === 'asc' ||
                            value === 'desc'
                        ) {
                            onSortOrderChange(value)
                        }

                    }}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >

                    <option value="asc">
                        Ascending (A-Z)
                    </option>

                    <option value="desc">
                        Descending (Z-A)
                    </option>

                </select>

            </label>

        </>
    )
}

export default SortSelect