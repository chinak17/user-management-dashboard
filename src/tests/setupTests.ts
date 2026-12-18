import '@testing-library/jest-dom'
import { TextEncoder, TextDecoder } from 'node:util'

Object.defineProperties(globalThis, {
    TextEncoder: {
        value: TextEncoder,
        configurable: true,
        writable: true
    },
    TextDecoder: {
        value: TextDecoder,
        configurable: true,
        writable: true
    }
})