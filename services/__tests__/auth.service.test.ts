import { login, registerUser } from '@/services/auth.service'
import { api } from '@/lib/api/api'

jest.mock('@/lib/api/api')

describe('Auth Service', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('login', () => {
    it('should call api.post with correct endpoint and payload', async () => {
      const mockResponse = {
        data: {
          token: 'test-token',
          user: { id: 1, email: 'test@example.com', name: 'Test User' },
        },
      }

      ;(api.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const payload = {
        email: 'test@example.com',
        password: 'password123',
      }

      const result = await login(payload)

      expect(api.post).toHaveBeenCalledWith('/users/login', payload)
      expect(result).toEqual(mockResponse.data)
    })

    it('should handle login error', async () => {
      const error = new Error('Invalid credentials')
      ;(api.post as jest.Mock).mockRejectedValueOnce(error)

      const payload = {
        email: 'test@example.com',
        password: 'wrong-password',
      }

      await expect(login(payload)).rejects.toThrow('Invalid credentials')
    })
  })

  describe('registerUser', () => {
    it('should call api.post with correct endpoint and payload', async () => {
      const mockResponse = {
        data: {
          id: 1,
          email: 'newuser@example.com',
          name: 'New User',
        },
      }

      ;(api.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const payload = {
        name: 'New User',
        email: 'newuser@example.com',
        password: 'password123',
      }

      const result = await registerUser(payload)

      expect(api.post).toHaveBeenCalledWith('/users/register', payload)
      expect(result).toEqual(mockResponse.data)
    })

    it('should handle registration error', async () => {
      const error = new Error('Email already exists')
      ;(api.post as jest.Mock).mockRejectedValueOnce(error)

      const payload = {
        name: 'Existing User',
        email: 'existing@example.com',
        password: 'password123',
      }

      await expect(registerUser(payload)).rejects.toThrow('Email already exists')
    })
  })
})
