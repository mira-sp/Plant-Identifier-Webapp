'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import PlantMap from './PlantMap'
import type { CareInfo, PlantResult } from '@/lib/schema'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'care', label: 'Care Info' },
  { id: 'map', label: 'Native Regions' },
  { id: 'facts', label: 'Fun Facts' }
] as const

type TabId = (typeof tabs)[number]['id']

const careLabels: Record<keyof CareInfo, string> = {
  light: 'Light',
  water: 'Water',
  temperature: 'Temperature',
  soil: 'Soil',
  humidity: 'Humidity'
}

export default function PlantInfo({ plantData }: { plantData: PlantResult }) {
  const [activeTab, setActiveTab] = useState<TabId>('overview')
  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({})
  const baseId = useId()
  const tabId = (id: TabId) => `${baseId}-tab-${id}`
  const panelId = (id: TabId) => `${baseId}-panel-${id}`

  const { name, scientificName, description, careInfo, funFacts, nativeRegions } = plantData

  // Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern)
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((tab) => tab.id === activeTab)
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const nextId = tabs[next]!.id
    setActiveTab(nextId)
    tabRefs.current[nextId]?.focus()
  }

  return (
    <div className="card w-full max-w-2xl mx-auto bg-white shadow-lg p-6 rounded-lg border ">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
          <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{name}</h2>
          <p className="text-sm italic text-gray-500">{scientificName}</p>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex border-b space-x-2" role="tablist" aria-label="Plant information" onKeyDown={handleKeyDown}>
          {tabs.map((tab) => {
            const selected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[tab.id] = element
                }}
                type="button"
                role="tab"
                id={tabId(tab.id)}
                aria-selected={selected}
                aria-controls={panelId(tab.id)}
                tabIndex={selected ? 0 : -1}
                className={`px-4 py-2 -mb-px text-sm font-medium transition-colors ${
                  selected ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div role="tabpanel" id={panelId(activeTab)} aria-labelledby={tabId(activeTab)} tabIndex={0} className="space-y-4">
        {activeTab === 'overview' && <p className="text-gray-700 leading-relaxed">{description}</p>}

        {activeTab === 'care' && (
          <dl className="space-y-3">
            {(Object.keys(careLabels) as (keyof CareInfo)[]).map((key) => (
              <div key={key} className="flex">
                <dt className="font-medium text-gray-700 mr-2 w-28 shrink-0">{careLabels[key]}</dt>
                <dd className="text-gray-600">{careInfo[key]}</dd>
              </div>
            ))}
          </dl>
        )}

        {activeTab === 'map' && <PlantMap regions={nativeRegions} />}

        {activeTab === 'facts' && (
          <ul className="list-disc list-inside space-y-2">
            {funFacts.map((fact, index) => (
              <li key={index} className="text-gray-700">{fact}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
