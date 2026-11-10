import React, { useState } from 'react'
import { cardImageUrl } from 'src/views/dashboard/Dashboard'
import { packageT } from 'src/i18n'
import { ITEM_COMPONENTS } from './maps'
import { findByPath, STATUS_COLOR } from './navTree'
import { CardThumb, StatusDot, STATUS_WORD } from './parts'

const t = packageT('demo-navigator')

const centroid = (poly) => {
  const n = poly.length
  return [poly.reduce((a, p) => a + p[0], 0) / n, poly.reduce((a, p) => a + p[1], 0) / n]
}

/**
 * A picture's label - its status and name, laid over the picture's empty top right corner (the blocks are
 * drawn from the front left, the corner stays free), not a row of its own; the name opens the card (the
 * user, 2026-11-10 - no separate "Open").
 */
const Label = ({ node, onOpen }) => (
  <div className="nav-pic-label">
    <StatusDot status={node.status} />
    <button type="button" className="btn btn-link btn-sm p-0" onClick={() => onOpen(node)}>
      {node.card.title}
    </button>
  </div>
)

/** One storey: its picture, the rooms and the items over it - a hover names one, a click opens its card. */
const Storey = ({ storey, node, onOpen }) => {
  const [tip, setTip] = useState(null)
  const spots = [
    ...storey.spots.rooms.map((r) => ({
      ...r,
      node: node && findByPath(node.children, [r.title]),
    })),
    ...storey.spots.items.map((it) => {
      const room = node && it.room ? findByPath(node.children, [it.room]) : null
      const card = room?.children.find((c) => c.card.componentKey === ITEM_COMPONENTS[it.kind])
      return { ...it, item: true, node: card ?? null, title: card?.card.title ?? it.kind }
    }),
  ].filter((s) => s.node)
  return (
    <div className="position-relative">
      <img
        src={storey.image}
        alt={storey.title}
        style={{ width: '100%', height: 'auto', display: 'block', pointerEvents: 'none' }}
      />
      <svg
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ pointerEvents: 'none' }}
      >
        {spots.map((s) => (
          <polygon
            key={`${s.item ? 'i' : 'r'}${s.title}`}
            className={`nav-map-spot${s.item ? ' item' : ''}`}
            style={{ pointerEvents: 'all' }}
            points={s.poly.map((p) => p.join(',')).join(' ')}
            tabIndex={0}
            role="link"
            aria-label={s.node.card.title}
            onMouseEnter={() => setTip(s)}
            onMouseLeave={() => setTip((x) => (x === s ? null : x))}
            onFocus={() => setTip(s)}
            onBlur={() => setTip(null)}
            onClick={() => onOpen(s.node)}
            onKeyDown={(e) => e.key === 'Enter' && onOpen(s.node)}
          />
        ))}
      </svg>
      {/* each room's status at its middle */}
      {spots
        .filter((s) => !s.item)
        .map((s) => {
          const [x, y] = centroid(s.poly)
          return (
            <span
              key={`d${s.title}`}
              className="nav-dot position-absolute"
              style={{
                left: `${x * 100}%`,
                top: `${y * 100}%`,
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
                background: STATUS_COLOR[s.node.status],
              }}
            />
          )
        })}
      {tip && (
        <span
          className="nav-map-tip"
          style={{
            left: `${centroid(tip.poly)[0] * 100}%`,
            top: `${Math.min(...tip.poly.map((p) => p[1])) * 100}%`,
          }}
        >
          <span className="nav-dot" style={{ background: STATUS_COLOR[tip.node.status] }} />
          {tip.node.card.title}
          <span className="text-body-secondary small">· {t(STATUS_WORD[tip.node.status])}</span>
        </span>
      )}
    </div>
  )
}

/** A zone with no storeys - its folder's own picture, the whole of it opens the card. */
const ZoneBlock = ({ node, onOpen }) => {
  const own = cardImageUrl(node.card, 'icon') || cardImageUrl(node.card, 'background')
  return (
    <div className="nav-pic-card">
      <button
        type="button"
        className="nav-pic-button"
        onClick={() => onOpen(node)}
        aria-label={node.card.title}
      >
        {own ? (
          <img src={own} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
        ) : (
          <span className="d-flex justify-content-center py-4">
            <CardThumb card={node.card} size={120} />
          </span>
        )}
      </button>
      <Label node={node} onOpen={onOpen} />
    </div>
  )
}

/**
 * A building's tab: its storeys as blocks side by side on a wide screen, one column on a narrow one (the
 * user, 2026-11-10) - a room or an aquarium opens its card, a storey's name the storey's; a zone with no
 * storeys - its one picture.
 */
export const BuildingMap = ({ zone, onOpen }) => {
  const storeys = (zone.storeys ?? [])
    .map((s) => ({ ...s, node: findByPath(zone.node.children, [s.title]) }))
    .filter((s) => s.node)
  if (storeys.length === 0)
    return (
      <div className="mx-auto" style={{ maxWidth: 640 }}>
        <ZoneBlock node={zone.node} onOpen={onOpen} />
      </div>
    )
  return (
    <div className="nav-pic-grid">
      {storeys.map((s) => (
        <div key={s.title} className="nav-pic-card">
          <Storey storey={s} node={s.node} onOpen={onOpen} />
          <Label node={s.node} onOpen={onOpen} />
        </div>
      ))}
    </div>
  )
}
