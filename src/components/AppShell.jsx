import React from 'react'
import { 
  Home, 
  Video, 
  Layers, 
  Image, 
  Calendar, 
  DollarSign, 
  BarChart3, 
  Settings,
  User,
  Bell
} from 'lucide-react'

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'templates', label: 'Templates', icon: Layers },
  { id: 'media', label: 'Media Library', icon: Image },
  { id: 'publish', label: 'Publishing', icon: Calendar },
  { id: 'monetization', label: 'Monetization', icon: DollarSign },
]

export const AppShell = ({ children, activeView, onViewChange }) => {
  return (
    <div className="min-h-screen bg-dark-bg flex">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-surface border-r border-dark-surface-light">
        <div className="p-6">
          <div className="flex items-center space-x-2">
            <Video className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-bold text-dark-text">VidFlow</h1>
          </div>
        </div>
        
        <nav className="px-4 space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeView === item.id
                    ? 'bg-primary text-white'
                    : 'text-dark-text-secondary hover:text-dark-text hover:bg-dark-surface-light'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-dark-surface border-b border-dark-surface-light flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold text-dark-text capitalize">
              {activeView === 'dashboard' ? 'Content Dashboard' : activeView}
            </h2>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="btn-primary">
              + Create Video
            </button>
            <button className="p-2 text-dark-text-secondary hover:text-dark-text">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-dark-text-secondary hover:text-dark-text">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}