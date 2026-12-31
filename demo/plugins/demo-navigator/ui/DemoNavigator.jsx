import React, { useEffect, useMemo, useState } from 'react'
import { CNav, CNavItem, CNavLink, CSpinner } from '@coreui/react'
import { api } from 'src/api/client'
import { useProcessesLiveState } from 'src/api/useLiveProcess'
import { usePersistedState } from 'src/hooks/usePersistedState'
import i18n, { packageT } from 'src/i18n'
import { BUILDINGS } from './maps'
import { BuildingMap } from './MapMode'
import { useAppNavigate } from 'src/navigation'
import { buildTree, cardPath, nodeAt } from './navTree'
import { NAV_CSS, StatusDot } from './parts'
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
]
// the recently opened cards kept (this browser only)
const RECENT = 5

/**
 * The Dashboard navigator (iot AGENTS_TO_DO.md, long task 14 - a demo of the ways to find a card): one
 * component as plain tabs (the user, 2026-11-10) - each building's storeys, a tree with a filter, the zones
 * as strips; the viewer's tab kept in the browser. Every card the person sees, with its
 * status (the worst of its own process and everything under it). Under the root's cards (a component
 * card at the root, its title hidden). `params.places` - the cards of the map's places (maps.js).
 */
export default function DemoNavigator({ params }) {
  const places = params?.places
  // `chosen` - the person clicked a tab (only then is `mode` theirs; an older save without it - the default)
  const [state, setState] = usePersistedState('rasbora.navigator', {
    mode: 'tree',
    chosen: false,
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
  // the labels are in the viewer's language - built again when it changes
  const language = i18n.resolvedLanguage
  const tree = useMemo(() => (cards ? buildTree(cards, live) : null), [cards, live, language])
  const zones = useMemo(
    () =>
      tree
        ? BUILDINGS.map((b) => ({ ...b, node: nodeAt(tree, places, b.key) })).filter((b) => b.node)
        : [],
    [tree, places],
  )
  const go = useAppNavigate()
  const open = (node) => {
    setState({
      recent: [node.card.id, ...state.recent.filter((id) => id !== node.card.id)].slice(0, RECENT),
    })
    // a new history entry, as a link - Back returns to the Dashboard where it was left
    go(cardPath(node.card.id))
  }
  const tabs = [
    ...zones.map((z) => ({ key: `building:${z.key}`, label: z.node.label, zone: z })),
    ...MODES.map((m) => ({ ...m, label: t(m.label), hint: t(m.hint) })),
  ]
  // the person's tab - else the first building this person sees (the user, 2026-12-01: the house first) - else
  // the tree (a building no longer there falls back the same way)
  const chosen = state.chosen ? tabs.find((x) => x.key === state.mode) : undefined
  const active = chosen ?? tabs.find((x) => x.zone) ?? tabs.find((x) => x.key === 'tree')
  return (
    <div className="demo-navigator">
      <style>{NAV_CSS}</style>
      {tree && (
        <CNav variant="tabs" role="tablist" className="nav-tabs-scroll mb-3">
          {tabs.map((x) => (
            <CNavItem key={x.key} role="presentation">
              <CNavLink
                as="button"
                type="button"
                role="tab"
                active={x === active}
                aria-selected={x === active}
                title={x.hint}
                onClick={() => setState({ mode: x.key, chosen: true })}
              >
                {x.zone && <StatusDot status={x.zone.node.status} />}
                {x.label}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      )}
      {error && <div className="small text-danger">{error}</div>}
      {!tree && !error && <CSpinner size="sm" />}
      {tree && active.zone && (
        <BuildingMap
          key={active.key}
          zone={active.zone}
          tree={tree}
          places={places}
          onOpen={open}
        />
      )}
      {tree && active.key === 'tree' && (
        <TreeMode tree={tree} recent={state.recent} onOpen={open} />
      )}
      {tree && active.key === 'strip' && <StripMode tree={tree} onOpen={open} />}
    </div>
  )
}
