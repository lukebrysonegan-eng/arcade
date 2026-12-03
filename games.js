// The list of everything shown in Luke's Arcade.
// To add a game: put its files in games/<folder-name>/index.html, then add one line below.
//   name:  what the tile says
//   url:   "games/<folder-name>/"  (or a full https:// link for something hosted elsewhere)
//   h:     tile colour, any number from 0 to 359 (0 red, 120 green, 220 blue, 300 pink)
//   ext:   true only for things that still need Claude to run (opens in a new tab)
window.GAMES = [
  { name: "Patchwork",                url: "games/patchwork/",       h: 330 },
  { name: "Hold the Line",            url: "games/hold-the-line/",   h: 0 },
  { name: "Goal Line Stand",          url: "games/goal-line-stand/", h: 130 },
  { name: "Driftfall",                url: "games/driftfall/",       h: 210 },
  { name: "Last Bell Gym",            url: "games/last-bell-gym/",   h: 25 },
  { name: "Critterra",                url: "games/critterra/",       h: 100 },
  { name: "Ember Forge",              url: "games/ember-forge/",     h: 15 },
  { name: "Deep Bore",                url: "games/deep-bore/",       h: 260 },
  { name: "CardMarket",               url: "games/cardmarket/",      h: 280 },
  { name: "Threadbox Clothing Maker", url: "games/threadbox/",       h: 300 },
  { name: "3D Print Co.",             url: "games/3d-print-co/",     h: 170 },
  { name: "Shortlist Product Finder", url: "https://claude.ai/artifact/FTgbeQCjwGuy36Ygv6h6Sw", h: 190, ext: true },
];
