import React from 'react'
import { useGuild } from '../context/GuildContext'
import Card from '../components/Card'
import { Users, Calendar, MessageSquare, Trophy, TrendingUp, DollarSign } from 'lucide-react'

const Dashboard = () => {
  const { guild, members, events, sponsors, forumTopics } = useGuild()

  const stats = [
    {
      name: 'Total Members',
      value: members.length,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+12%',
      changeType: 'increase'
    },
    {
      name: 'Upcoming Events',
      value: events.filter(e => new Date(e.startTime) > new Date()).length,
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: '+3',
      changeType: 'increase'
    },
    {
      name: 'Active Discussions',
      value: forumTopics.length,
      icon: MessageSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: '+2',
      changeType: 'increase'
    },
    {
      name: 'Sponsors',
      value: sponsors.length,
      icon: Trophy,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      change: '+1',
      changeType: 'increase'
    }
  ]

  const recentEvents = events
    .filter(e => new Date(e.startTime) > new Date())
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
    .slice(0, 3)

  const recentTopics = forumTopics
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-text-secondary">Welcome back to {guild.name}</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <span>Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.name} variant="compact">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-green-600" />
                  <span className="text-xs text-green-600">{stat.change}</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Events</h3>
            <Calendar className="h-5 w-5 text-text-secondary" />
          </div>
          <div className="space-y-3">
            {recentEvents.length > 0 ? (
              recentEvents.map((event) => (
                <div key={event.eventId} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{event.title}</p>
                    <p className="text-xs text-text-secondary">
                      {new Date(event.startTime).toLocaleDateString()} at {new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    <p className="text-xs text-text-secondary">{event.location}</p>
                  </div>
                  <div className="text-xs text-text-secondary">
                    {event.registrations.length}/{event.capacity}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-text-secondary text-center py-8">No upcoming events</p>
            )}
          </div>
        </Card>

        {/* Recent Discussions */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Discussions</h3>
            <MessageSquare className="h-5 w-5 text-text-secondary" />
          </div>
          <div className="space-y-3">
            {recentTopics.length > 0 ? (
              recentTopics.map((topic) => (
                <div key={topic.topicId} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{topic.title}</p>
                    <p className="text-xs text-text-secondary">
                      {new Date(topic.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-xs text-text-secondary">
                    {topic.posts.length} replies
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-text-secondary text-center py-8">No recent discussions</p>
            )}
          </div>
        </Card>

        {/* Revenue Overview */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Overview</h3>
            <DollarSign className="h-5 w-5 text-text-secondary" />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Monthly Dues</span>
              <span className="text-sm font-medium">$1,240</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Event Fees</span>
              <span className="text-sm font-medium">$890</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Sponsorships</span>
              <span className="text-sm font-medium">$750</span>
            </div>
            <hr className="border-gray-200" />
            <div className="flex justify-between items-center font-medium">
              <span className="text-gray-900">Total This Month</span>
              <span className="text-lg text-primary">$2,880</span>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-3 text-left rounded-lg border border-gray-200 hover:border-primary hover:bg-primary/5 transition-colors">
              <Users className="h-5 w-5 text-primary mb-2" />
              <p className="text-sm font-medium text-gray-900">Add Member</p>
              <p className="text-xs text-text-secondary">Invite new members</p>
            </button>
            <button className="p-3 text-left rounded-lg border border-gray-200 hover:border-primary hover:bg-primary/5 transition-colors">
              <Calendar className="h-5 w-5 text-primary mb-2" />
              <p className="text-sm font-medium text-gray-900">Create Event</p>
              <p className="text-xs text-text-secondary">Schedule new event</p>
            </button>
            <button className="p-3 text-left rounded-lg border border-gray-200 hover:border-primary hover:bg-primary/5 transition-colors">
              <MessageSquare className="h-5 w-5 text-primary mb-2" />
              <p className="text-sm font-medium text-gray-900">New Topic</p>
              <p className="text-xs text-text-secondary">Start discussion</p>
            </button>
            <button className="p-3 text-left rounded-lg border border-gray-200 hover:border-primary hover:bg-primary/5 transition-colors">
              <Trophy className="h-5 w-5 text-primary mb-2" />
              <p className="text-sm font-medium text-gray-900">Add Sponsor</p>
              <p className="text-xs text-text-secondary">Manage sponsors</p>
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard