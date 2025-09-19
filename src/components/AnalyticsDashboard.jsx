import React from 'react'
import { Eye, TrendingUp, Users, DollarSign } from 'lucide-react'

const MetricCard = ({ title, value, change, icon: Icon, color = 'text-primary' }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-dark-text-secondary text-sm">{title}</p>
          <p className="text-2xl font-bold text-dark-text">{value}</p>
          {change && (
            <p className={`text-sm ${change > 0 ? 'text-green-500' : 'text-red-500'}`}>
              {change > 0 ? '+' : ''}{change}% from last week
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-dark-surface-light ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  )
}

const PlatformBreakdown = ({ platforms }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-dark-text mb-4">Platform Performance</h3>
      <div className="space-y-3">
        {platforms.map((platform) => (
          <div key={platform.platform} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-dark-text">{platform.platform}</span>
            </div>
            <div className="text-right">
              <p className="text-dark-text font-medium">{platform.views.toLocaleString()}</p>
              <p className="text-dark-text-secondary text-sm">{platform.percentage}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const PerformanceChart = ({ data }) => {
  const maxViews = Math.max(...data.map(d => d.views))
  
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-dark-text mb-4">Weekly Performance</h3>
      <div className="h-64 flex items-end space-x-2">
        {data.map((day, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div 
              className="w-full bg-primary rounded-t-sm"
              style={{ height: `${(day.views / maxViews) * 200}px` }}
            ></div>
            <p className="text-dark-text-secondary text-xs mt-2">
              {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export const AnalyticsDashboard = ({ analytics }) => {
  if (!analytics.totalViews) return null
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-dark-text">Analytics Overview</h2>
      
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Views"
          value={analytics.totalViews.toLocaleString()}
          change={analytics.weeklyGrowth}
          icon={Eye}
          color="text-blue-500"
        />
        <MetricCard
          title="Avg Engagement"
          value={`${analytics.totalEngagement}%`}
          change={2.3}
          icon={TrendingUp}
          color="text-green-500"
        />
        <MetricCard
          title="Subscribers"
          value="12.4K"
          change={8.1}
          icon={Users}
          color="text-purple-500"
        />
        <MetricCard
          title="Revenue"
          value="$2,340"
          change={15.2}
          icon={DollarSign}
          color="text-yellow-500"
        />
      </div>

      {/* Charts and Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart data={analytics.performanceHistory} />
        <PlatformBreakdown platforms={analytics.platformBreakdown} />
      </div>

      {/* Top Performing Video */}
      {analytics.topPerformingVideo && (
        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Top Performing Video</h3>
          <div className="flex items-center space-x-4">
            <img 
              src={analytics.topPerformingVideo.thumbnail} 
              alt={analytics.topPerformingVideo.title}
              className="w-24 h-16 object-cover rounded"
            />
            <div>
              <h4 className="font-medium text-dark-text">{analytics.topPerformingVideo.title}</h4>
              <p className="text-dark-text-secondary text-sm">{analytics.topPerformingVideo.views.toLocaleString()} views</p>
              <p className="text-green-500 text-sm">{analytics.topPerformingVideo.engagement}% engagement</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}