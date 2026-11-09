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
 * The tree: { roots, byId } - each node { card, children, parent, path (titles from the root), depth,
 * status }. A component card at a level (the navigator itself among them) is left out - it is not a place
 * to go to.
 */
export const buildTree = (cards, live) => {
  const byId = new Map()
  for (const card of cards) {
    if (card.type === 'component') continue
    byId.set(card.id, { card, children: [], parent: null })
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
      node.path = [...path, node.card.title]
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

/** A node by its titles from the root, or null. */
export const findByPath = (roots, titles) => {
  let list = roots
  let node = null
  for (const title of titles) {
    node = list.find((n) => n.card.title === title) ?? null
    if (!node) return null
    list = node.children
  }
  return node
}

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

/** Opens a card on the Dashboard (the app's hash router - no router import in a plugin). */
export const openCard = (id) => {
  window.location.hash = `#/dashboard/${id}`
}
