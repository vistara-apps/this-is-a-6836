import React, { useState } from 'react'
import { useGuild } from '../context/GuildContext'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { Plus, ExternalLink, Crown, Award, Star } from 'lucide-react'

const Sponsors = () => {
  const { sponsors, addSponsor } = useGuild()
  const [showAddModal, setShowAddModal] = useState(false)
  const [newSponsor, setNewSponsor] = useState({
    sponsorName: '',
    logoUrl: '',
    websiteUrl: '',
    tier: 'Bronze',
    amount: 100
  })

  const handleAddSponsor = (e) => {
    e.preventDefault()
    if (newSponsor.sponsorName) {
      addSponsor(newSponsor)
      setNewSponsor({
        sponsorName: '',
        logoUrl: '',
        websiteUrl: '',
        tier: 'Bronze',
        amount: 100
      })
      setShowAddModal(false)
    }
  }

  const getTierIcon = (tier) => {
    switch (tier) {
      case 'Gold': return <Crown className="h-5 w-5 text-yellow-500" />
      case 'Silver': return <Award className="h-5 w-5 text-gray-400" />
      case 'Bronze': return <Star className="h-5 w-5 text-orange-500" />
      default: return <Star className="h-5 w-5 text-gray-400" />
    }
  }

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Gold': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'Silver': return 'bg-gray-100 text-gray-800 border-gray-200'
      case 'Bronze': return 'bg-orange-100 text-orange-800 border-orange-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const sponsorsByTier = sponsors.reduce((acc, sponsor) => {
    const tier = sponsor.tier
    if (!acc[tier]) acc[tier] = []
    acc[tier].push(sponsor)
    return acc
  }, {})

  const totalSponsorship = sponsors.reduce((total, sponsor) => total + sponsor.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sponsors & Partners</h1>
          <p className="text-text-secondary">Manage relationships with guild sponsors and partners</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="self-start sm:self-auto">
          <Plus className="h-4 w-4 mr-2" />
          Add Sponsor
        </Button>
      </div>

      {/* Sponsorship Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="compact">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Crown className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Sponsors</p>
              <p className="text-xl font-bold text-gray-900">{sponsors.length}</p>
            </div>
          </div>
        </Card>
        <Card variant="compact">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Award className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Value</p>
              <p className="text-xl font-bold text-gray-900">${totalSponsorship.toLocaleString()}</p>
            </div>
          </div>
        </Card>
        <Card variant="compact">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Star className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Gold Tier</p>
              <p className="text-xl font-bold text-gray-900">
                {sponsorsByTier.Gold?.length || 0}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Sponsors by Tier */}
      {['Gold', 'Silver', 'Bronze'].map((tier) => {
        const tierSponsors = sponsorsByTier[tier] || []
        if (tierSponsors.length === 0) return null

        return (
          <div key={tier}>
            <div className="flex items-center space-x-2 mb-4">
              {getTierIcon(tier)}
              <h2 className="text-xl font-semibold text-gray-900">{tier} Sponsors</h2>
              <span className="text-sm text-text-secondary">({tierSponsors.length})</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tierSponsors.map((sponsor) => (
                <Card key={sponsor.sponsorshipId} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                        {sponsor.logoUrl || '🏢'}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{sponsor.sponsorName}</h3>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getTierColor(sponsor.tier)}`}>
                          {sponsor.tier} Sponsor
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">Sponsorship Value</span>
                      <span className="font-medium text-gray-900">${sponsor.amount.toLocaleString()}</span>
                    </div>
                    {sponsor.websiteUrl && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">Website</span>
                        <a
                          href={sponsor.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1 text-primary hover:text-primary/80 text-sm"
                        >
                          <span>Visit</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Edit Details
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      View Benefits
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )
      })}

      {/* No Sponsors State */}
      {sponsors.length === 0 && (
        <Card className="p-12 text-center">
          <Crown className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No sponsors yet</h3>
          <p className="text-text-secondary mb-4">Start building partnerships to support your guild's activities.</p>
          <Button onClick={() => setShowAddModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add First Sponsor
          </Button>
        </Card>
      )}

      {/* Sponsorship Benefits */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sponsorship Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Crown className="h-6 w-6 text-yellow-600" />
            </div>
            <h4 className="font-medium text-gray-900 mb-2">Gold Sponsors</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Logo on all event materials</li>
              <li>• Featured homepage placement</li>
              <li>• Speaking opportunities</li>
              <li>• Premium networking access</li>
            </ul>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Award className="h-6 w-6 text-gray-600" />
            </div>
            <h4 className="font-medium text-gray-900 mb-2">Silver Sponsors</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Logo on select materials</li>
              <li>• Website listing</li>
              <li>• Event networking access</li>
              <li>• Newsletter mentions</li>
            </ul>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Star className="h-6 w-6 text-orange-600" />
            </div>
            <h4 className="font-medium text-gray-900 mb-2">Bronze Sponsors</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Website directory listing</li>
              <li>• Newsletter recognition</li>
              <li>• Event participation</li>
              <li>• Community support</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Add Sponsor Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Sponsor"
      >
        <form onSubmit={handleAddSponsor} className="space-y-4">
          <Input
            label="Sponsor Name"
            value={newSponsor.sponsorName}
            onChange={(e) => setNewSponsor({ ...newSponsor, sponsorName: e.target.value })}
            required
          />
          <Input
            label="Logo/Emoji"
            value={newSponsor.logoUrl}
            onChange={(e) => setNewSponsor({ ...newSponsor, logoUrl: e.target.value })}
            placeholder="🏢 or image URL"
          />
          <Input
            label="Website URL"
            type="url"
            value={newSponsor.websiteUrl}
            onChange={(e) => setNewSponsor({ ...newSponsor, websiteUrl: e.target.value })}
            placeholder="https://example.com"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Sponsorship Tier
              </label>
              <select
                value={newSponsor.tier}
                onChange={(e) => setNewSponsor({ ...newSponsor, tier: e.target.value })}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="Bronze">Bronze</option>
                <option value="Silver">Silver</option>
                <option value="Gold">Gold</option>
              </select>
            </div>
            <Input
              label="Sponsorship Amount ($)"
              type="number"
              min="0"
              value={newSponsor.amount}
              onChange={(e) => setNewSponsor({ ...newSponsor, amount: parseInt(e.target.value) || 0 })}
              required
            />
          </div>
          <div className="flex space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setShowAddModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add Sponsor
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Sponsors