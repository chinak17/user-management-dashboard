import { memo } from 'react'
import { Link } from 'react-router-dom'

import {
    Mail,
    Phone,
    Globe,
    Building2,
    MapPin,
    ArrowRight,
    Heart
} from 'lucide-react'

import type { User } from '../types/user'

interface UserCardProps {
    user: User
    isFavorite: boolean
    onToggleFavorite: (userId: number) => void
}

function UserCard({
    user,
    isFavorite,
    onToggleFavorite
}: UserCardProps) {

    const initials = user.name
        .split(' ')
        .slice(0, 2)
        .map(word => word.charAt(0))
        .join('')
        .toUpperCase()

    return (

        <article className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow">

            {/* User Header */}

            <div className="flex items-center gap-3">

                {/* Avatar */}

                <div className="w-14 h-14 shrink-0 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl font-bold">

                    {initials}

                </div>

                {/* User Name */}

                <div className="flex-1 min-w-0">

                    <h3 className="font-semibold text-gray-800 text-lg break-words">
                        {user.name}
                    </h3>

                    <p className="text-sm text-gray-500 break-all">
                        @{user.username}
                    </p>

                </div>

                {/* Favorite Button */}

                <button
                    type="button"
                    aria-label={`Favorite ${user.name}`}
                    aria-pressed={isFavorite}
                    title={
                        isFavorite
                            ? 'Remove from favorites'
                            : 'Add to favorites'
                    }
                    onClick={() => onToggleFavorite(user.id)}
                    className="p-2 rounded-full hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                >

                    <Heart
                        size={22}
                        aria-hidden="true"
                        className={
                            isFavorite
                                ? 'fill-red-500 text-red-500'
                                : 'text-gray-400 hover:text-red-500'
                        }
                    />

                </button>

            </div>

            <hr className="border-gray-200 my-4" />

            {/* User Information */}

            <div className="space-y-3 text-sm text-gray-600 flex-1">

                <div className="flex items-center gap-3">

                    <Mail
                        size={18}
                        className="text-indigo-500 shrink-0"
                    />

                    <span className="break-all">
                        {user.email}
                    </span>

                </div>

                <div className="flex items-center gap-3">

                    <Phone
                        size={18}
                        className="text-indigo-500 shrink-0"
                    />

                    <span>{user.phone}</span>

                </div>

                <div className="flex items-center gap-3">

                    <Globe
                        size={18}
                        className="text-indigo-500 shrink-0"
                    />

                    <span className="break-all">
                        {user.website}
                    </span>

                </div>

                <div className="flex items-center gap-3">

                    <Building2
                        size={18}
                        className="text-indigo-500 shrink-0"
                    />

                    <span>{user.company.name}</span>

                </div>

                <div className="flex items-center gap-3">

                    <MapPin
                        size={18}
                        className="text-indigo-500 shrink-0"
                    />

                    <span>{user.address.city}</span>

                </div>

            </div>

            {/* View Details Button */}

            <Link
                to={`/users/${user.id}`}
                className="mt-5 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-3 transition-colors"
            >

                View Details

                <ArrowRight size={18} />

            </Link>

        </article>

    )
}

export default memo(UserCard)