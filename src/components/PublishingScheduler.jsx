import React, { useState } from 'react'
import { Calendar, Clock, Globe, Plus } from 'lucide-react'

const ScheduledItem = ({ video, platform, scheduledTime, status }) => {
  return (
    <div className="card">
      <div className="flex items-center space-x-4">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-16 h-12 object-cover rounded"
        />
        <div className="flex-1">
          <h3 className="font-medium text-dark-text">{video.title}</h3>
          <p className="text-dark-text-secondary text-sm">{platform}</p>
        </div>
        <div className="text-right">
          <p className="text-dark-text text-sm">{new Date(scheduledTime).toLocaleDateString()}</p>
          <p className="text-dark-text-secondary text-sm">{new Date(scheduledTime).toLocaleTimeString()}</p>
        </div>
        <div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            status === 'scheduled' ? 'bg-blue-500 text-white' :
            status === 'published' ? 'bg-green-500 text-white' :
            'bg-yellow-500 text-white'
          }`}>
            {status}
          </span>
        </div>
      </div>
    </div>
  )
}

export const PublishingScheduler = ({ videos }) => {
  const [selectedVideo, setSelectedVideo] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState([])
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  
  const platforms = [
    { id: 'youtube', name: 'YouTube', color: 'bg-red-500' },
    { id: 'instagram', name: 'Instagram', color: 'bg-pink-500' },
    { id: 'tiktok', name: 'TikTok', color: 'bg-black' },
    { id: 'linkedin', name: 'LinkedIn', color: 'bg-blue-600' },
    { id: 'twitter', name: 'Twitter', color: 'bg-blue-400' },
    { id: 'facebook', name: 'Facebook', color: 'bg-blue-700' }
  ]
  
  const scheduledItems = [
    {
      video: videos[0],
      platform: 'YouTube',
      scheduledTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
      status: 'scheduled'
    },
    {
      video: videos[1],
      platform: 'Instagram',
      scheduledTime: new Date(Date.now() + 48 * 60 * 60 * 1000),
      status: 'scheduled'
    },
    {
      video: videos[4],
      platform: 'TikTok',
      scheduledTime: new Date(Date.now() - 12 * 60 * 60 * 1000),
      status: 'published'
    }
  ]
  
  const handlePlatformToggle = (platformId) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-dark-text">Publishing & Scheduling</h2>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Schedule New</span>
        </button>
      </div>
      
      <div className="grid grid-cols-12 gap-6">
        {/* Scheduling Form */}
        <div className="col-span-4">
          <div className="card">
            <h3 className="font-semibold text-dark-text mb-4">Schedule Publication</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-dark-text-secondary text-sm mb-2">Select Video</label>
                <select 
                  value={selectedVideo}
                  onChange={(e) => setSelectedVideo(e.target.value)}
                  className="input w-full"
                >
                  <option value="">Choose a video...</option>
                  {videos.filter(v => v.status === 'published' || v.status === 'draft').map(video => (
                    <option key={video.videoId} value={video.videoId}>
                      {video.title}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-dark-text-secondary text-sm mb-2">Platforms</label>
                <div className="grid grid-cols-2 gap-2">
                  {platforms.map(platform => (
                    <button
                      key={platform.id}
                      onClick={() => handlePlatformToggle(platform.id)}
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        selectedPlatforms.includes(platform.id)
                          ? 'border-primary bg-primary/10'
                          : 'border-dark-surface-light bg-dark-surface-light'
                      }`}
                    >
                      <div className={`w-4 h-4 ${platform.color} rounded mx-auto mb-1`}></div>
                      <p className="text-dark-text text-xs">{platform.name}</p>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-dark-text-secondary text-sm mb-1">Date</label>
                  <input 
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label className="block text-dark-text-secondary text-sm mb-1">Time</label>
                  <input 
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="input w-full"
                  />
                </div>
              </div>
              
              <button className="btn-primary w-full">
                Schedule Publication
              </button>
            </div>
          </div>
        </div>
        
        {/* Scheduled Items */}
        <div className="col-span-8">
          <div className="space-y-4">
            <h3 className="font-semibold text-dark-text">Scheduled Publications</h3>
            
            <div className="space-y-3">
              {scheduledItems.map((item, index) => (
                <ScheduledItem key={index} {...item} />
              ))}
            </div>
            
            {scheduledItems.length === 0 && (
              <div className="card text-center py-8">
                <Calendar className="w-12 h-12 text-dark-text-secondary mx-auto mb-3" />
                <p className="text-dark-text-secondary">No scheduled publications</p>
                <p className="text-dark-text-secondary text-sm">Schedule your first video to get started</p>
              </div>
            )}
          </div>
          
          {/* Quick Actions */}
          <div className="mt-6 grid grid-cols-3 gap-4">
            <button className="card text-center py-4 hover:bg-dark-surface-light transition-colors">
              <Globe className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-dark-text font-medium">Publish Now</p>
              <p className="text-dark-text-secondary text-sm">Instant publication</p>
            </button>
            
            <button className="card text-center py-4 hover:bg-dark-surface-light transition-colors">
              <Clock className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="text-dark-text font-medium">Optimal Times</p>
              <p className="text-dark-text-secondary text-sm">AI-suggested schedule</p>
            </button>
            
            <button className="card text-center py-4 hover:bg-dark-surface-light transition-colors">
              <Calendar className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
              <p className="text-dark-text font-medium">Bulk Schedule</p>
              <p className="text-dark-text-secondary text-sm">Schedule multiple videos</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}