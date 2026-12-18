
import { Link, useParams } from 'react-router-dom'

import {
    ArrowLeft,
    UserRound,
    MapPin,
    Building2,
    AlertCircle
} from 'lucide-react'

import { useUserDetails } from '../hooks/useUserDetails'

import LoadingSpinner from '../components/LoadingSpinner'
import InfoItem from '../components/InfoItem'

function UserDetailPage() {

    // Get User ID from URL

    const { id } = useParams<{ id: string }>()

    // Fetch User Details

    const {
        user,
        loading,
        error,
        retry
    } = useUserDetails(id)

    // Loading State

    if (loading) {
        return <LoadingSpinner />
    }

    // Error State

    if (error || !user) {

        return (

            <div className="max-w-7xl mx-auto p-4 sm:p-6">

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 mb-6"
                >

                    <ArrowLeft size={18} />

                    Back to Users

                </Link>

                <div
                    role="alert"
                    className="bg-red-50 border border-red-200 rounded-xl p-10 text-center"
                >

                    <AlertCircle
                        size={48}
                        className="mx-auto text-red-500 mb-4"
                        aria-hidden="true"
                    />

                    <h2 className="text-xl font-semibold text-red-600">

                        Unable to load user details

                    </h2>

                    <p className="text-red-500 mt-2">

                        {error || 'User not found'}

                    </p>

                    <button
                        type="button"
                        onClick={retry}
                        className="mt-5 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg cursor-pointer"
                    >

                        Retry

                    </button>

                </div>

            </div>

        )

    }

    // Generate User Initials

    const initials = user.name
        .split(' ')
        .slice(0, 2)
        .map(word => word.charAt(0))
        .join('')
        .toUpperCase()

    return (

        <div className="max-w-7xl mx-auto p-4 sm:p-6">

            {/* Back to Users */}

            <Link
                to="/"
                className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 mb-6 transition-colors"
            >

                <ArrowLeft size={18} />

                Back to Users

            </Link>

            {/* User Profile Header */}

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">

                    {/* User Avatar */}

                    <div className="w-20 h-20 shrink-0 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-3xl font-bold">

                        {initials}

                    </div>

                    {/* User Name and Company */}

                    <div className="min-w-0 text-center sm:text-left">

                        <h1 className="text-2xl font-bold text-gray-800 break-words">

                            {user.name}

                        </h1>

                        <p className="text-gray-500 mt-1 break-all">

                            @{user.username}

                        </p>

                        <div className="flex items-center justify-center sm:justify-start gap-2 text-indigo-600 mt-3">

                            <Building2
                                size={18}
                                className="shrink-0"
                                aria-hidden="true"
                            />

                            <span>
                                {user.company.name}
                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* Basic and Address Information */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

                {/* Basic Information */}

                <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">

                    <div className="flex items-center gap-2 mb-5">

                        <UserRound
                            size={22}
                            className="text-indigo-600"
                            aria-hidden="true"
                        />

                        <h2 className="text-lg font-semibold text-gray-800">

                            Basic Information

                        </h2>

                    </div>

                    <hr className="border-gray-200 mb-5" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        <InfoItem
                            label="Full Name"
                            value={user.name}
                        />

                        <InfoItem
                            label="Username"
                            value={user.username}
                        />

                        <InfoItem
                            label="Email"
                            value={user.email}
                        />

                        <InfoItem
                            label="Phone"
                            value={user.phone}
                        />

                        <InfoItem
                            label="Website"
                            value={user.website}
                        />

                    </div>

                </section>

                {/* Address Information */}

                <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">

                    <div className="flex items-center gap-2 mb-5">

                        <MapPin
                            size={22}
                            className="text-indigo-600"
                            aria-hidden="true"
                        />

                        <h2 className="text-lg font-semibold text-gray-800">

                            Address Information

                        </h2>

                    </div>

                    <hr className="border-gray-200 mb-5" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        <InfoItem
                            label="Street"
                            value={user.address.street}
                        />

                        <InfoItem
                            label="Suite"
                            value={user.address.suite}
                        />

                        <InfoItem
                            label="City"
                            value={user.address.city}
                        />

                        <InfoItem
                            label="Zipcode"
                            value={user.address.zipcode}
                        />

                        <InfoItem
                            label="Latitude"
                            value={user.address.geo.lat}
                        />

                        <InfoItem
                            label="Longitude"
                            value={user.address.geo.lng}
                        />

                    </div>

                </section>

            </div>

            {/* Company Information */}

            <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">

                <div className="flex items-center gap-2 mb-5">

                    <Building2
                        size={22}
                        className="text-indigo-600"
                        aria-hidden="true"
                    />

                    <h2 className="text-lg font-semibold text-gray-800">

                        Company Information

                    </h2>

                </div>

                <hr className="border-gray-200 mb-5" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <InfoItem
                        label="Company Name"
                        value={user.company.name}
                    />

                    <InfoItem
                        label="Catch Phrase"
                        value={user.company.catchPhrase}
                    />

                    <InfoItem
                        label="Business Description"
                        value={user.company.bs}
                    />

                </div>

            </section>

        </div>

    )

}

export default UserDetailPage
