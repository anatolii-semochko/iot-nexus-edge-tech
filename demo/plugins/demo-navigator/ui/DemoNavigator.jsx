import React, { useState } from 'react'
import { CButton, CButtonGroup } from '@coreui/react'
import { packageT } from 'src/i18n'
import groundFloor from './assets/storey-ground.webp'

const t = packageT('demo-navigator')

const MODES = [
  { key: 'tree', label: 'Tree' },
  { key: 'strip', label: 'Zones' },
  { key: 'map', label: 'Map' },
]

// the static first look (2026-11-09): only the map, one storey of the owner's house
const ROOMS = ['Garage', 'Kitchen-living room', 'Utility room', 'Guest WC', 'Hall', 'Study']

export default function DemoNavigator() {
  const [mode, setMode] = useState('map')
  return (
    <div className="demo-navigator">
      {/* the card's own title is over it - only the mode switch here */}
      <div className="d-flex justify-content-end mb-2">
        <CButtonGroup size="sm" role="group" aria-label={t('Mode')}>
          {MODES.map((m) => (
            <CButton key={m.key} color="secondary" variant={mode === m.key ? undefined : 'outline'} onClick={() => setMode(m.key)}>
              {t(m.label)}
            </CButton>
          ))}
        </CButtonGroup>
      </div>
      {mode === 'map' ? (
        <div className="text-center">
          <div className="small text-body-secondary mb-2">
            {t("Owner's house")} / {t('Ground floor')}
          </div>
          <img src={groundFloor} alt={t('Ground floor')} style={{ width: '100%', maxWidth: 960, height: 'auto' }} />
          <div className="d-flex flex-wrap justify-content-center gap-2 mt-2">
            {ROOMS.map((r) => (
              <span key={r} className="badge rounded-pill text-bg-light border">
                {t(r)}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-body-secondary small py-4 text-center">{t('Coming soon - a static first look shows the map only.')}</div>
      )}
    </div>
  )
}
