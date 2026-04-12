import React, { useState } from 'react'
import { BitVoteProvider, BitVoteOwner, BitVoteVoter } from 'bitvote-react'
import 'bitvote-react/styles.css'

type Tab = 'owner' | 'voter' | 'settings'

export function App() {
  const [activeTab, setActiveTab] = useState<Tab>('owner')
  const [apiUrl, setApiUrl] = useState('http://localhost:3000')
  const [bitvoteId, setBitvoteId] = useState('')
  const [activeVoteId, setActiveVoteId] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center justify-between py-4">
            <h1 className="text-xl font-bold text-gray-900">BitVote</h1>
            <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1">
              <button
                onClick={() => setActiveTab('owner')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  activeTab === 'owner'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Owner
              </button>
              <button
                onClick={() => setActiveTab('voter')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  activeTab === 'voter'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Voter
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  activeTab === 'settings'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Settings
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <BitVoteProvider apiUrl={apiUrl}>
          {activeTab === 'owner' && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Owner Dashboard</h2>
              <p className="mb-6 text-sm text-gray-500">
                Create and manage your bitvotes. Add items to compare, define ranking dimensions, and open voting.
              </p>
              <BitVoteOwner />
            </div>
          )}

          {activeTab === 'voter' && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Vote</h2>
              <p className="mb-6 text-sm text-gray-500">
                Enter a bitvote ID to start voting on pairwise comparisons.
              </p>

              {!activeVoteId ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (bitvoteId.trim()) setActiveVoteId(bitvoteId.trim())
                  }}
                  className="flex gap-3"
                >
                  <input
                    type="text"
                    value={bitvoteId}
                    onChange={(e) => setBitvoteId(e.target.value)}
                    placeholder="Bitvote ID"
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Join
                  </button>
                </form>
              ) : (
                <div>
                  <button
                    onClick={() => setActiveVoteId(null)}
                    className="mb-4 text-sm text-blue-600 hover:text-blue-800"
                  >
                    &larr; Enter a different bitvote
                  </button>
                  <BitVoteVoter bitvoteId={activeVoteId} />
                </div>
              )}
            </div>
          )}
        </BitVoteProvider>

        {activeTab === 'settings' && (
          <div>
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Settings</h2>
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <label
                htmlFor="api-url"
                className="block text-sm font-medium text-gray-700"
              >
                API URL
              </label>
              <p className="mt-1 text-xs text-gray-500">
                The base URL of your BitVote backend server.
              </p>
              <input
                id="api-url"
                type="url"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
