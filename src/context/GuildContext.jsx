import React, { createContext, useContext, useState } from 'react'

const GuildContext = createContext()

export const useGuild = () => {
  const context = useContext(GuildContext)
  if (!context) {
    throw new Error('useGuild must be used within a GuildProvider')
  }
  return context
}

export const GuildProvider = ({ children }) => {
  // Mock data - in real app this would come from API
  const [guild] = useState({
    guildId: '1',
    name: 'Photography Guild',
    description: 'A community of photography enthusiasts sharing knowledge and experiences',
    logoUrl: '📸',
    adminUserId: '1'
  })

  const [members, setMembers] = useState([
    {
      userId: '1',
      name: 'Alice Johnson',
      email: 'alice@example.com',
      membershipStatus: 'active',
      joinDate: '2024-01-15',
      paymentInfo: 'Premium'
    },
    {
      userId: '2',
      name: 'Bob Smith',
      email: 'bob@example.com',
      membershipStatus: 'active',
      joinDate: '2024-02-01',
      paymentInfo: 'Basic'
    },
    {
      userId: '3',
      name: 'Carol Wilson',
      email: 'carol@example.com',
      membershipStatus: 'pending',
      joinDate: '2024-03-10',
      paymentInfo: 'Premium'
    }
  ])

  const [events, setEvents] = useState([
    {
      eventId: '1',
      guildId: '1',
      title: 'Portrait Photography Workshop',
      description: 'Learn advanced portrait techniques with professional lighting',
      startTime: '2024-04-15T14:00:00',
      endTime: '2024-04-15T17:00:00',
      location: 'Downtown Studio',
      capacity: 20,
      isBookable: true,
      registrations: ['1', '2']
    },
    {
      eventId: '2',
      guildId: '1',
      title: 'Monthly Guild Meeting',
      description: 'Discuss upcoming events and share recent work',
      startTime: '2024-04-20T19:00:00',
      endTime: '2024-04-20T21:00:00',
      location: 'Community Center',
      capacity: 50,
      isBookable: true,
      registrations: ['1', '2', '3']
    }
  ])

  const [sponsors, setSponsors] = useState([
    {
      sponsorshipId: '1',
      guildId: '1',
      sponsorName: 'Camera World',
      logoUrl: '📷',
      websiteUrl: 'https://cameraworld.com',
      tier: 'Gold',
      amount: 500
    },
    {
      sponsorshipId: '2',
      guildId: '1',
      sponsorName: 'Photo Supplies Co',
      logoUrl: '🎯',
      websiteUrl: 'https://photosupplies.com',
      tier: 'Silver',
      amount: 250
    }
  ])

  const [forumTopics, setForumTopics] = useState([
    {
      topicId: '1',
      guildId: '1',
      title: 'Best Camera Settings for Night Photography',
      createdAt: '2024-03-15T10:00:00',
      posts: [
        {
          postId: '1',
          topicId: '1',
          userId: '1',
          content: 'I\'ve been experimenting with different ISO settings for night shots. What\'s everyone\'s sweet spot?',
          createdAt: '2024-03-15T10:00:00'
        },
        {
          postId: '2',
          topicId: '1',
          userId: '2',
          content: 'I usually stay around ISO 1600-3200 depending on the camera. Higher than that and noise becomes too much.',
          createdAt: '2024-03-15T14:30:00'
        }
      ]
    },
    {
      topicId: '2',
      guildId: '1',
      title: 'Upcoming Photo Walk Locations',
      createdAt: '2024-03-18T15:00:00',
      posts: [
        {
          postId: '3',
          topicId: '2',
          userId: '3',
          content: 'Anyone interested in a sunrise shoot at the harbor next weekend?',
          createdAt: '2024-03-18T15:00:00'
        }
      ]
    }
  ])

  const addMember = (member) => {
    const newMember = {
      ...member,
      userId: Date.now().toString(),
      joinDate: new Date().toISOString().split('T')[0]
    }
    setMembers(prev => [...prev, newMember])
  }

  const updateMember = (userId, updates) => {
    setMembers(prev => prev.map(member => 
      member.userId === userId ? { ...member, ...updates } : member
    ))
  }

  const addEvent = (event) => {
    const newEvent = {
      ...event,
      eventId: Date.now().toString(),
      guildId: guild.guildId,
      registrations: []
    }
    setEvents(prev => [...prev, newEvent])
  }

  const registerForEvent = (eventId, userId) => {
    setEvents(prev => prev.map(event => 
      event.eventId === eventId 
        ? { ...event, registrations: [...event.registrations, userId] }
        : event
    ))
  }

  const addSponsor = (sponsor) => {
    const newSponsor = {
      ...sponsor,
      sponsorshipId: Date.now().toString(),
      guildId: guild.guildId
    }
    setSponsors(prev => [...prev, newSponsor])
  }

  const addForumTopic = (topic) => {
    const newTopic = {
      ...topic,
      topicId: Date.now().toString(),
      guildId: guild.guildId,
      createdAt: new Date().toISOString(),
      posts: []
    }
    setForumTopics(prev => [...prev, newTopic])
  }

  const addPost = (topicId, content, userId) => {
    const newPost = {
      postId: Date.now().toString(),
      topicId,
      userId,
      content,
      createdAt: new Date().toISOString()
    }
    
    setForumTopics(prev => prev.map(topic =>
      topic.topicId === topicId
        ? { ...topic, posts: [...topic.posts, newPost] }
        : topic
    ))
  }

  const value = {
    guild,
    members,
    events,
    sponsors,
    forumTopics,
    addMember,
    updateMember,
    addEvent,
    registerForEvent,
    addSponsor,
    addForumTopic,
    addPost
  }

  return (
    <GuildContext.Provider value={value}>
      {children}
    </GuildContext.Provider>
  )
}