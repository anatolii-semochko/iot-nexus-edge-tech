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
.nav-strip { position: relative; display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 4px 2px 10px; overscroll-behavior-x: contain; }
.nav-tile { scroll-snap-align: start; flex: 0 0 auto; width: 132px; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 8px; border: 0; border-radius: 12px; background: transparent; color: inherit; position: relative; }
.nav-tile.active { background: var(--cui-tertiary-bg); }
.nav-tile:hover, .nav-tile:focus-visible { background: var(--cui-tertiary-bg); }
.nav-tile .nav-dot { position: absolute; top: 8px; right: 8px; }
.nav-tile .nav-tile-title { font-size: .85rem; text-align: center; line-height: 1.2; }
/* the component's links (a storey's name, a folder's path) - no underline (the user, 2026-11-10) */
.demo-navigator .btn-link { text-decoration: none; }
/* a phone: smaller tiles - more of a strip on the screen */
@container (max-width: 640px) {
  .nav-strip { gap: 6px; }
  .nav-tile { width: 96px; padding: 6px 4px; gap: 4px; }
  .nav-tile .nav-thumb { width: 66px !important; height: 44px !important; }
  .nav-tile .nav-tile-title { font-size: .78rem; }
  .nav-tile .small { font-size: .72rem; }
  .nav-tile .nav-dot { top: 5px; right: 5px; }
}
/* never an outline: the spots' SVG is 1 x 1 stretched over the picture - a focus ring grew into an ellipse over it (2026-11-21, the metal shop's plan) */
.nav-map-spot { cursor: pointer; fill: var(--cui-primary); fill-opacity: 0; stroke: var(--cui-primary); stroke-opacity: 0; stroke-width: 2; vector-effect: non-scaling-stroke; outline: none; }
.nav-map-spot:hover, .nav-map-spot:focus-visible { fill-opacity: .18; stroke-opacity: .9; outline: none; }
.nav-map-spot.item { fill: var(--cui-info); stroke: var(--cui-info); }
.nav-tabs-scroll { flex-wrap: wrap; border-bottom: 0; }
/* the tabs' line drawn under the other tabs and the rest of the row, not under the active one (bug-9) */
.nav-tabs-scroll .nav-item { border-bottom: var(--cui-border-width) solid var(--cui-border-color); }
.nav-tabs-scroll .nav-item:has(.active) { border-bottom-color: transparent; }
.nav-tabs-scroll::after { content: ''; flex: 1 0 0; border-bottom: var(--cui-border-width) solid var(--cui-border-color); }
.nav-tabs-scroll .nav-link { white-space: nowrap; display: flex; align-items: center; gap: 6px; margin-bottom: 0; }
.nav-tabs-scroll .nav-link.active { border-bottom-color: transparent; }
/* a narrow one (a phone): the tabs wrap into rows - a tab's shape can't join the content from an upper
   row, so the chosen one is underlined instead (2026-11-10) */
@container (max-width: 640px) {
  .nav-tabs-scroll { gap: 2px 4px; }
  .nav-tabs-scroll::after { display: none; }
  .nav-tabs-scroll .nav-item, .nav-tabs-scroll .nav-item:has(.active) { border-bottom: 0; }
  .nav-tabs-scroll .nav-link, .nav-tabs-scroll .nav-link.active { border: 0; border-bottom: 2px solid transparent; border-radius: 0; background: transparent; padding: 6px 8px; }
  .nav-tabs-scroll .nav-link.active { border-bottom-color: var(--cui-primary); color: var(--cui-emphasis-color); }
}
.nav-pic-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 16px; }
.nav-pic-card { position: relative; }
.nav-pic-button { display: block; width: 100%; padding: 0; border: 0; background: transparent; border-radius: 8px; overflow: hidden; }
.nav-pic-label { position: absolute; top: 3%; right: 2%; z-index: 4; display: flex; align-items: center; gap: 8px; padding: 2px 8px; border-radius: 8px; font-size: .875rem; background: color-mix(in srgb, var(--cui-body-bg) 80%, transparent); }
.nav-map-tip { position: absolute; transform: translate(-50%, -110%); pointer-events: none; white-space: nowrap; padding: 3px 8px; border-radius: 6px; background: var(--cui-body-bg); border: 1px solid var(--cui-border-color); box-shadow: 0 4px 14px rgba(0,0,0,.15); font-size: .85rem; display: flex; align-items: center; gap: 6px; z-index: 3; }
`
