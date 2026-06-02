import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  getEventsByUser,
  EventPayload,
} from '@/services/events.service'
import { api } from '@/lib/api/api'

jest.mock('@/lib/api/api')

describe('Events Service', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const mockEvent: EventPayload = {
    event_id: 1,
    name: 'Test Event',
    venue: 'Test Venue',
    dateSchedule: '2026-06-10',
    user_id: 1,
  }

  describe('getEvents', () => {
    it('should fetch all events', async () => {
      const mockResponse = {
        data: [mockEvent],
      }

      ;(api.get as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await getEvents()

      expect(api.get).toHaveBeenCalledWith('/events')
      expect(result).toEqual(mockResponse.data)
    })

    it('should handle error when fetching events', async () => {
      const error = new Error('Failed to fetch events')
      ;(api.get as jest.Mock).mockRejectedValueOnce(error)

      await expect(getEvents()).rejects.toThrow('Failed to fetch events')
    })
  })

  describe('createEvent', () => {
    it('should create a new event', async () => {
      const mockResponse = {
        data: { ...mockEvent, event_id: 2 },
      }

      ;(api.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await createEvent(mockEvent)

      expect(api.post).toHaveBeenCalledWith('/events/createEvent', mockEvent)
      expect(result).toEqual(mockResponse.data)
    })

    it('should handle error when creating event', async () => {
      const error = new Error('Failed to create event')
      ;(api.post as jest.Mock).mockRejectedValueOnce(error)

      await expect(createEvent(mockEvent)).rejects.toThrow('Failed to create event')
    })
  })

  describe('updateEvent', () => {
    it('should update an existing event', async () => {
      const updatedEvent = { ...mockEvent, name: 'Updated Event' }
      const mockResponse = {
        data: updatedEvent,
      }

      ;(api.put as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await updateEvent(updatedEvent)

      expect(api.put).toHaveBeenCalledWith(`/events/${mockEvent.event_id}`, updatedEvent)
      expect(result).toEqual(mockResponse.data)
    })

    it('should handle error when updating event', async () => {
      const error = new Error('Failed to update event')
      ;(api.put as jest.Mock).mockRejectedValueOnce(error)

      await expect(updateEvent(mockEvent)).rejects.toThrow('Failed to update event')
    })
  })

  describe('deleteEvent', () => {
    it('should delete an event', async () => {
      const mockResponse = {
        data: { message: 'Event deleted' },
      }

      ;(api.delete as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await deleteEvent(1)

      expect(api.delete).toHaveBeenCalledWith('/events/1')
      expect(result).toEqual(mockResponse.data)
    })

    it('should handle error when deleting event', async () => {
      const error = new Error('Failed to delete event')
      ;(api.delete as jest.Mock).mockRejectedValueOnce(error)

      await expect(deleteEvent(1)).rejects.toThrow('Failed to delete event')
    })
  })

  describe('getEventsByUser', () => {
    it('should fetch events for a specific user', async () => {
      const mockResponse = {
        data: [mockEvent],
      }

      ;(api.get as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await getEventsByUser(1)

      expect(api.get).toHaveBeenCalledWith('/events/1')
      expect(result).toEqual(mockResponse.data)
    })

    it('should handle error when fetching user events', async () => {
      const error = new Error('Failed to fetch user events')
      ;(api.get as jest.Mock).mockRejectedValueOnce(error)

      await expect(getEventsByUser(1)).rejects.toThrow('Failed to fetch user events')
    })
  })
})
