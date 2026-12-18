module.exports = {
    testEnvironment: 'jsdom',

    transform: {
        '^.+\\.tsx?$': [
            'ts-jest',
            {
                tsconfig: 'tsconfig.test.json'
            }
        ]
    },

    setupFilesAfterEnv: [
        '<rootDir>/src/tests/setupTests.ts'
    ],

    testMatch: [
        '<rootDir>/src/tests/**/*.test.ts',
        '<rootDir>/src/tests/**/*.test.tsx'
    ],

    collectCoverageFrom: [
        'src/**/*.{ts,tsx}',
        '!src/**/*.d.ts',
        '!src/main.tsx',
        '!src/tests/**',
        '!src/types/**'
    ],

    coverageDirectory: 'coverage',

    coverageReporters: ['text', 'html', 'lcov'],

    coverageThreshold: {
        global: {
            branches: 70,
            functions: 70,
            lines: 70,
            statements: 70
        }
    },

    clearMocks: true
}