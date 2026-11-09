import React, { useEffect, useMemo, useState } from 'react'
import { CButton, CButtonGroup, CSpinner } from '@coreui/react'
import { api } from 'src/api/client'
import { useProcessesLiveState } from 'src/api/useLiveProcess'
import { usePersistedState } from 'src/hooks/usePersistedState'
import { packageT } from 'src/i18n'
import MapMode from './MapMode'
import { buildTree, openCard } from './navTree'
import { NAV_CSS } from './parts'
import StripMode from './StripMode'
import TreeMode from './TreeMode'

const t = packageT('demo-navigator')

const MODES = [
  {
    key: 'tree',
    label: 'Tree',
    hint: 'Every card - a filter by a part of a word, the recent ones on top',
  },
  { key: 'strip', label: 'Zones', hint: 'The zones as strips - a tap opens the next level' },
  { key: 'map', label: 'Map', hint: "A building's storeys - a room or an aquarium opens its card" },
]
// the recently opened cards kept (this browser only)
const RECENT = 5

/**
 * The Dashboard navigator (iot AGENTS_TO_DO.md, long task 14 - a demo of the ways to find a card): one
 * component, three modes, the viewer's choice kept in the browser - a tree with a filter, the zones as
 * strips, a map of the buildings' storeys. Every card the person sees, with its status (the worst of its
 * own process and everything under it). Under the root's cards (a component card at the root).
 */
export default function DemoNavigator() {
  const [state, setState] = usePersistedState('nexusedge.navigator', {
    mode: 'tree',
    recent: [],
    building: '',
  })
  const [cards, setCards] = useState(null)
  const [error, setError] = useState(null)
  const live = useProcessesLiveState()
  useEffect(() => {
    let cancelled = false
    api
      .listDashboardCards()
      .then((c) => !cancelled && setCards(c))
      .catch((e) => !cancelled && setError(e.message))
    return () => {
      cancelled = true
    }
  }, [])
  const tree = useMemo(() => (cards ? buildTree(cards, live) : null), [cards, live])
  const open = (node) => {
    setState({
      recent: [node.card.id, ...state.recent.filter((id) => id !== node.card.id)].slice(0, RECENT),
    })
    openCard(node.card.id)
  }
  return (
    <div className="demo-navigator">
      <style>{NAV_CSS}</style>
      <div className="d-flex justify-content-end mb-2">
        <CButtonGroup size="sm" role="group" aria-label={t('Mode')}>
          {MODES.map((m) => (
            <CButton
              key={m.key}
              color="secondary"
              variant={state.mode === m.key ? undefined : 'outline'}
              title={t(m.hint)}
              onClick={() => setState({ mode: m.key })}
            >
              {t(m.label)}
            </CButton>
          ))}
        </CButtonGroup>
      </div>
      {error && <div className="small text-danger">{error}</div>}
      {!tree && !error && <CSpinner size="sm" />}
      {tree && state.mode === 'tree' && (
        <TreeMode tree={tree} recent={state.recent} onOpen={open} />
      )}
      {tree && state.mode === 'strip' && <StripMode tree={tree} onOpen={open} />}
      {tree && state.mode === 'map' && (
        <MapMode
          tree={tree}
          onOpen={open}
          building={state.building}
          setBuilding={(b) => setState({ building: b })}
        />
      )}
    </div>
  )
}
