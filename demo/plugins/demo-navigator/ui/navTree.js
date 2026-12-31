import { cardTitle } from 'src/views/dashboard/pageTitle'

// The navigator's data (iot AGENTS_TO_DO.md, long task 14): the Dashboard's cards the person sees as a
// tree, each with its path and its status - the worst of its own process's and its descendants'.

// worst first
export const STATUS_ORDER = ['critical', 'warning', 'ok', 'none']
export const STATUS_COLOR = {
  critical: 'var(--cui-danger)',
  warning: 'var(--cui-warning)',
  ok: 'var(--cui-success)',
  none: 'var(--cui-secondary-color)',
}

const worst = (a, b) => (STATUS_ORDER.indexOf(a) <= STATUS_ORDER.indexOf(b) ? a : b)

/** One process's status from the live state (useProcessesLiveState). */
const processStatus = (live, processId) => {
  if (processId == null) return 'none'
  const p = live[processId]
  if (!p) return 'none'
  return p.critical ? 'critical' : p.warning ? 'warning' : 'ok'
}

/**
 * The tree: { roots, byId } - each node { card, label (the title in the viewer's language), children, parent,
 * path (the labels from the root), depth, status }. A component card at a level (the navigator itself among them) is left out - it is not a place
 * to go to.
 */
export const buildTree = (cards, live) => {
  const byId = new Map()
  for (const card of cards) {
    if (card.type === 'component') continue
    byId.set(card.id, { card, label: cardTitle(card), children: [], parent: null })
  }
  const roots = []
  for (const node of byId.values()) {
    const parent = node.card.parentId != null ? byId.get(node.card.parentId) : null
    if (parent) {
      node.parent = parent
      parent.children.push(node)
    } else if (node.card.parentId == null) roots.push(node)
  }
  const order = (list) => list.sort((a, b) => (a.card.position ?? 0) - (b.card.position ?? 0))
  const walk = (list, path, depth) => {
    order(list)
    for (const node of list) {
      node.path = [...path, node.label]
      node.depth = depth
      walk(node.children, node.path, depth + 1)
      node.status = node.children.reduce(
        (s, c) => worst(s, c.status),
        processStatus(live, node.card.processId),
      )
    }
  }
  walk(roots, [], 0)
  return { roots, byId }
}

/** The card at a place of the map (maps.js) - by its id, so a renamed or moved card keeps its place - or null. */
export const nodeAt = (tree, places, key) => tree.byId.get(places?.[key]) ?? null

/** Every node, depth first. */
export const allNodes = (roots) => {
  const out = []
  const walk = (list) => {
    for (const n of list) {
      out.push(n)
      walk(n.children)
    }
  }
  walk(roots)
  return out
}

/** A card's page on the Dashboard - opened through the app's router (src/navigation useAppNavigate). */
export const cardPath = (id) => `/dashboard/${id}`
