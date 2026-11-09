import React from 'react'
import { dashboardRegistry } from 'src/dashboardRegistry'
import { packageT } from 'src/i18n'
import DemoNavigator from './DemoNavigator'

const t = packageT('demo-navigator')

// The Dashboard navigator (iot AGENTS_TO_DO.md, long task 14, 2026-11-09): one component, three ways to
// find a card - a tree with a filter, a strip of zones, a map of a building's storeys. A first, static
// look: the map's one storey picture; the tree, the strip and the live data come with the long task.
dashboardRegistry.registerComponent({
  key: 'demo.navigator',
  title: t('Navigator'),
  description: t('Find a card: a tree with a filter, a strip of zones, a map of the storeys'),
  Component: () => React.createElement(DemoNavigator),
})
