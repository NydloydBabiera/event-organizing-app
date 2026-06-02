import { renderHook, act } from '@testing-library/react'
import { useAuthStore } from '@/lib/stores/useAuthStore'

describe('useAuthStore', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    const store = useAuthStore.getState()
    store.clearUser()
  })

  describe('setUser', () => {
    it('should set user in store', () => {
      const testUser = {
        id: 1,
        name: 'Test User',
        email: 'test@example.com',
      }

      const { result } = renderHook(() => useAuthStore())

      act(() => {
        result.current.setUser(testUser)
      })

      expect(result.current.user).toEqual(testUser)
    })

    it('should update existing user', () => {
      const initialUser = {
        id: 1,
        name: 'Initial User',
        email: 'initial@example.com',
      }

      const updatedUser = {
        id: 1,
        name: 'Updated User',
        email: 'updated@example.com',
      }

      const { result } = renderHook(() => useAuthStore())

      act(() => {
        result.current.setUser(initialUser)
      })

      expect(result.current.user).toEqual(initialUser)

      act(() => {
        result.current.setUser(updatedUser)
      })

      expect(result.current.user).toEqual(updatedUser)
    })
  })

  describe('clearUser', () => {
    it('should clear user from store', () => {
      const testUser = {
        id: 1,
        name: 'Test User',
        email: 'test@example.com',
      }

      const { result } = renderHook(() => useAuthStore())

      act(() => {
        result.current.setUser(testUser)
      })

      expect(result.current.user).not.toBeNull()

      act(() => {
        result.current.clearUser()
      })

      expect(result.current.user).toBeNull()
    })
  })

  describe('initial state', () => {
    it('should have null user initially', () => {
      const { result } = renderHook(() => useAuthStore())

      expect(result.current.user).toBeNull()
    })
  })
})
