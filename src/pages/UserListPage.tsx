
import { useState, useMemo } from 'react'
import { SearchX, Heart } from 'lucide-react'

import { useUsers } from '../hooks/useUsers'
import { useDebounce } from '../hooks/useDebounce'
import { useFavorites } from '../hooks/useFavorites'

import UserCard from '../components/UserCard'
import SearchInput from '../components/SearchInput'
import FilterSelect from '../components/FilterSelect'
import SortSelect from '../components/SortSelect'
import Pagination from '../components/Pagination'
import LoadingSpinner from '../components/LoadingSpinner'

import type {
    SortField,
    SortOrder
} from '../types/user'

import {
    searchUsers,
    filterUsers,
    sortUsers,
    paginateUsers
} from '../utils/userUtils'

const USERS_PER_PAGE = 5

function UserListPage() {

    // API Data

    const { users, loading, error, retry } = useUsers()

    // Favorites Hook

    const {
        favorites,
        toggleFavorite,
        isFavorite
    } = useFavorites()

    // Search State

    const [search, setSearch] = useState('')

    // Filter States

    const [selectedCity, setSelectedCity] = useState('')
    const [selectedCompany, setSelectedCompany] = useState('')

    // Favorites Filter

    const [showFavoritesOnly, setShowFavoritesOnly] =
        useState(false)

    // Sorting States

    const [sortBy, setSortBy] =
        useState<SortField>('name')

    const [sortOrder, setSortOrder] =
        useState<SortOrder>('asc')

    // Pagination State

    const [currentPage, setCurrentPage] = useState(1)

    // Debounced Search

    const debouncedSearch = useDebounce(search, 300)

    // Unique Cities

    const cities = useMemo(() => {

        return [
            ...new Set(
                users.map(user => user.address.city)
            )
        ].sort()

    }, [users])

    // Unique Companies

    const companies = useMemo(() => {

        return [
            ...new Set(
                users.map(user => user.company.name)
            )
        ].sort()

    }, [users])

    // Search, Filter, Favorites and Sorting

    const filteredUsers = useMemo(() => {

        // Search

        const searchedUsers = searchUsers(
            users,
            debouncedSearch
        )

        // City and Company Filter

        const matchedUsers = filterUsers(
            searchedUsers,
            selectedCity,
            selectedCompany
        )

        // Favorites Filter

        const favoriteFilteredUsers = showFavoritesOnly
            ? matchedUsers.filter(
                user => favorites.includes(user.id)
            )
            : matchedUsers

        // Sorting

        return sortUsers(
            favoriteFilteredUsers,
            sortBy,
            sortOrder
        )

    }, [
        users,
        debouncedSearch,
        selectedCity,
        selectedCompany,
        showFavoritesOnly,
        favorites,
        sortBy,
        sortOrder
    ])

    // Total Pages

    const totalPages = Math.ceil(
        filteredUsers.length / USERS_PER_PAGE
    )

    // Valid Current Page

    const activePage = Math.min(
        currentPage,
        Math.max(1, totalPages)
    )

    // Paginated Users

    const paginatedUsers = useMemo(() => {

        return paginateUsers(
            filteredUsers,
            activePage,
            USERS_PER_PAGE
        )

    }, [filteredUsers, activePage])

    // Search Handler

    function handleSearchChange(value: string) {

        setSearch(value)
        setCurrentPage(1)

    }

    // City Handler

    function handleCityChange(value: string) {

        setSelectedCity(value)
        setCurrentPage(1)

    }

    // Company Handler

    function handleCompanyChange(value: string) {

        setSelectedCompany(value)
        setCurrentPage(1)

    }

    // Sort By Handler

    function handleSortByChange(value: SortField) {

        setSortBy(value)
        setCurrentPage(1)

    }

    // Sort Order Handler

    function handleSortOrderChange(value: SortOrder) {

        setSortOrder(value)
        setCurrentPage(1)

    }

    // Favorites Filter Handler

    function handleFavoritesFilter(checked: boolean) {

        setShowFavoritesOnly(checked)
        setCurrentPage(1)

    }

    // Reset Filters

    function handleResetFilters() {

        setSearch('')
        setSelectedCity('')
        setSelectedCompany('')
        setSortBy('name')
        setSortOrder('asc')
        setShowFavoritesOnly(false)
        setCurrentPage(1)

    }

    // Display Range

    const startUser = filteredUsers.length === 0
        ? 0
        : (activePage - 1) * USERS_PER_PAGE + 1

    const endUser = Math.min(
        activePage * USERS_PER_PAGE,
        filteredUsers.length
    )

    return (

        <div className="max-w-7xl mx-auto p-4 sm:p-6">

            {/* Page Heading */}

            <div className="mb-6">

                <h2 className="text-2xl font-bold text-gray-800">
                    All Users
                </h2>

                <p className="text-gray-500 mt-1">
                    View, search and manage user information.
                </p>

            </div>

            {/* Search and Filter Section */}

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-6">

                <SearchInput
                    value={search}
                    onChange={handleSearchChange}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">

                    <FilterSelect
                        label="Filter by City"
                        value={selectedCity}
                        options={cities}
                        placeholder="All Cities"
                        onChange={handleCityChange}
                    />

                    <FilterSelect
                        label="Filter by Company"
                        value={selectedCompany}
                        options={companies}
                        placeholder="All Companies"
                        onChange={handleCompanyChange}
                    />

                    <SortSelect
                        sortBy={sortBy}
                        sortOrder={sortOrder}
                        onSortByChange={handleSortByChange}
                        onSortOrderChange={handleSortOrderChange}
                    />

                </div>

                {/* Favorites Filter and Reset */}

                <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-gray-200">

                    <div className="flex flex-wrap items-center gap-4">

                        <label className="flex items-center gap-2 cursor-pointer">

                            <input
                                type="checkbox"
                                checked={showFavoritesOnly}
                                onChange={(event) =>
                                    handleFavoritesFilter(
                                        event.target.checked
                                    )
                                }
                                className="w-4 h-4 accent-indigo-600 cursor-pointer"
                            />

                            <span className="text-sm font-medium text-gray-700">
                                Favorites Only
                            </span>

                        </label>

                        <span
                            aria-live="polite"
                            className="flex items-center gap-1 bg-red-50 text-red-600 text-sm px-3 py-1 rounded-full"
                        >

                            <Heart
                                size={15}
                                className="fill-red-500"
                                aria-hidden="true"
                            />

                            {favorites.length} Favorites

                        </span>

                    </div>

                    <button
                        type="button"
                        onClick={handleResetFilters}
                        className="text-indigo-600 hover:text-indigo-800 text-sm font-medium cursor-pointer"
                    >
                        Reset Filters
                    </button>

                </div>

            </div>

            {loading ? (

                /* Reusable Loading Spinner */

               <LoadingSpinner />

            ) : error ? (

                /* Error State */

                <div
                    role="alert"
                    className="bg-red-50 border border-red-200 rounded-xl p-8 text-center"
                >

                    <h3 className="text-xl font-semibold text-red-600">
                        Unable to load users
                    </h3>

                    <p className="text-red-500 mt-2">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={retry}
                        className="mt-4 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg cursor-pointer"
                    >
                        Retry
                    </button>

                </div>

            ) : (

                <div>

                    {/* User Directory Heading */}

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">

                        <h3 className="text-lg font-semibold text-gray-800">

                            {showFavoritesOnly
                                ? 'Favorite Users'
                                : 'User Directory'
                            }

                        </h3>

                        <span
                            aria-live="polite"
                            className="bg-indigo-100 text-indigo-700 text-sm px-3 py-1 rounded-full"
                        >
                            Showing {startUser}–{endUser} of {filteredUsers.length} matching users
                        </span>

                    </div>

                    {filteredUsers.length === 0 ? (

                        /* Empty State */

                        <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">

                            {showFavoritesOnly ? (

                                <Heart
                                    size={48}
                                    className="mx-auto text-gray-400 mb-4"
                                />

                            ) : (

                                <SearchX
                                    size={48}
                                    className="mx-auto text-gray-400 mb-4"
                                />

                            )}

                            <h3 className="text-xl font-semibold text-gray-800">

                                {showFavoritesOnly
                                    ? 'No favorite users found'
                                    : 'No users found'
                                }

                            </h3>

                            <p className="text-gray-500 mt-2">

                                {showFavoritesOnly
                                    ? 'Add users to favorites or change your filters.'
                                    : 'Try changing your search or selected filters.'
                                }

                            </p>

                            <button
                                type="button"
                                onClick={handleResetFilters}
                                className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg cursor-pointer"
                            >
                                Reset Filters
                            </button>

                        </div>

                    ) : (

                        <>

                            {/* User Card Grid */}

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                                {paginatedUsers.map((user) => (

                                    <UserCard
                                        key={user.id}
                                        user={user}
                                        isFavorite={isFavorite(user.id)}
                                        onToggleFavorite={toggleFavorite}
                                    />

                                ))}

                            </div>

                            {/* Pagination */}

                            <Pagination
                                currentPage={activePage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />

                        </>

                    )}

                </div>

            )}

        </div>

    )
}

export default UserListPage
