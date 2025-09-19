import React, { useState } from 'react'
import { ArrowLeft, Play, Pause, RotateCcw, Download, Share } from 'lucide-react'

export const VideoEditor = ({ projectId, templates, mediaLibrary, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration] = useState(120) // 2 minutes
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="btn-secondary flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <h2 className="text-2xl font-semibold text-dark-text">Video Editor</h2>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="btn-secondary">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <Share className="w-4 h-4" />
            <span>Publish</span>
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-12 gap-6">
        {/* Left Panel - Templates & Assets */}
        <div className="col-span-3 space-y-4">
          <div className="card">
            <h3 className="font-semibold text-dark-text mb-3">Templates</h3>
            <div className="grid grid-cols-2 gap-2">
              {templates.slice(0, 4).map((template) => (
                <div key={template.templateId} className="cursor-pointer">
                  <img 
                    src={template.previewUrl} 
                    alt={template.name}
                    className="w-full h-16 object-cover rounded"
                  />
                  <p className="text-xs text-dark-text-secondary mt-1">{template.name}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="card">
            <h3 className="font-semibold text-dark-text mb-3">Media Assets</h3>
            <div className="grid grid-cols-2 gap-2">
              {mediaLibrary.slice(0, 6).map((item) => (
                <div key={item.itemId} className="cursor-pointer">
                  <img 
                    src={item.url} 
                    alt={item.name}
                    className="w-full h-16 object-cover rounded"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Center Panel - Video Preview */}
        <div className="col-span-6">
          <div className="card">
            <div className="aspect-video bg-dark-surface-light rounded-lg flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg"></div>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4 hover:bg-opacity-30 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8 text-white" />
                ) : (
                  <Play className="w-8 h-8 text-white ml-1" />
                )}
              </button>
            </div>
            
            {/* Timeline */}
            <div className="mt-4 space-y-3">
              <div className="flex items-center space-x-3">
                <span className="text-dark-text-secondary text-sm">
                  {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}
                </span>
                <div className="flex-1 bg-dark-surface-light rounded-full h-2 relative">
                  <div 
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  ></div>
                </div>
                <span className="text-dark-text-secondary text-sm">
                  {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
                </span>
              </div>
              
              <div className="space-y-1">
                <div className="h-12 bg-primary/20 rounded flex items-center px-2">
                  <span className="text-dark-text text-sm">Video Track</span>
                </div>
                <div className="h-8 bg-accent/20 rounded flex items-center px-2">
                  <span className="text-dark-text text-sm">Audio Track</span>
                </div>
                <div className="h-6 bg-yellow-500/20 rounded flex items-center px-2">
                  <span className="text-dark-text text-sm">Text Overlay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Panel - Properties */}
        <div className="col-span-3 space-y-4">
          <div className="card">
            <h3 className="font-semibold text-dark-text mb-3">Properties</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-dark-text-secondary text-sm mb-1">Title</label>
                <input type="text" className="input w-full" placeholder="Video title" />
              </div>
              <div>
                <label className="block text-dark-text-secondary text-sm mb-1">Duration</label>
                <input type="text" className="input w-full" value="2:00" readOnly />
              </div>
              <div>
                <label className="block text-dark-text-secondary text-sm mb-1">Resolution</label>
                <select className="input w-full">
                  <option>1920x1080 (HD)</option>
                  <option>1280x720 (HD)</option>
                  <option>3840x2160 (4K)</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="card">
            <h3 className="font-semibold text-dark-text mb-3">Text & Graphics</h3>
            <div className="space-y-3">
              <button className="w-full btn-secondary text-left">Add Text</button>
              <button className="w-full btn-secondary text-left">Add Logo</button>
              <button className="w-full btn-secondary text-left">Add Shapes</button>
              <button className="w-full btn-secondary text-left">Add Transition</button>
            </div>
          </div>
          
          <div className="card">
            <h3 className="font-semibold text-dark-text mb-3">Audio</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-dark-text-secondary text-sm mb-1">Background Music</label>
                <select className="input w-full">
                  <option>None</option>
                  <option>Upbeat Corporate</option>
                  <option>Calm Ambient</option>
                  <option>Energetic Pop</option>
                </select>
              </div>
              <div>
                <label className="block text-dark-text-secondary text-sm mb-1">Volume</label>
                <input type="range" className="w-full" min="0" max="100" defaultValue="50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}