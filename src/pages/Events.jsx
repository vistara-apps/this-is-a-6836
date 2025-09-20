import React, { useState } from 'react'
import { useGuild } from '../context/GuildContext'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { Plus, Calendar, MapPin, Users, Clock } from 'lucide-react'
import { format } from 'date-fns'

const Events = () => {
  const { events, addEvent, registerForEvent, members } = useGuild()
  const [showAddModal, setShowAddModal] = useState(false)
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    location: '',
    capacity: 20,
    isBookable: true
  })

  const handleAddEvent = (e) => {
    e.preventDefault()
    if (newEvent.title && newEvent.startTime && newEvent.location) {
      addEvent(newEvent)
      setNewEvent({
        title: '',
        description: '',
        startTime: '',
        endTime: '',
        location: '',
        capacity: 20,
        isBookable: true
      })
      setShowAddModal(false)
    }
  }

  const handleRegister = (eventId) => {
    // Simulate current user registration (using first member as current user)
    registerForEvent(eventId, '1')
  }

  const isUserRegistered = (event) => {
    return event.registrations.includes('1')
  }

  const getEventStatus = (event) => {
    const now = new Date()
    const startTime = new Date(event.startTime)
    const endTime = new Date(event.endTime)

    if (endTime < now) return { status: 'completed', color: 'bg-gray-100 text-gray-800' }
    if (startTime < now && endTime > now) return { status: 'ongoing', color: 'bg-blue-100 text-blue-800' }
    return { status: 'upcoming', color: 'bg-green-100 text-green-800' }
  }

  const upcomingEvents = events
    .filter(e => new Date(e.startTime) > new Date())
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))

  const pastEvents = events
    .filter(e => new Date(e.endTime) < new Date())
    .sort((a, b) => new Date(b.startTime) - new Date(a.startTime))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Events</h1>
          <p className="text-text-secondary">Manage and participate in guild events</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="self-start sm:self-auto">
          <Plus className="h-4 w-4 mr-2" />
          Create Event
        </Button>
      </div>

      {/* Upcoming Events */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event) => {
              const eventStatus = getEventStatus(event)
              const isRegistered = isUserRegistered(event)
              const spotsLeft = event.capacity - event.registrations.length

              return (
                <Card key={event.eventId} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${eventStatus.color}`}>
                          {eventStatus.status}
                        </span>
                      </div>
                      <p className="text-text-secondary text-sm mb-3">{event.description}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>{format(new Date(event.startTime), 'PPP')}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>
                        {format(new Date(event.startTime), 'p')} - {format(new Date(event.endTime), 'p')}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Users className="h-4 w-4" />
                      <span>{event.registrations.length}/{event.capacity} registered</span>
                      {spotsLeft > 0 && spotsLeft <= 5 && (
                        <span className="text-orange-600 font-medium">({spotsLeft} spots left)</span>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    {isRegistered ? (
                      <Button variant="outline" className="flex-1" disabled>
                        ✓ Registered
                      </Button>
                    ) : (
                      <Button 
                        onClick={() => handleRegister(event.eventId)}
                        className="flex-1"
                        disabled={spotsLeft === 0}
                      >
                        {spotsLeft === 0 ? 'Full' : 'Register'}
                      </Button>
                    )}
                    <Button variant="outline">
                      View Details
                    </Button>
                  </div>
                </Card>
              )
            })
          ) : (
            <Card className="p-12 text-center col-span-full">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming events</h3>
              <p className="text-text-secondary mb-4">Create your first event to get started.</p>
              <Button onClick={() => setShowAddModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Event
              </Button>
            </Card>
          )}
        </div>
      </div>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Past Events</h2>
          <div className="space-y-4">
            {pastEvents.map((event) => (
              <Card key={event.eventId} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-gray-900">{event.title}</h4>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Completed
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-text-secondary">
                      <span>{format(new Date(event.startTime), 'PPP')}</span>
                      <span>{event.location}</span>
                      <span>{event.registrations.length} attended</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View Summary
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Create Event Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Create New Event"
        size="lg"
      >
        <form onSubmit={handleAddEvent} className="space-y-4">
          <Input
            label="Event Title"
            value={newEvent.title}
            onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
            required
          />
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              value={newEvent.description}
              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              rows={3}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="Describe your event..."
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Start Date & Time"
              type="datetime-local"
              value={newEvent.startTime}
              onChange={(e) => setNewEvent({ ...newEvent, startTime: e.target.value })}
              required
            />
            <Input
              label="End Date & Time"
              type="datetime-local"
              value={newEvent.endTime}
              onChange={(e) => setNewEvent({ ...newEvent, endTime: e.target.value })}
              required
            />
          </div>
          <Input
            label="Location"
            value={newEvent.location}
            onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
            placeholder="Enter event location"
            required
          />
          <Input
            label="Capacity"
            type="number"
            min="1"
            value={newEvent.capacity}
            onChange={(e) => setNewEvent({ ...newEvent, capacity: parseInt(e.target.value) })}
            required
          />
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="isBookable"
              checked={newEvent.isBookable}
              onChange={(e) => setNewEvent({ ...newEvent, isBookable: e.target.checked })}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label htmlFor="isBookable" className="text-sm text-gray-700">
              Allow online registration
            </label>
          </div>
          <div className="flex space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setShowAddModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Create Event
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Events