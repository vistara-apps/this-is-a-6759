import React from 'react'
import { Play, MoreHorizontal, Eye, ThumbsUp, MessageCircle, Share } from 'lucide-react'

const StatusBadge = ({ status }) => {
  const statusConfig = {
    published: { color: 'bg-green-500', text: 'Published' },
    draft: { color: 'bg-yellow-500', text: 'Draft' },
    processing: { color: 'bg-blue-500', text: 'Processing' },
    scheduled: { color: 'bg-purple-500', text: 'Scheduled' }
  }
  
  const config = statusConfig[status] || statusConfig.draft
  
  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${config.color}`}>
      {config.text}
    </span>
  )
}

const VideoCard = ({ video, onEdit }) => {
  return (
    <div className="card group cursor-pointer hover:bg-dark-surface-light transition-colors" onClick={() => onEdit(video)}>
      <div className="relative">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-48 object-cover rounded-md"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity rounded-md flex items-center justify-center">
          <Play className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="absolute top-2 right-2">
          <span className="bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
            {video.duration}
          </span>
        </div>
      </div>
      
      <div className="mt-4">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-dark-text line-clamp-2">{video.title}</h3>
          <button className="p-1 text-dark-text-secondary hover:text-dark-text">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
        
        <p className="text-dark-text-secondary text-sm mt-1 line-clamp-2">{video.description}</p>
        
        <div className="flex items-center justify-between mt-3">
          <StatusBadge status={video.status} />
          <div className="flex items-center space-x-4 text-dark-text-secondary text-sm">
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{video.views.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <ThumbsUp className="w-4 h-4" />
              <span>{video.performanceMetrics.likes}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const VideoGrid = ({ videos, onEditVideo }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-dark-text">Recent Videos</h2>
        <div className="flex items-center space-x-3">
          <select className="input">
            <option>All Projects</option>
            <option>Product Launch Campaign</option>
            <option>Social Media Series</option>
          </select>
          <select className="input">
            <option>All Status</option>
            <option>Published</option>
            <option>Draft</option>
            <option>Processing</option>
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <VideoCard 
            key={video.videoId} 
            video={video} 
            onEdit={onEditVideo}
          />
        ))}
      </div>
    </div>
  )
}