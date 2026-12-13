import React, { useMemo, useState } from 'react'
import { CFormInput } from '@coreui/react'
import { usePersistedState } from 'src/hooks/usePersistedState'
import { packageT } from 'src/i18n'
import { allNodes } from './navTree'
import { CardThumb, Marked, StatusDot } from './parts'

const t = packageT('demo-navigator')

// how many rows the filter shows at most (the rest - "and N more")
const MAX_FOUND = 60

/**
 * The tree with a filter (a part of a word): a row - the card's small picture, its title, the status dot;
 * a folder opens / closes its level; the recently opened cards on top. Filtered - a flat list of the
 * matches, each with its path.
 */
const TreeMode = ({ tree, recent, onOpen }) => {
  const [q, setQ] = useState('')
  // the open folders kept in the browser (the user, 2026-11-10 - the tree opened fully every time); all
  // closed at the first visit
  const [kept, setKept] = usePersistedState('nexusedge.navigator.tree', { open: [] })
  const open = useMemo(() => new Set(kept.open), [kept.open])
  const query = q.trim().toLowerCase()
  const nodes = useMemo(() => allNodes(tree.roots), [tree])
  const found = query ? nodes.filter((n) => n.card.title.toLowerCase().includes(query)) : null
  const recentNodes = recent.map((id) => tree.byId.get(id)).filter(Boolean)
  const toggle = (id) =>
    setKept({ open: open.has(id) ? kept.open.filter((x) => x !== id) : [...kept.open, id] })

  const row = (node, depth = 0, withPath = false) => {
    const folder = node.children.length > 0
    return (
      <div
        key={`${withPath ? 'f' : 't'}${node.card.id}`}
        className="d-flex align-items-center"
        style={{ paddingLeft: depth * 18 }}
      >
        {folder && !withPath ? (
          <button
            type="button"
            className="nav-caret"
            aria-label={open.has(node.card.id) ? t('Close') : t('Open')}
            aria-expanded={open.has(node.card.id)}
            onClick={() => toggle(node.card.id)}
          >
            {open.has(node.card.id) ? '▾' : '▸'}
          </button>
        ) : (
          <span style={{ width: 22, flexShrink: 0 }} />
        )}
        <button type="button" className="nav-row" onClick={() => onOpen(node)}>
          <CardThumb card={node.card} />
          <span className="nav-title">
            <Marked text={node.card.title} q={query} />
            {withPath && node.path.length > 1 && (
              <div className="nav-path">{node.path.slice(0, -1).join(' / ')}</div>
            )}
          </span>
          <StatusDot status={node.status} />
        </button>
      </div>
    )
  }

  const level = (list, depth) =>
    list.flatMap((n) => [
      row(n, depth),
      ...(open.has(n.card.id) ? level(n.children, depth + 1) : []),
    ])

  return (
    <div>
      <CFormInput
        type="search"
        size="sm"
        className="mb-2"
        placeholder={t('Find a card - a part of a word')}
        aria-label={t('Find a card')}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {found ? (
        <>
          {found.length === 0 && (
            <div className="small text-body-secondary px-2 py-3">{t('Nothing found')}</div>
          )}
          {found.slice(0, MAX_FOUND).map((n) => row(n, 0, true))}
          {found.length > MAX_FOUND && (
            <div className="small text-body-secondary px-2">
              {t('and {{n}} more - add letters', { n: found.length - MAX_FOUND })}
            </div>
          )}
        </>
      ) : (
        <>
          {recentNodes.length > 0 && (
            <div className="mb-2">
              <div className="small text-body-secondary px-2 mb-1">{t('Recent')}</div>
              {recentNodes.map((n) => row(n, 0, true))}
              <hr className="my-2" />
            </div>
          )}
          {level(tree.roots, 0)}
        </>
      )}
    </div>
  )
}

export default TreeMode
