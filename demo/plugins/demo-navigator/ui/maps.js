// The map's buildings (iot AGENTS_TO_DO.md, long task 14): each by its titles in the Dashboard's tree, its
// storeys top first - a storey's picture (a block, images/dashboard/v2 make_folder_renders.py
// storey_block(), the library's dashboard/navigator/) and its hot spots (the rooms' floors and the
// aquariums, in the picture's shares - written by the same render). A zone with no storeys - one block
// (its folder's own picture). `tab` - a building with its own tab in the navigator (the user, 2026-11-10:
// Owner's house, Office building, Workshop, Hangar); every zone is on the Map tab.
import ground from './assets/storey-ground.webp'
import groundSpots from './assets/storey-ground.json'
import upper from './assets/storey-upper.webp'
import upperSpots from './assets/storey-upper.json'
import office1 from './assets/storey-office-1.webp'
import office1Spots from './assets/storey-office-1.json'
import office2 from './assets/storey-office-2.webp'
import office2Spots from './assets/storey-office-2.json'
import office3 from './assets/storey-office-3.webp'
import office3Spots from './assets/storey-office-3.json'

export const BUILDINGS = [
  {
    path: ['Premises', "Owner's house"],
    tab: true,
    storeys: [
      { title: 'Upper floor', image: upper, spots: upperSpots },
      { title: 'Ground floor', image: ground, spots: groundSpots },
    ],
  },
  {
    path: ['Premises', 'Office building'],
    tab: true,
    storeys: [
      { title: 'Floor 3', image: office3, spots: office3Spots },
      { title: 'Floor 2', image: office2, spots: office2Spots },
      { title: 'Floor 1', image: office1, spots: office1Spots },
    ],
  },
  { path: ['Premises', 'Workshop'], tab: true },
  { path: ['Premises', 'Hangar'], tab: true },
  { path: ['Premises', 'Field'] },
]

// an item's card in its room - by the kind the render tagged it with
export const ITEM_COMPONENTS = { aquarium: 'aquarium.dashboard' }
