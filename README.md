
# User Management Dashboard

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Typed-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-Styling-06B6D4?logo=tailwindcss)
![Jest](https://img.shields.io/badge/Jest-Testing-C21325?logo=jest)
![Coverage](https://img.shields.io/badge/Line%20Coverage-100%25-brightgreen)
![Tests](https://img.shields.io/badge/Test%20Suites-20%20Passed-brightgreen)


A modern, responsive User Management Dashboard built using React,
TypeScript, Vite and Tailwind CSS.

The application provides an interactive interface for exploring,
searching, filtering, sorting and managing favorite users through
REST API integration.

## Project Overview

This project demonstrates modern frontend development practices,
including reusable component architecture, custom React hooks,
client-side routing, API integration, performance optimization,
TypeScript type safety and automated testing.

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend development |
| TypeScript | Static typing and type safety |
| Vite | Development and production build |
| Tailwind CSS | Responsive UI design |
| React Router | Client-side routing |
| Lucide React | Icons |
| JSONPlaceholder | REST API |
| Jest | Automated testing |
| React Testing Library | Component and integration testing |
| ESLint | Code quality and validation |
| Git | Version control |

## Application Features

### User Management

- Fetch users dynamically from a REST API.
- Display users in responsive cards.
- View detailed user profiles.
- Display personal, contact, address and company information.

### Search

- Search users by name, username and email.
- Debounced search for improved performance.
- Clear search functionality.
- Empty search result handling.

### Filtering

- Filter users by city.
- Filter users by company.
- Combine search and filter options.

### Sorting

- Sort users by name, username and email.
- Ascending and descending sorting.

### Pagination

- Dynamic page numbers.
- Previous and Next navigation.
- Current page indicator.
- Automatic disabling of navigation buttons at page boundaries.

### Favorites

- Add users to favorites.
- Remove users from favorites.
- Persist favorite users using localStorage.

### Routing

- User list page.
- Dynamic user details page.
- Custom 404 Not Found page.
- Client-side navigation.
- Lazy-loaded user details page.

### Error Handling

- Loading indicators.
- API error messages.
- Retry functionality.
- Invalid user ID validation.
- Empty state handling.
- API request cancellation using AbortController.

### Responsive Design

- Mobile-friendly interface.
- Tablet and desktop layouts.
- Reusable UI components.
- Accessible controls and navigation.

## Application Routes

| Route | Description |
|-------|-------------|
| / | User Management Dashboard |
| /users/:id | Individual user details |
| * | 404 Not Found page |

## REST API Integration

This application uses the JSONPlaceholder REST API.

Base URL:

https://jsonplaceholder.typicode.com

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users | Fetch all users |
| GET | /users/:id | Fetch individual user details |

API requests are managed through a dedicated API service layer
and reusable custom hooks.

## Project Structure

```text
src/
├── api/
│   └── userApi.ts
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── UserCard.tsx
│   ├── InfoItem.tsx
│   ├── LoadingSpinner.tsx
│   ├── SearchInput.tsx
│   ├── FilterSelect.tsx
│   ├── SortSelect.tsx
│   └── Pagination.tsx
├── hooks/
│   ├── useUsers.ts
│   ├── useUserDetails.ts
│   ├── useDebounce.ts
│   └── useFavorites.ts
├── pages/
│   ├── UserListPage.tsx
│   ├── UserDetailPage.tsx
│   └── NotFoundPage.tsx
├── routes/
│   └── AppRoutes.tsx
├── types/
│   └── user.ts
├── utils/
│   └── userUtils.ts
├── tests/
│   ├── api/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── routes/
│   ├── App.test.tsx
│   ├── sample.test.ts
│   └── setupTests.ts
├── App.tsx
└── main.tsx
```

## Custom React Hooks

| Hook | Responsibility |
|------|----------------|
| useUsers | Fetch users and manage loading, errors and retries |
| useUserDetails | Fetch individual user details |
| useDebounce | Delay search updates for improved performance |
| useFavorites | Manage and persist favorite users |

## Application Architecture

The application follows a modular, component-based architecture
with separation of concerns.

- Presentation Layer: Reusable React UI components.
- Page Layer: Page-level state and application functionality.
- Business Logic Layer: Custom hooks and utility functions.
- API Layer: REST API communication.
- Type Layer: TypeScript interfaces and type definitions.
- Routing Layer: Application navigation and lazy loading.
- Testing Layer: Unit and integration tests.

## Performance Optimization

The following optimization techniques are implemented:

- Route-based code splitting.
- React.lazy and Suspense.
- Debounced search input.
- Pagination.
- Memoized favorite callbacks using useCallback.
- API request cancellation using AbortController.
- Optimized production assets generated by Vite.

## Getting Started

### Prerequisites

Ensure the following software is installed:

- Node.js (compatible with the installed Vite version)
- npm
- Git

### Installation

Clone the repository using its GitHub clone URL.

Navigate to the project directory:

```bash
cd user_management_dashboard
```

Install project dependencies:

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Default development URL:

http://localhost:5173

## Automated Testing

The application includes automated unit and integration tests
using Jest and React Testing Library.

Testing covers:

- Reusable UI components.
- Custom React hooks.
- API service functions.
- Search, filtering and sorting.
- Pagination and favorites.
- Loading and error states.
- User list and user details pages.
- Application routing.
- Application layout and navigation.
- 404 page handling.
- API request cancellation and retry functionality.

### Run All Tests

```bash
npm test
```

### Generate Test Coverage

```bash
npm test -- --coverage
```

### Test Coverage Results

| Coverage Metric | Coverage | Covered |
|-----------------|----------|---------|
| Statements | 100% | 260/260 |
| Branches | 92.47% | 86/93 |
| Functions | 100% | 79/79 |
| Lines | 100% | 255/255 |

All 20 test suites passed in the latest recorded test run.

### View HTML Coverage Report

After generating the coverage report, open:

```text
coverage/lcov-report/index.html
```

## Code Quality

The project uses TypeScript and ESLint to maintain code quality
and identify potential development issues.

### TypeScript Validation

```bash
npx tsc --noEmit -p tsconfig.app.json
```

### ESLint Validation

```bash
npm run lint
```

Generated production and coverage files are excluded from
ESLint validation.

## Production Build

Generate an optimized production build:

```bash
npm run build
```

The production files are generated inside the dist directory.

### Preview Production Build

```bash
npm run preview
```

Default preview URL:

http://localhost:4173

## Production Build Metrics

| Asset | Original Size | Gzip Size |
|-------|---------------|-----------|
| HTML | 0.47 kB | 0.30 kB |
| CSS | 18.24 kB | 4.38 kB |
| Main JavaScript | 279.24 kB | 88.58 kB |
| Lazy-loaded User Details | 5.78 kB | 1.76 kB |
| Total | 303.73 kB | 95.02 kB |

These measurements are from the recorded production build
and may change with future updates.

## Available Scripts

| Command | Description |
|---------|-------------|
| npm install | Install project dependencies |
| npm run dev | Start development server |
| npm test | Run automated tests |
| npm test -- --coverage | Generate coverage report |
| npm run lint | Run ESLint validation |
| npm run build | Generate production build |
| npm run preview | Preview production build |

## Key Learning Outcomes

Through this project, I gained practical experience in:

- React functional components.
- TypeScript interfaces and generics.
- Props and state management.
- React Hooks.
- Custom hook development.
- REST API integration.
- Asynchronous programming.
- Client-side routing.
- Dynamic route parameters.
- Conditional rendering.
- Search, filtering and sorting.
- Browser localStorage.
- Responsive web development.
- Error handling.
- Performance optimization.
- Unit and integration testing.
- Code coverage analysis.
- Production build optimization.

## Future Enhancements

- User authentication and authorization.
- Create, update and delete user functionality.
- Backend API and database integration.
- Server-side pagination.
- Dark mode support.
- Dashboard analytics and visualizations.
- End-to-end testing using Playwright.
- CI/CD pipeline integration.
- Cloud deployment.

## Author

**Chinchu Ajithkumar**

M.Sc. Computer Science

Software Developer | Team Lead

Passionate about building scalable, maintainable and
user-friendly web applications using modern technologies.

Currently expanding expertise in React.js, TypeScript,
Node.js and Generative AI.

## Acknowledgements

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- JSONPlaceholder
- Jest
- React Testing Library
- Lucide React


