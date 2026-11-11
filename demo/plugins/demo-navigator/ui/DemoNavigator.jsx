import React, { useEffect, useMemo, useState } from 'react'
import { CNav, CNavItem, CNavLink, CSpinner } from '@coreui/react'
import { api } from 'src/api/client'
import { useProcessesLiveState } from 'src/api/useLiveProcess'
import { usePersistedState } from 'src/hooks/usePersistedState'
import { packageT } from 'src/i18n'
import { BUILDINGS } from './maps'
import { BuildingMap } from './MapMode'
import { useAppNavigate } from 'src/navigation'
import { buildTree, cardPath, findByPath } from './navTree'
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
 * card at the root, its title hidden).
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
  const zones = useMemo(
    () =>
      tree
        ? BUILDINGS.map((b) => ({ ...b, node: findByPath(tree.roots, b.path) })).filter(
            (b) => b.node,
          )
        : [],
    [tree],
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
    ...zones
      .filter((z) => z.tab)
      .map((z) => ({ key: `building:${z.node.card.title}`, label: z.node.card.title, zone: z })),
    ...MODES.map((m) => ({ ...m, label: t(m.label), hint: t(m.hint) })),
  ]
  // the kept tab - a building's no longer there (renamed, not visible to this person) falls back to the tree
  const active = tabs.find((x) => x.key === state.mode) ?? tabs.find((x) => x.key === 'tree')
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
                onClick={() => setState({ mode: x.key })}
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
      {tree && active.zone && <BuildingMap key={active.key} zone={active.zone} onOpen={open} />}
      {tree && active.key === 'tree' && (
        <TreeMode tree={tree} recent={state.recent} onOpen={open} />
      )}
      {tree && active.key === 'strip' && <StripMode tree={tree} onOpen={open} />}
    </div>
  )
}
