// The map's buildings (iot AGENTS_TO_DO.md, long task 14): each a tab of the navigator with its storeys, top
// first - a storey's picture (a block, images/dashboard/v2 make_folder_renders.py storey_block(), the
// library's dashboard/navigator/) and its hot spots (the rooms' floors and the aquariums, in the picture's
// shares - written by the same render). A building with no storeys - one block (its folder's own picture).
// `key` - a place on the map, never a card's title: a title is the person's to change. Which card stands at a
// place is in the navigator card's own parameters, `params.places` = { key: card id } (migration 113); a
// room's key is the name the render gave it (`title` in the hot spots).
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
    key: 'house',
    storeys: [
      { key: 'house-upper', image: upper, spots: upperSpots },
      { key: 'house-ground', image: ground, spots: groundSpots },
    ],
  },
  {
    key: 'office',
    storeys: [
      { key: 'office-3', image: office3, spots: office3Spots },
      { key: 'office-2', image: office2, spots: office2Spots },
      { key: 'office-1', image: office1, spots: office1Spots },
    ],
  },
  { key: 'workshop' },
  { key: 'hangar' },
]

// an item's card in its room - by the kind the render tagged it with
export const ITEM_COMPONENTS = { aquarium: 'aquarium.dashboard' }
