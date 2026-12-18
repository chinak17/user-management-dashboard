import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

import UserListPage from '../pages/UserListPage'
import NotFoundPage from '../pages/NotFoundPage'
import LoadingSpinner from '../components/LoadingSpinner'

// Lazy Loading

const UserDetailPage = lazy(
    () => import('../pages/UserDetailPage')
)

function AppRoutes() {

    return (

        <Suspense fallback={<LoadingSpinner />}>

            <Routes>

                <Route
                    path="/"
                    element={<UserListPage />}
                />

                <Route
                    path="/users/:id"
                    element={<UserDetailPage />}
                />

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

            </Routes>

        </Suspense>

    )
}

export default AppRoutes