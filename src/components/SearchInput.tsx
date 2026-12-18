import { Search, X } from 'lucide-react'

interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
}

function SearchInput({
    value,
    onChange
}: SearchInputProps) {

    return (
        <div className="relative">

            <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
                type="search"
                aria-label="Search users"
                value={value}
                onChange={(event) =>
                    onChange(event.target.value)
                }
                placeholder="Search by name, username or email..."
                className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-10 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {value && (
                <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => onChange('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
                >
                    <X size={18} />
                </button>
            )}

        </div>
    )
}

export default SearchInput