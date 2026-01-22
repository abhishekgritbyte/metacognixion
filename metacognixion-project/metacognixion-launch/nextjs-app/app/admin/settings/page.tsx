// =============================================================================
// FILE: app/admin/settings/page.tsx
// Settings Dashboard — System Configuration
// MetaCognixion God Mode — Control Center
// =============================================================================

import React from 'react';
import Link from 'next/link';

export default function SettingsPage() {
  // In production, these would come from database/env
  const settings = {
    atlas: {
      enabled: true,
      model: 'claude-3-5-sonnet-20241022',
      maxTokens: 1024,
      temperature: 0.7,
    },
    calendar: {
      timezone: 'America/New_York',
      businessHoursStart: 9,
      businessHoursEnd: 18,
      workDays: [1, 2, 3, 4, 5],
      emergency24_7: true,
    },
    rateLimits: {
      chat: 30,
      booking: 10,
      lead: 5,
    },
    notifications: {
      emailOnEmergency: true,
      emailOnGovernment: true,
      slackIntegration: false,
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-slate-400">System configuration and preferences</p>
        </div>
        <button className="px-4 py-2 text-sm font-medium bg-violet-600 hover:bg-violet-500 rounded-lg text-white">Save All Changes</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Atlas AI Configuration */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🤖</span>
              <h3 className="font-semibold text-white">Atlas AI Configuration</h3>
            </div>
            <span className={`px-2 py-0.5 text-xs rounded ${settings.atlas.enabled ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>{settings.atlas.enabled ? 'Active' : 'Disabled'}</span>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm text-slate-400">Enable Atlas</label>
              <button className={`w-12 h-6 rounded-full transition-colors ${settings.atlas.enabled ? 'bg-violet-600' : 'bg-slate-700'}`}>
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.atlas.enabled ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
              </button>
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-2">LLM Model</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white">
                <option value="claude-3-5-sonnet-20241022">Claude 3.5 Sonnet (Recommended)</option>
                <option value="claude-3-opus-20240229">Claude 3 Opus</option>
                <option value="gpt-4-turbo-preview">GPT-4 Turbo</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-slate-400 block mb-2">Max Tokens</label>
                <input type="number" value={settings.atlas.maxTokens} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-sm text-slate-400 block mb-2">Temperature</label>
                <input type="number" step="0.1" value={settings.atlas.temperature} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Calendar & Scheduling */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-3">
            <span className="text-2xl">📅</span>
            <h3 className="font-semibold text-white">Calendar & Scheduling</h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="text-sm text-slate-400 block mb-2">Timezone</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white">
                <option value="America/New_York">Eastern Time (ET)</option>
                <option value="America/Chicago">Central Time (CT)</option>
                <option value="America/Denver">Mountain Time (MT)</option>
                <option value="America/Los_Angeles">Pacific Time (PT)</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-slate-400 block mb-2">Business Hours Start</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white">
                  {[...Array(24)].map((_, i) => <option key={i} value={i}>{i}:00</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm text-slate-400 block mb-2">Business Hours End</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white">
                  {[...Array(24)].map((_, i) => <option key={i} value={i}>{i}:00</option>)}
                </select>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm text-slate-400">Emergency 24/7 Scheduling</label>
              <button className={`w-12 h-6 rounded-full transition-colors ${settings.calendar.emergency24_7 ? 'bg-violet-600' : 'bg-slate-700'}`}>
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.calendar.emergency24_7 ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Rate Limiting */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-3">
            <span className="text-2xl">🚦</span>
            <h3 className="font-semibold text-white">Rate Limiting</h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="text-sm text-slate-400 block mb-2">Chat API (requests/minute)</label>
              <input type="number" value={settings.rateLimits.chat} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white" />
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-2">Booking API (requests/minute)</label>
              <input type="number" value={settings.rateLimits.booking} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white" />
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-2">Lead Submission (requests/minute)</label>
              <input type="number" value={settings.rateLimits.lead} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white" />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-3">
            <span className="text-2xl">🔔</span>
            <h3 className="font-semibold text-white">Notifications</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div><p className="text-white">Emergency Lead Alerts</p><p className="text-sm text-slate-500">Email on new emergency leads</p></div>
              <button className="w-12 h-6 rounded-full bg-violet-600"><div className="w-5 h-5 bg-white rounded-full translate-x-6"></div></button>
            </div>
            <div className="flex items-center justify-between">
              <div><p className="text-white">Government Lead Alerts</p><p className="text-sm text-slate-500">Email on new government leads</p></div>
              <button className="w-12 h-6 rounded-full bg-violet-600"><div className="w-5 h-5 bg-white rounded-full translate-x-6"></div></button>
            </div>
            <div className="flex items-center justify-between">
              <div><p className="text-white">Slack Integration</p><p className="text-sm text-slate-500">Send notifications to Slack</p></div>
              <button className="w-12 h-6 rounded-full bg-slate-700"><div className="w-5 h-5 bg-white rounded-full translate-x-0.5"></div></button>
            </div>
          </div>
        </div>
      </div>

      {/* Integrations Section */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔌</span>
            <h3 className="font-semibold text-white">Integrations</h3>
          </div>
          <Link href="/admin/settings/integrations" className="text-sm text-violet-400 hover:text-violet-300">Manage →</Link>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center text-2xl">🗓️</div>
              <div>
                <p className="text-white font-medium">Google Calendar</p>
                <p className="text-xs text-emerald-400">Connected</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center text-2xl">📊</div>
              <div>
                <p className="text-white font-medium">GoHighLevel</p>
                <p className="text-xs text-emerald-400">Connected</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg">
              <div className="w-12 h-12 bg-slate-600/20 rounded-lg flex items-center justify-center text-2xl">💬</div>
              <div>
                <p className="text-white font-medium">Slack</p>
                <p className="text-xs text-slate-500">Not configured</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Flags */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-3">
          <span className="text-2xl">🚩</span>
          <h3 className="font-semibold text-white">Feature Flags</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'Voice Mode', description: 'Enable voice conversations with Atlas', enabled: false },
              { name: 'Auto Lead Scoring', description: 'AI-powered lead qualification', enabled: true },
              { name: 'Smart Routing', description: 'Automatic lead assignment based on expertise', enabled: true },
              { name: 'Multi-language Support', description: 'Atlas responds in user\'s language', enabled: false },
              { name: 'Advanced Analytics', description: 'Detailed conversion funnel analytics', enabled: true },
              { name: 'Maintenance Mode', description: 'Show maintenance page to visitors', enabled: false },
            ].map((flag) => (
              <div key={flag.name} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                <div>
                  <p className="text-white font-medium">{flag.name}</p>
                  <p className="text-xs text-slate-500">{flag.description}</p>
                </div>
                <button className={`w-12 h-6 rounded-full transition-colors ${flag.enabled ? 'bg-violet-600' : 'bg-slate-700'}`}>
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${flag.enabled ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-950/20 border border-red-900/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-red-400 mb-4">Danger Zone</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div><p className="text-white font-medium">Clear All Conversations</p><p className="text-sm text-slate-400">Remove all chat transcripts from database</p></div>
            <button className="px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 text-sm font-medium rounded-lg">Clear Conversations</button>
          </div>
          <div className="flex items-center justify-between">
            <div><p className="text-white font-medium">Reset Analytics</p><p className="text-sm text-slate-400">Clear all event logs and analytics data</p></div>
            <button className="px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 text-sm font-medium rounded-lg">Reset Analytics</button>
          </div>
        </div>
      </div>
    </div>
  );
}
