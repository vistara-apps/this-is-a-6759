import React, { useState } from 'react'
import { DollarSign, Users, Gift, CreditCard, TrendingUp, Settings } from 'lucide-react'

export const MonetizationSettings = () => {
  const [fanSubscriptions, setFanSubscriptions] = useState(false)
  const [tipping, setTipping] = useState(false)
  const [subscriptionPrice, setSubscriptionPrice] = useState('5.99')
  
  const tipTiers = [
    { amount: 1, label: 'Coffee' },
    { amount: 5, label: 'Lunch' },
    { amount: 10, label: 'Support' },
    { amount: 25, label: 'Super Fan' }
  ]
  
  const revenueData = {
    totalRevenue: 2340,
    subscriptions: 1850,
    tips: 490,
    subscribers: 124,
    growth: 15.2
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-dark-text">Monetization Settings</h2>
        <button className="btn-primary flex items-center space-x-2">
          <CreditCard className="w-4 h-4" />
          <span>Setup Payouts</span>
        </button>
      </div>
      
      <div className="grid grid-cols-12 gap-6">
        {/* Revenue Overview */}
        <div className="col-span-4">
          <div className="card">
            <h3 className="font-semibold text-dark-text mb-4">Revenue Overview</h3>
            
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-dark-text">${revenueData.totalRevenue.toLocaleString()}</p>
                <p className="text-dark-text-secondary text-sm">Total Revenue</p>
                <p className="text-green-500 text-sm">+{revenueData.growth}% this month</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="text-dark-text">Subscriptions</span>
                  </div>
                  <span className="text-dark-text font-medium">${revenueData.subscriptions}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Gift className="w-4 h-4 text-accent" />
                    <span className="text-dark-text">Tips</span>
                  </div>
                  <span className="text-dark-text font-medium">${revenueData.tips}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-dark-text">Subscribers</span>
                  </div>
                  <span className="text-dark-text font-medium">{revenueData.subscribers}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card mt-4">
            <h3 className="font-semibold text-dark-text mb-4">Payout Information</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-dark-text-secondary">Available Balance</span>
                <span className="text-dark-text font-medium">$1,234.56</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-text-secondary">Next Payout</span>
                <span className="text-dark-text font-medium">Jan 30, 2024</span>
              </div>
              <button className="btn-primary w-full">Request Payout</button>
            </div>
          </div>
        </div>
        
        {/* Settings */}
        <div className="col-span-8 space-y-6">
          {/* Fan Subscriptions */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-dark-text">Fan Subscriptions</h3>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={fanSubscriptions}
                  onChange={(e) => setFanSubscriptions(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-dark-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            
            {fanSubscriptions && (
              <div className="space-y-4">
                <div>
                  <label className="block text-dark-text-secondary text-sm mb-2">Monthly Subscription Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text">$</span>
                    <input
                      type="number"
                      value={subscriptionPrice}
                      onChange={(e) => setSubscriptionPrice(e.target.value)}
                      className="input pl-8"
                      step="0.01"
                      min="0.99"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-dark-text-secondary text-sm mb-2">Subscriber Benefits</label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-dark-text">Early access to videos</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-dark-text">Exclusive content</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-dark-text">Discord access</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-dark-text">Monthly Q&A sessions</span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Tipping */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-dark-text">Tip Options</h3>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={tipping}
                  onChange={(e) => setTipping(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-dark-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            
            {tipping && (
              <div>
                <label className="block text-dark-text-secondary text-sm mb-2">Tip Amounts</label>
                <div className="grid grid-cols-4 gap-3">
                  {tipTiers.map((tier) => (
                    <div key={tier.amount} className="card bg-dark-surface-light text-center">
                      <p className="font-bold text-dark-text">${tier.amount}</p>
                      <p className="text-dark-text-secondary text-xs">{tier.label}</p>
                    </div>
                  ))}
                </div>
                <button className="btn-secondary mt-3">Customize Amounts</button>
              </div>
            )}
          </div>
          
          {/* Payment Methods */}
          <div className="card">
            <h3 className="font-semibold text-dark-text mb-4">Payment Methods</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-dark-surface-light rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                    <CreditCard className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-dark-text font-medium">Stripe</p>
                    <p className="text-dark-text-secondary text-sm">Connected</p>
                  </div>
                </div>
                <button className="btn-secondary">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
              
              <button className="w-full p-3 border-2 border-dashed border-dark-surface-light rounded-lg text-dark-text-secondary hover:border-primary hover:text-primary transition-colors">
                + Add Payment Method
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}