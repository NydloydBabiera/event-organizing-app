# Unit Testing Guide

This project uses **Jest** and **React Testing Library** for unit testing. Below is a comprehensive guide to get you started.

## Setup & Installation

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

All testing dependencies are already configured in `package.json`:
- `jest` - Testing framework
- `@testing-library/react` - React component testing utilities
- `@testing-library/jest-dom` - Custom Jest matchers
- `@testing-library/user-event` - User interaction simulation
- `jest-environment-jsdom` - DOM environment for Jest

### 2. Configuration Files

- **`jest.config.js`** - Jest configuration with Next.js support
- **`jest.setup.js`** - Test environment setup and mocks for Next.js features

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in watch mode (reruns on file changes):
```bash
npm run test:watch
```

### Generate coverage report:
```bash
npm run test:coverage
```

## Test Files Organization

Tests are organized alongside source code in `__tests__` directories:

```
services/
  ├── auth.service.ts
  └── __tests__/
      └── auth.service.test.ts
ui/
  ├── Button.tsx
  └── __tests__/
      └── Button.test.tsx
lib/
  └── stores/
      ├── useAuthStore.ts
      └── __tests__/
          └── useAuthStore.test.ts
```

## Existing Tests

### 1. **Auth Service Tests** (`services/__tests__/auth.service.test.ts`)
Tests the `login()` and `registerUser()` functions:
- ✅ Validates API calls with correct endpoints
- ✅ Handles successful responses
- ✅ Handles error scenarios

### 2. **Events Service Tests** (`services/__tests__/events.service.test.ts`)
Tests CRUD operations:
- ✅ `getEvents()` - Fetch all events
- ✅ `createEvent()` - Create new event
- ✅ `updateEvent()` - Update existing event
- ✅ `deleteEvent()` - Delete event
- ✅ `getEventsByUser()` - Fetch user-specific events

### 3. **Auth Store Tests** (`lib/stores/__tests__/useAuthStore.test.ts`)
Tests Zustand store state management:
- ✅ `setUser()` - Update user state
- ✅ `clearUser()` - Clear user state
- ✅ Initial state validation
- ✅ State persistence

### 4. **Button Component Tests** (`ui/__tests__/Button.test.tsx`)
Tests the Button component functionality:
- ✅ Renders with text
- ✅ Handles click events
- ✅ Loading state behavior
- ✅ Disabled state
- ✅ Custom className application
- ✅ Icon rendering (left/right positioning)

## Writing New Tests

### Example: Service Test Template
```typescript
import { myFunction } from '@/services/my.service'
import { api } from '@/lib/api/api'

jest.mock('@/lib/api/api')

describe('My Service', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should perform action', async () => {
    const mockResponse = { data: { success: true } }
    ;(api.get as jest.Mock).mockResolvedValueOnce(mockResponse)

    const result = await myFunction()

    expect(api.get).toHaveBeenCalledWith('/endpoint')
    expect(result).toEqual(mockResponse.data)
  })

  it('should handle errors', async () => {
    const error = new Error('API Error')
    ;(api.get as jest.Mock).mockRejectedValueOnce(error)

    await expect(myFunction()).rejects.toThrow('API Error')
  })
})
```

### Example: Component Test Template
```typescript
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MyComponent from '@/ui/MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Expected Text')).toBeInTheDocument()
  })

  it('should handle user interactions', async () => {
    const handleClick = jest.fn()
    render(<MyComponent onClick={handleClick} />)

    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalled()
  })
})
```

### Example: Store Test Template
```typescript
import { renderHook, act } from '@testing-library/react'
import { useMyStore } from '@/lib/stores/useMyStore'

describe('useMyStore', () => {
  it('should update state', () => {
    const { result } = renderHook(() => useMyStore())

    act(() => {
      result.current.updateValue('new value')
    })

    expect(result.current.value).toBe('new value')
  })
})
```

## Key Testing Concepts

### Mocking API Calls
```typescript
jest.mock('@/lib/api/api')

// Mock a successful response
(api.get as jest.Mock).mockResolvedValueOnce({ data: {...} })

// Mock an error
(api.get as jest.Mock).mockRejectedValueOnce(new Error('Error'))
```

### Testing User Interactions
```typescript
import userEvent from '@testing-library/user-event'

// Click button
await userEvent.click(screen.getByRole('button'))

// Type in input
await userEvent.type(screen.getByRole('textbox'), 'text')

// Submit form
await userEvent.click(screen.getByRole('button', { name: /submit/i }))
```

### Testing Hooks
```typescript
import { renderHook, act } from '@testing-library/react'

const { result } = renderHook(() => useMyHook())

// Wrap state updates in act()
act(() => {
  result.current.setState(newValue)
})

expect(result.current.state).toBe(newValue)
```

### Common Matchers
```typescript
expect(element).toBeInTheDocument()
expect(element).toBeDisabled()
expect(element).toHaveClass('className')
expect(element).toHaveTextContent('text')
expect(fn).toHaveBeenCalled()
expect(fn).toHaveBeenCalledWith(arg)
expect(value).toBe(expectedValue)
expect(array).toContain(item)
```

## Best Practices

✅ **Do:**
- Write tests for critical business logic (auth, data manipulation)
- Test error scenarios
- Use descriptive test names
- Keep tests focused and isolated
- Mock external dependencies (APIs, services)
- Test user behavior, not implementation details

❌ **Don't:**
- Over-test trivial code
- Create brittle tests that break on minor refactors
- Mock everything - only mock external dependencies
- Write tests that depend on other tests
- Test implementation details instead of behavior

## Coverage Goals

Run `npm run test:coverage` to check test coverage. Target:
- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

## Troubleshooting

### Tests not found
Ensure test files match the pattern: `*.test.ts(x)` or `*.spec.ts(x)` in `__tests__` directories

### Module not found errors
Check that `@/` aliases work in Jest - they're configured in `jest.config.js`

### Async test timeouts
Increase timeout in individual tests:
```typescript
it('should do async action', async () => {
  // test code
}, 10000) // 10 second timeout
```

### Component not rendering
Ensure you're wrapping state updates in `act()` when using `renderHook`

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Jest Dom Matchers](https://github.com/testing-library/jest-dom)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
