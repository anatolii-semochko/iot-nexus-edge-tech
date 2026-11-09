import React, { useState } from 'react'
import { CButton } from '@coreui/react'
import { cardImageUrl } from 'src/views/dashboard/Dashboard'
import { packageT } from 'src/i18n'
import { BUILDINGS, ITEM_COMPONENTS } from './maps'
import { findByPath, STATUS_COLOR } from './navTree'
import { CardThumb, StatusDot, STATUS_WORD } from './parts'

const t = packageT('demo-navigator')

// the storeys' overlap in the stack - a share of the stack's width (a margin's % is of the width): the
// upper one's slab over the lower one's back wall, as a building
const STACK_OVERLAP = 0.04

const centroid = (poly) => {
  const n = poly.length
  return [poly.reduce((a, p) => a + p[0], 0) / n, poly.reduce((a, p) => a + p[1], 0) / n]
}

/** One storey: its picture, the rooms and the items over it - a hover names one, a click opens its card. */
const Storey = ({ storey, node, onOpen, style }) => {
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
    <div className="position-relative" style={style}>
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

/**
 * The map: a building as its storeys stacked one over another (top floor on top) - a room or an aquarium
 * on a storey opens its card, a storey's name shows it alone, larger; a zone with no storeys - one block.
 */
const MapMode = ({ tree, onOpen, building, setBuilding }) => {
  const [focused, setFocused] = useState(null)
  const zones = BUILDINGS.map((b) => ({ ...b, node: findByPath(tree.roots, b.path) })).filter(
    (b) => b.node,
  )
  if (zones.length === 0)
    return <div className="small text-body-secondary py-3">{t('No buildings to show.')}</div>
  const current = zones.find((z) => z.node.card.title === building) ?? zones[0]
  const storeys = (current.storeys ?? [])
    .map((s) => ({ ...s, node: findByPath(current.node.children, [s.title]) }))
    .filter((s) => s.node)
  const shown = focused ? storeys.filter((s) => s.title === focused) : storeys
  const own =
    cardImageUrl(current.node.card, 'icon') || cardImageUrl(current.node.card, 'background')
  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {zones.map((z) => (
          <CButton
            key={z.node.card.id}
            size="sm"
            color="secondary"
            variant={z === current ? undefined : 'outline'}
            className="d-flex align-items-center gap-2"
            onClick={() => {
              setBuilding(z.node.card.title)
              setFocused(null)
            }}
          >
            <StatusDot status={z.node.status} />
            {z.node.card.title}
          </CButton>
        ))}
      </div>
      {storeys.length > 0 ? (
        <div className="mx-auto" style={{ maxWidth: focused ? 960 : 720 }}>
          {focused && (
            <CButton size="sm" color="link" className="p-0 mb-2" onClick={() => setFocused(null)}>
              ← {t('All the storeys')}
            </CButton>
          )}
          {shown.map((s, i) => (
            <div key={s.title} style={{ position: 'relative', zIndex: shown.length - i }}>
              <div
                className="d-flex align-items-center gap-2 small mb-1"
                style={{ position: 'relative', zIndex: 5 }}
              >
                <StatusDot status={s.node.status} />
                <button
                  type="button"
                  className="btn btn-link btn-sm p-0"
                  onClick={() => setFocused(focused ? null : s.title)}
                >
                  {s.node.card.title}
                </button>
                <CButton
                  size="sm"
                  color="link"
                  className="p-0 ms-auto"
                  onClick={() => onOpen(s.node)}
                >
                  {t('Open')} →
                </CButton>
              </div>
              <Storey
                storey={s}
                node={s.node}
                onOpen={onOpen}
                style={
                  i < shown.length - 1 ? { marginBottom: `-${STACK_OVERLAP * 100}%` } : undefined
                }
              />
            </div>
          ))}
        </div>
      ) : (
        <button
          type="button"
          className="nav-row flex-column mx-auto"
          style={{ maxWidth: 520 }}
          onClick={() => onOpen(current.node)}
        >
          {own ? (
            <img
              src={own}
              alt={current.node.card.title}
              style={{ width: '100%', height: 'auto', borderRadius: 12 }}
            />
          ) : (
            <CardThumb card={current.node.card} size={120} />
          )}
          <span className="d-flex align-items-center gap-2">
            <StatusDot status={current.node.status} />
            {current.node.card.title} →
          </span>
        </button>
      )}
    </div>
  )
}

export default MapMode
