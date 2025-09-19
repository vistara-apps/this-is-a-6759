import React, { useState } from 'react'
import { Play, Star } from 'lucide-react'

const TemplateCard = ({ template, onSelect }) => {
  return (
    <div className="card group cursor-pointer hover:bg-dark-surface-light transition-colors" onClick={() => onSelect(template)}>
      <div className="relative">
        <img 
          src={template.previewUrl} 
          alt={template.name}
          className="w-full h-40 object-cover rounded-md"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity rounded-md flex items-center justify-center">
          <Play className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="absolute top-2 right-2">
          <div className="bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
            <Star className="w-3 h-3 fill-current" />
            <span>Pro</span>
          </div>
        </div>
      </div>
      
      <div className="mt-3">
        <h3 className="font-semibold text-dark-text">{template.name}</h3>
        <p className="text-dark-text-secondary text-sm mt-1">{template.description}</p>
        <div className="mt-2">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary text-white">
            {template.type}
          </span>
        </div>
      </div>
    </div>
  )
}

export const TemplateSelector = ({ templates, onSelectTemplate }) => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  
  const categories = [
    { id: 'all', label: 'All Templates' },
    { id: 'marketing', label: 'Marketing' },
    { id: 'social', label: 'Social Media' },
    { id: 'educational', label: 'Educational' },
    { id: 'social-proof', label: 'Social Proof' }
  ]
  
  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(t => t.type === selectedCategory)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-dark-text">Video Templates</h2>
        <button className="btn-primary">
          + Create Custom Template
        </button>
      </div>
      
      {/* Category Filter */}
      <div className="flex items-center space-x-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-dark-surface-light text-dark-text hover:bg-dark-surface-light/80'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
      
      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTemplates.map((template) => (
          <TemplateCard 
            key={template.templateId} 
            template={template} 
            onSelect={onSelectTemplate}
          />
        ))}
      </div>
    </div>
  )
}