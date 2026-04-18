/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Player, Manager } from './types';

export const UPCOMING_PLAYERS: Player[] = [
  {
    id: '1',
    name: 'K. De Bruyne',
    rating: 89,
    position: 'CM',
    price: '0',
    image: 'https://picsum.photos/seed/kdb/400/500',
    status: 'upcoming'
  },
  {
    id: '2',
    name: 'M. Salah',
    rating: 88,
    position: 'RW',
    price: '0',
    image: 'https://picsum.photos/seed/salah/400/500',
    status: 'upcoming'
  },
  {
    id: '3',
    name: 'B. Saka',
    rating: 86,
    position: 'RW',
    price: '0',
    image: 'https://picsum.photos/seed/saka/400/500',
    status: 'upcoming'
  }
];

export const MY_SQUAD: Player[] = [
  {
    id: '101',
    name: 'M. Rashford',
    rating: 94,
    position: 'ST',
    price: '18.5M',
    image: 'https://picsum.photos/seed/rashford/400/500',
    status: 'sold'
  },
  {
    id: '102',
    name: 'L. Diaz',
    rating: 89,
    position: 'LW',
    price: '12.0M',
    image: 'https://picsum.photos/seed/diaz/400/500',
    status: 'sold'
  },
  {
    id: '103',
    name: 'A. Becker',
    rating: 91,
    position: 'GK',
    price: '22.5M',
    image: 'https://picsum.photos/seed/becker/400/500',
    status: 'sold'
  }
];

export const CURRENT_PLAYER: Player = {
  id: 'haaland',
  name: 'HAALAND',
  rating: 91,
  position: 'ST',
  price: '850,000',
  image: 'https://picsum.photos/seed/haaland/600/800',
  stats: {
    PAC: 89,
    SHO: 93,
    PAS: 66,
    DRI: 80,
    DEF: 45,
    PHY: 88
  },
  nation: 'Norway',
  club: 'Man City'
};

export const MANAGERS: Manager[] = [
  {
    id: 'm1',
    name: 'Alex Rivera',
    nickname: 'The Tactician',
    squadValue: '$450M',
    topPlayers: ['M. Salah', 'K. De Bruyne', 'Alisson'],
    rank: 1,
    avatar: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: 'm2',
    name: 'Jordan Lee',
    nickname: 'Bid Master',
    squadValue: '$410M',
    topPlayers: ['Haaland', 'Vinícius Jr.'],
    rank: 2,
    avatar: 'https://picsum.photos/seed/user2/100/100'
  },
  {
    id: 'm3',
    name: 'Sam Chen',
    nickname: 'Underdog',
    squadValue: '$395M',
    topPlayers: ['Saka', 'Bellingham'],
    rank: 3,
    avatar: 'https://picsum.photos/seed/user3/100/100'
  },
  {
    id: 'm4',
    name: 'Casey Miller',
    nickname: 'The Scout',
    squadValue: '$380M',
    topPlayers: ['Mbappé', 'Pedri'],
    rank: 4,
    avatar: 'https://picsum.photos/seed/user4/100/100'
  }
];
