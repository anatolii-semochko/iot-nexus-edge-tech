import React from 'react'
import CIcon from '@coreui/icons-react'
import { cardIcon } from 'src/dashboardIcons'
import { cardImageUrl, pictureSource } from 'src/views/dashboard/Dashboard'
import { packageT } from 'src/i18n'
import { STATUS_COLOR } from './navTree'

const t = packageT('demo-navigator')

export const STATUS_WORD = {
  critical: 'An error',
  warning: 'A warning',
  ok: 'All well',
  none: 'No process',
}

/** A card's small picture - its own uploaded one, else its background, else its icon (never a live component). */
export const CardThumb = ({ card, size = 36 }) => {
  const own =
    (pictureSource(card) === 'file' && cardImageUrl(card, 'icon')) ||
    cardImageUrl(card, 'background')
  return (
    <span className="nav-thumb" style={{ width: size * 1.5, height: size }}>
      {own ? (
        <img src={own} alt="" loading="lazy" />
      ) : (
        <CIcon icon={cardIcon(card)} style={{ width: 'auto', height: size * 0.62 }} />
      )}
    </span>
  )
}

/** The status dot - the worst of the card's own process and its descendants. */
export const StatusDot = ({ status }) => (
  <span
    className="nav-dot"
    style={{ background: STATUS_COLOR[status] }}
    title={t(STATUS_WORD[status])}
    aria-label={t(STATUS_WORD[status])}
  />
)

/** The part of a word the filter found, marked. */
export const Marked = ({ text, q }) => {
  if (!q) return text
  const i = text.toLowerCase().indexOf(q)
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}
      <mark className="nav-mark">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  )
}

export const NAV_CSS = `
.demo-navigator { container-type: inline-size; }
.nav-thumb { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; border-radius: 6px; overflow: hidden; background: var(--cui-tertiary-bg); color: var(--cui-secondary-color); }
.nav-thumb img { width: 100%; height: 100%; object-fit: cover; }
.nav-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; box-shadow: 0 0 0 2px var(--cui-body-bg); }
.nav-mark { padding: 0; background: var(--cui-warning-bg-subtle); color: inherit; border-radius: 2px; }
.nav-row { display: flex; align-items: center; gap: 10px; flex: 1 1 auto; min-width: 0; padding: 6px 8px; border: 0; border-radius: 8px; background: transparent; color: inherit; text-align: start; }
.nav-row:hover, .nav-row:focus-visible { background: var(--cui-tertiary-bg); }
.nav-row .nav-title { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nav-row .nav-path { color: var(--cui-secondary-color); font-size: .8rem; overflow: hidden; text-overflow: ellipsis; }
.nav-caret { width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; border: 0; background: transparent; color: var(--cui-secondary-color); border-radius: 4px; flex-shrink: 0; }
.nav-caret:hover { background: var(--cui-tertiary-bg); }
.nav-strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 4px 2px 10px; overscroll-behavior-x: contain; }
.nav-tile { scroll-snap-align: start; flex: 0 0 auto; width: 132px; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 8px; border: 1px solid var(--cui-border-color); border-radius: 12px; background: var(--cui-body-bg); color: inherit; position: relative; }
.nav-tile.active { border-color: var(--cui-primary); box-shadow: 0 0 0 1px var(--cui-primary) inset; }
.nav-tile:hover, .nav-tile:focus-visible { border-color: var(--cui-primary); }
.nav-tile .nav-dot { position: absolute; top: 8px; right: 8px; }
.nav-tile .nav-tile-title { font-size: .85rem; text-align: center; line-height: 1.2; }
.nav-map-spot { cursor: pointer; fill: var(--cui-primary); fill-opacity: 0; stroke: var(--cui-primary); stroke-opacity: 0; stroke-width: 2; vector-effect: non-scaling-stroke; }
.nav-map-spot:hover, .nav-map-spot:focus-visible { fill-opacity: .18; stroke-opacity: .9; outline: none; }
.nav-map-spot.item { fill: var(--cui-info); stroke: var(--cui-info); }
.nav-map-tip { position: absolute; transform: translate(-50%, -110%); pointer-events: none; white-space: nowrap; padding: 3px 8px; border-radius: 6px; background: var(--cui-body-bg); border: 1px solid var(--cui-border-color); box-shadow: 0 4px 14px rgba(0,0,0,.15); font-size: .85rem; display: flex; align-items: center; gap: 6px; z-index: 3; }
`
