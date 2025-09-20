import React, { useState } from 'react'
import { useGuild } from '../context/GuildContext'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { Plus, MessageSquare, Clock, User } from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'

const Forums = () => {
  const { forumTopics, members, addForumTopic, addPost } = useGuild()
  const [showNewTopicModal, setShowNewTopicModal] = useState(false)
  const [showTopicModal, setShowTopicModal] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [newTopic, setNewTopic] = useState({ title: '' })
  const [newPost, setNewPost] = useState('')

  const handleCreateTopic = (e) => {
    e.preventDefault()
    if (newTopic.title) {
      addForumTopic(newTopic)
      setNewTopic({ title: '' })
      setShowNewTopicModal(false)
    }
  }

  const handleAddPost = (e) => {
    e.preventDefault()
    if (newPost.trim() && selectedTopic) {
      addPost(selectedTopic.topicId, newPost, '1') // Using user ID '1' as current user
      setNewPost('')
    }
  }

  const openTopic = (topic) => {
    setSelectedTopic(topic)
    setShowTopicModal(true)
  }

  const getMemberName = (userId) => {
    const member = members.find(m => m.userId === userId)
    return member ? member.name : 'Unknown User'
  }

  const sortedTopics = forumTopics.sort((a, b) => {
    const aLastPost = a.posts.length > 0 ? new Date(a.posts[a.posts.length - 1].createdAt) : new Date(a.createdAt)
    const bLastPost = b.posts.length > 0 ? new Date(b.posts[b.posts.length - 1].createdAt) : new Date(b.createdAt)
    return bLastPost - aLastPost
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Community Forums</h1>
          <p className="text-text-secondary">Engage in discussions with fellow guild members</p>
        </div>
        <Button onClick={() => setShowNewTopicModal(true)} className="self-start sm:self-auto">
          <Plus className="h-4 w-4 mr-2" />
          New Topic
        </Button>
      </div>

      {/* Forum Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="compact">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <MessageSquare className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Topics</p>
              <p className="text-xl font-bold text-gray-900">{forumTopics.length}</p>
            </div>
          </div>
        </Card>
        <Card variant="compact">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <User className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Posts</p>
              <p className="text-xl font-bold text-gray-900">
                {forumTopics.reduce((total, topic) => total + topic.posts.length, 0)}
              </p>
            </div>
          </div>
        </Card>
        <Card variant="compact">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Active Today</p>
              <p className="text-xl font-bold text-gray-900">
                {forumTopics.filter(topic => {
                  const today = new Date()
                  const topicDate = new Date(topic.createdAt)
                  return topicDate.toDateString() === today.toDateString()
                }).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Topics List */}
      <Card className="overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Discussion Topics</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {sortedTopics.length > 0 ? (
            sortedTopics.map((topic) => {
              const lastPost = topic.posts.length > 0 ? topic.posts[topic.posts.length - 1] : null
              const lastActivity = lastPost ? new Date(lastPost.createdAt) : new Date(topic.createdAt)

              return (
                <div
                  key={topic.topicId}
                  onClick={() => openTopic(topic)}
                  className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 hover:text-primary transition-colors">
                        {topic.title}
                      </h3>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-text-secondary">
                        <span>Started {formatDistanceToNow(new Date(topic.createdAt))} ago</span>
                        <span>•</span>
                        <span>{topic.posts.length} replies</span>
                        {lastPost && (
                          <>
                            <span>•</span>
                            <span>Last reply by {getMemberName(lastPost.userId)}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="text-right text-sm text-text-secondary ml-4">
                      <p>{format(lastActivity, 'MMM d')}</p>
                      <p>{format(lastActivity, 'h:mm a')}</p>
                    </div>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="p-12 text-center">
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No discussions yet</h3>
              <p className="text-text-secondary mb-4">Be the first to start a conversation!</p>
              <Button onClick={() => setShowNewTopicModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Start Discussion
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* New Topic Modal */}
      <Modal
        isOpen={showNewTopicModal}
        onClose={() => setShowNewTopicModal(false)}
        title="Create New Topic"
      >
        <form onSubmit={handleCreateTopic} className="space-y-4">
          <Input
            label="Topic Title"
            value={newTopic.title}
            onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
            placeholder="What would you like to discuss?"
            required
          />
          <div className="flex space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setShowNewTopicModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Create Topic
            </Button>
          </div>
        </form>
      </Modal>

      {/* Topic Discussion Modal */}
      <Modal
        isOpen={showTopicModal}
        onClose={() => setShowTopicModal(false)}
        title={selectedTopic?.title || 'Discussion'}
        size="xl"
      >
        {selectedTopic && (
          <div className="space-y-6">
            {/* Topic Info */}
            <div className="pb-4 border-b border-gray-200">
              <p className="text-sm text-text-secondary">
                Started {formatDistanceToNow(new Date(selectedTopic.createdAt))} ago • {selectedTopic.posts.length} replies
              </p>
            </div>

            {/* Posts */}
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {selectedTopic.posts.length > 0 ? (
                selectedTopic.posts.map((post) => (
                  <div key={post.postId} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                        {getMemberName(post.userId).charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-gray-900">{getMemberName(post.userId)}</span>
                          <span className="text-xs text-text-secondary">
                            {formatDistanceToNow(new Date(post.createdAt))} ago
                          </span>
                        </div>
                        <p className="text-gray-700">{post.content}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-text-secondary py-8">No replies yet. Be the first to comment!</p>
              )}
            </div>

            {/* Add Reply */}
            <form onSubmit={handleAddPost} className="space-y-4 pt-4 border-t border-gray-200">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Add a reply
                </label>
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  rows={3}
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Share your thoughts..."
                  required
                />
              </div>
              <div className="flex space-x-3">
                <Button type="button" variant="outline" onClick={() => setShowTopicModal(false)} className="flex-1">
                  Close
                </Button>
                <Button type="submit" className="flex-1">
                  Post Reply
                </Button>
              </div>
            </form>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Forums