import { Link } from 'react-router-dom'

function NotFoundPage() {
    return (
        <div className="text-center py-20">

            <h1 className="text-6xl font-bold text-indigo-600">
                404
            </h1>

            <h2 className="text-2xl font-semibold text-gray-800 mt-4">
                Page Not Found
            </h2>

            <p className="text-gray-500 mt-2">
                The page you are looking for does not exist.
            </p>

            <Link
                to="/"
                className="inline-block mt-6 bg-indigo-600 text-white px-5 py-2 rounded-lg"
            >
                Back to Dashboard
            </Link>

        </div>
    )
}

export default NotFoundPage