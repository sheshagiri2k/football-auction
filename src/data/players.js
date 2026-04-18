/**
 * Fixed list of football players available for auction.
 * Each player has an id, name, position, rating, and base_price.
 */
const PLAYERS = [
  { id: 1,  name: "Erling Haaland",      position: "ST",  rating: 94, base_price: 30 },
  { id: 2,  name: "Kylian Mbappé",       position: "ST",  rating: 93, base_price: 28 },
  { id: 3,  name: "Vinícius Júnior",     position: "LW",  rating: 92, base_price: 26 },
  { id: 4,  name: "Kevin De Bruyne",     position: "CM",  rating: 91, base_price: 24 },
  { id: 5,  name: "Jude Bellingham",     position: "CAM", rating: 90, base_price: 22 },
  { id: 6,  name: "Rodri",               position: "CDM", rating: 90, base_price: 22 },
  { id: 7,  name: "Bukayo Saka",         position: "RW",  rating: 89, base_price: 20 },
  { id: 8,  name: "Virgil van Dijk",     position: "CB",  rating: 89, base_price: 20 },
  { id: 9,  name: "Thibaut Courtois",    position: "GK",  rating: 90, base_price: 22 },
  { id: 10, name: "Lamine Yamal",        position: "RW",  rating: 88, base_price: 18 },
  { id: 11, name: "Florian Wirtz",       position: "CAM", rating: 88, base_price: 18 },
  { id: 12, name: "William Saliba",      position: "CB",  rating: 87, base_price: 16 },
  { id: 13, name: "Federico Valverde",   position: "CM",  rating: 88, base_price: 18 },
  { id: 14, name: "Marc-André ter Stegen", position: "GK", rating: 88, base_price: 18 },
  { id: 15, name: "Phil Foden",          position: "LW",  rating: 88, base_price: 18 },
];

module.exports = PLAYERS;
