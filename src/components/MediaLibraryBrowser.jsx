import React, { useState } from 'react'
import { Search, Upload, Image, Video, Filter } from 'lucide-react'

const MediaItem = ({ item, onSelect }) => {
  return (
    <div className="card group cursor-pointer hover:bg-dark-surface-light transition-colors" onClick={() => onSelect(item)}>
      <div className="relative">
        <img 
          src={item.url} 
          alt={item.name}
          className="w-full h-32 object-cover rounded-md"
        />
        <div className="absolute top-2 left-2">
          <div className="bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
            {item.type === 'video' ? <Video className="w-3 h-3" /> : <Image className="w-3 h-3" />}
            <span>{item.type}</span>
          </div>
        </div>
      </div>
      
      <div className="mt-3">
        <h3 className="font-medium text-dark-text text-sm">{item.name}</h3>
        <div className="flex flex-wrap gap-1 mt-2">
          {item.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-dark-surface-light text-dark-text-secondary">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export const MediaLibraryBrowser = ({ items }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = selectedType === 'all' || item.type === selectedType
    return matchesSearch && matchesType
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-dark-text">Media Library</h2>
        <button className="btn-primary flex items-center space-x-2">
          <Upload className="w-4 h-4" />
          <span>Upload Media</span>
        </button>
      </div>
      
      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search media library..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>
        
        <select 
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="input"
        >
          <option value="all">All Types</option>
          <option value="image">Images</option>
          <option value="video">Videos</option>
        </select>
        
        <button className="btn-secondary flex items-center space-x-2">
          <Filter className="w-4 h-4" />
          <span>More Filters</span>
        </button>
      </div>
      
      {/* Media Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {filteredItems.map((item) => (
          <MediaItem 
            key={item.itemId} 
            item={item} 
            onSelect={(item) => console.log('Selected media:', item)}
          />
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-dark-text-secondary">No media found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}