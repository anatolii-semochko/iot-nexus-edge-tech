import React, { useEffect, useRef } from 'react'
import { usePersistedState } from 'src/hooks/usePersistedState'
import { packageT } from 'src/i18n'
import { CardThumb, StatusDot } from './parts'

const t = packageT('demo-navigator')

/**
 * The zones as strips (a finger scrolls them sideways): the top level, then the chosen zone's own cards
 * under it, and so on down - a folder opens its strip, a card opens itself. Three or four taps to any
 * card, comfortable on a phone.
 */
const StripMode = ({ tree, onOpen }) => {
  // the chosen folder on each level (ids, from the top) - kept in the browser, as the tree's open folders
  // (the user, 2026-11-10)
  const [kept, setKept] = usePersistedState('nexusedge.navigator.zones', { chain: [] })
  const chain = kept.chain
  // back on the tab - each strip scrolled to its chosen tile (sideways only, the page stays where it is)
  const box = useRef(null)
  useEffect(() => {
    box.current?.querySelectorAll('.nav-strip').forEach((strip) => {
      const tile = strip.querySelector('.nav-tile.active')
      if (tile) strip.scrollLeft = tile.offsetLeft - 8
    })
  }, [])
  const levels = [{ list: tree.roots, parent: null }]
  for (const id of chain) {
    const node = tree.byId.get(id)
    if (!node || node.children.length === 0) break
    levels.push({ list: node.children, parent: node })
  }
  const choose = (depth, node) => {
    if (node.children.length === 0) return onOpen(node)
    setKept({
      chain:
        chain[depth] === node.card.id
          ? chain.slice(0, depth)
          : [...chain.slice(0, depth), node.card.id],
    })
  }
  return (
    <div ref={box} className="d-flex flex-column gap-2">
      {levels.map(({ list, parent }, depth) => (
        <div key={parent?.card.id ?? 'root'}>
          {parent && (
            <div className="d-flex align-items-center gap-2 mb-1 small">
              {/* the chosen folder's path - a click opens the folder itself */}
              <button
                type="button"
                className="btn btn-link btn-sm p-0 text-body-secondary"
                onClick={() => onOpen(parent)}
              >
                {parent.path.join(' / ')}
              </button>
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
