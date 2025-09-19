import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { VideoGrid } from './components/VideoGrid'
import { AnalyticsDashboard } from './components/AnalyticsDashboard'
import { VideoEditor } from './components/VideoEditor'
import { TemplateSelector } from './components/TemplateSelector'
import { MediaLibraryBrowser } from './components/MediaLibraryBrowser'
import { PublishingScheduler } from './components/PublishingScheduler'
import { MonetizationSettings } from './components/MonetizationSettings'
import { useAppData } from './hooks/useAppData'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)
  const { projects, videos, templates, mediaLibrary, analytics } = useAppData()

  const renderMainContent = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <VideoGrid 
              videos={videos} 
              onEditVideo={(video) => {
                setSelectedProject(video.projectId)
                setActiveView('editor')
              }}
            />
            <AnalyticsDashboard analytics={analytics} />
          </div>
        )
      case 'templates':
        return (
          <TemplateSelector 
            templates={templates}
            onSelectTemplate={(template) => {
              setActiveView('editor')
            }}
          />
        )
      case 'media':
        return <MediaLibraryBrowser items={mediaLibrary} />
      case 'editor':
        return (
          <VideoEditor 
            projectId={selectedProject}
            templates={templates}
            mediaLibrary={mediaLibrary}
            onBack={() => setActiveView('dashboard')}
          />
        )
      case 'publish':
        return <PublishingScheduler videos={videos} />
      case 'monetization':
        return <MonetizationSettings />
      default:
        return null
    }
  }

  return (
    <AppShell 
      activeView={activeView}
      onViewChange={setActiveView}
    >
      {renderMainContent()}
    </AppShell>
  )
}

export default App