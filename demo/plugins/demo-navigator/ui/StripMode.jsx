import React, { useState } from 'react'
import { CButton } from '@coreui/react'
import { packageT } from 'src/i18n'
import { CardThumb, StatusDot } from './parts'

const t = packageT('demo-navigator')

/**
 * The zones as strips (a finger scrolls them sideways): the top level, then the chosen zone's own cards
 * under it, and so on down - a folder opens its strip, a card opens itself. Three or four taps to any
 * card, comfortable on a phone.
 */
const StripMode = ({ tree, onOpen }) => {
  // the chosen folder on each level (ids, from the top)
  const [chain, setChain] = useState([])
  const levels = [{ list: tree.roots, parent: null }]
  for (const id of chain) {
    const node = tree.byId.get(id)
    if (!node || node.children.length === 0) break
    levels.push({ list: node.children, parent: node })
  }
  const choose = (depth, node) => {
    if (node.children.length === 0) return onOpen(node)
    setChain((c) =>
      c[depth] === node.card.id ? c.slice(0, depth) : [...c.slice(0, depth), node.card.id],
    )
  }
  return (
    <div className="d-flex flex-column gap-2">
      {levels.map(({ list, parent }, depth) => (
        <div key={parent?.card.id ?? 'root'}>
          {parent && (
            <div className="d-flex align-items-center gap-2 mb-1 small">
              <span className="text-body-secondary">{parent.path.join(' / ')}</span>
              <CButton size="sm" color="link" className="p-0" onClick={() => onOpen(parent)}>
                {t('Open')} →
              </CButton>
            </div>
          )}
          <div className="nav-strip" role="list">
            {list.map((node) => (
              <button
                key={node.card.id}
                type="button"
                role="listitem"
                className={`nav-tile${chain[depth] === node.card.id ? ' active' : ''}`}
                onClick={() => choose(depth, node)}
                title={node.children.length ? t('Its cards below') : t('Open')}
              >
                <StatusDot status={node.status} />
                <CardThumb card={node.card} size={48} />
                <span className="nav-tile-title">{node.card.title}</span>
                {node.children.length > 0 && (
                  <span className="small text-body-secondary">
                    {t('{{n}} cards', { n: node.children.length })}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default StripMode
