import { useState, useEffect } from 'react'

// Mock data generator
const generateMockData = () => {
  const projects = [
    { projectId: '1', userId: 'user1', projectName: 'Product Launch Campaign', createdAt: new Date('2024-01-15'), updatedAt: new Date('2024-01-20') },
    { projectId: '2', userId: 'user1', projectName: 'Social Media Series', createdAt: new Date('2024-01-10'), updatedAt: new Date('2024-01-18') },
  ]

  const videos = [
    {
      videoId: '1',
      projectId: '1',
      title: 'Product Demo Video',
      description: 'Showcase our latest product features',
      status: 'published',
      thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=225&fit=crop',
      duration: '2:34',
      views: 12500,
      engagement: 8.2,
      creationDate: new Date('2024-01-15'),
      performanceMetrics: { views: 12500, likes: 450, shares: 89, comments: 156 }
    },
    {
      videoId: '2',
      projectId: '1',
      title: 'Customer Testimonial',
      description: 'Real customer success stories',
      status: 'published',
      thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=225&fit=crop',
      duration: '1:45',
      views: 8900,
      engagement: 9.1,
      creationDate: new Date('2024-01-16'),
      performanceMetrics: { views: 8900, likes: 567, shares: 123, comments: 89 }
    },
    {
      videoId: '3',
      projectId: '2',
      title: 'Behind the Scenes',
      description: 'Company culture and team',
      status: 'draft',
      thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=225&fit=crop',
      duration: '3:12',
      views: 0,
      engagement: 0,
      creationDate: new Date('2024-01-18'),
      performanceMetrics: { views: 0, likes: 0, shares: 0, comments: 0 }
    },
    {
      videoId: '4',
      projectId: '2',
      title: 'Tutorial Series Ep 1',
      description: 'How to get started guide',
      status: 'processing',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop',
      duration: '4:28',
      views: 3400,
      engagement: 7.5,
      creationDate: new Date('2024-01-19'),
      performanceMetrics: { views: 3400, likes: 234, shares: 45, comments: 67 }
    },
    {
      videoId: '5',
      projectId: '1',
      title: 'Brand Story',
      description: 'Our company journey',
      status: 'published',
      thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=225&fit=crop',
      duration: '2:56',
      views: 15600,
      engagement: 8.8,
      creationDate: new Date('2024-01-20'),
      performanceMetrics: { views: 15600, likes: 789, shares: 156, comments: 234 }
    },
    {
      videoId: '6',
      projectId: '2',
      title: 'Product Announcement',
      description: 'Exciting new features reveal',
      status: 'scheduled',
      thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=225&fit=crop',
      duration: '1:23',
      views: 0,
      engagement: 0,
      creationDate: new Date('2024-01-21'),
      performanceMetrics: { views: 0, likes: 0, shares: 0, comments: 0 }
    }
  ]

  const templates = [
    {
      templateId: '1',
      name: 'Product Launch',
      type: 'marketing',
      previewUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop',
      description: 'Perfect for announcing new products'
    },
    {
      templateId: '2',
      name: 'Social Media Story',
      type: 'social',
      previewUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop',
      description: 'Engaging story format for social platforms'
    },
    {
      templateId: '3',
      name: 'Tutorial Video',
      type: 'educational',
      previewUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop',
      description: 'Step-by-step tutorial layout'
    },
    {
      templateId: '4',
      name: 'Testimonial',
      type: 'social-proof',
      previewUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=225&fit=crop',
      description: 'Customer testimonial format'
    }
  ]

  const mediaLibrary = [
    {
      itemId: '1',
      name: 'Corporate Headshots',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
      tags: ['people', 'business', 'professional']
    },
    {
      itemId: '2',
      name: 'Office Environment',
      type: 'video',
      url: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=300&h=200&fit=crop',
      tags: ['office', 'workspace', 'business']
    },
    {
      itemId: '3',
      name: 'Product Shots',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
      tags: ['product', 'technology', 'gadget']
    },
    {
      itemId: '4',
      name: 'Team Meeting',
      type: 'video',
      url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&h=200&fit=crop',
      tags: ['team', 'collaboration', 'meeting']
    }
  ]

  const analytics = {
    totalViews: 40400,
    totalEngagement: 8.1,
    topPerformingVideo: videos[4],
    weeklyGrowth: 12.5,
    platformBreakdown: [
      { platform: 'YouTube', views: 18500, percentage: 45.8 },
      { platform: 'Instagram', views: 12200, percentage: 30.2 },
      { platform: 'TikTok', views: 6800, percentage: 16.8 },
      { platform: 'LinkedIn', views: 2900, percentage: 7.2 }
    ],
    performanceHistory: [
      { date: '2024-01-15', views: 1200, engagement: 7.8 },
      { date: '2024-01-16', views: 2100, engagement: 8.2 },
      { date: '2024-01-17', views: 1800, engagement: 7.9 },
      { date: '2024-01-18', views: 2800, engagement: 8.5 },
      { date: '2024-01-19', views: 3200, engagement: 8.9 },
      { date: '2024-01-20', views: 4100, engagement: 9.1 },
      { date: '2024-01-21', views: 3800, engagement: 8.7 }
    ]
  }

  return { projects, videos, templates, mediaLibrary, analytics }
}

export const useAppData = () => {
  const [data, setData] = useState(null)

  useEffect(() => {
    // Simulate API call
    const mockData = generateMockData()
    setData(mockData)
  }, [])

  return data || { projects: [], videos: [], templates: [], mediaLibrary: [], analytics: {} }
}