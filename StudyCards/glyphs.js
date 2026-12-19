/* 🖊️ Glyphs: icons drawn for Estudiamos that can stand in for the emoji (Settings → Icons).
   The emoji stays in the page as hidden text, so labels, copying and screen readers work as before; only its picture changes.
   Left alone: your own text (cards, names), pictures that are part of a lesson, and the games.
   Drawing code, 24 × 24: o = circle x,y,r · r = box x,y,w,h,corner · t = turned around degrees,x,y (applies to the next parts) ·
   anything else is a path. "~" in front adds the soft fill, "*" fills it solid. Parts are separated by "|". */
const GL_ART = {
  // moving around the app
  decks: '~M3 8h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z|M5 8V6h14v2M7 6V4h10v2|M10 12h4',
  folder: '~M3 7a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  openfolder: 'M4 18V6.5A1.5 1.5 0 0 1 5.5 5H9l2.5 3H18a1.5 1.5 0 0 1 1.5 1.5V11|~M4 19l2.6-8H22l-2.6 8z',
  book: '~M12 6.5C9.5 4.8 6.5 4.5 3 5v13c3.5-.5 6.5-.2 9 1.5 2.5-1.7 5.5-2 9-1.5V5c-3.5-.5-6.5-.2-9 1.5z|M12 6.5v13',
  books: '~r3,4,4.5,16,1|r7.5,4,4.5,16,1|t-14,16,12|~r14.5,4.6,4,15.4,1|t0,0,0|M3 8h9',
  onebook: '~M6.5 3.5H18v17H7.5A2.5 2.5 0 0 1 5 18V5a1.5 1.5 0 0 1 1.5-1.5z|M5 18a2.5 2.5 0 0 1 2.5-2.5H18|M9 7.5h5',
  abacus: 'r4,3,16,18,2|M4 9h16M4 15h16|*o8,6,1.5|*o12,6,1.5|*o9,12,1.5|*o16,12,1.5|*o12,18,1.5|*o16,18,1.5',
  numbers: '~r2.5,4,19,16,3|M6 10l1.5-1.2V15|M10 10.2c.5-1.8 3.2-1.5 2.9.4-.3 1.5-2.9 2.7-2.9 4.4h3|M15.5 9h3l-1.7 2.3c2.6.2 2.2 3.7-.1 3.7-.7 0-1.2-.2-1.5-.6',
  note: '*o7,18,2.6|*o17,16,2.6|M9.6 18V6l10-2v12M9.6 9.5l10-2',
  score: 'M3 6h18M3 10h18M3 14h18M3 18h18|*o9,16,2|M11 16V5|*o17,12,2|M19 12V3',
  microscope: 'M5 21h14|M6.5 17.5h7|~r7.5,3,4.5,9,1|M9.7 12v2.5|M14.5 6a6.5 6.5 0 0 1 1.5 12.3L14 21',
  palette: '~M12 3a9 9 0 1 0 0 18c1.8 0 2.2-1.3 1.5-2.5-.8-1.5 0-3 1.8-3H18a3 3 0 0 0 3-3C21 7 17 3 12 3z|*o7.5,12,1.2|*o9.5,7.7,1.2|*o14.5,7.5,1.2',
  laptop: '~r5,5,14,10,1.5|M4.5 15l-2 4h19l-2-4',
  elephant: '~M7.6 6C5 3.4 1.6 5.4 1.8 9.6c.2 3.6 2.6 5.8 5.4 4.9M16.4 6c2.6-2.6 6-.6 5.8 3.6-.2 3.6-2.6 5.8-5.4 4.9|M7.6 6C8.8 4.6 10.3 4 12 4s3.2.6 4.4 2|M7.2 14.5c1.8 1.1 2.6 2.2 2.6 4v.3c0 1.6 1.1 2.7 2.7 2.7h2.7v-2.6h-.9c-.5 0-.8-.3-.8-.8 0-1.500 1.300-2.500 3.300-3.600|*o9.2,10.2,1.1|*o14.8,10.2,1.1',
  monitor: '~r3,4,18,12,1.5|M12 16v4M8 20h8',
  pack: '~r5.5,2.5,13,19,1.5|M5.5 6.2h13M5.5 17.8h13|r9.3,8.7,5.4,6.6,.8',
  globe: '~o12,12,9|M3 12h18|M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18',
  translate: 'M2.5 6h10M7.5 3.5V6|M10.5 6c-1 4-3.5 6.7-7.5 8.2|M5 9c1 2.3 2.8 4 5 5|M12 21l4.5-11L21 21M13.6 17.2h5.8',
  columns: '~M3 9l9-5.5L21 9z|M6 9v8M10 9v8M14 9v8M18 9v8|M4 17h16M3 20.5h18',
  clock: '~o12,12,9|M12 7v5l3.5 2',
  mantelclock: '~M6 19V10a6 6 0 0 1 12 0v9z|M4 19h16v2H4z|o12,11.5,3.2|M12 10v1.5l1 .8|M12 4V2.5',
  alarm: '~o12,13,7|M12 9.5V13l2.5 1.5|M4 6.5L7 4M20 6.5L17 4|M7 19l-1.5 2M17 19l1.5 2',
  stopwatch: '~o12,14,7.5|M12 14l3-3.5|M10 3h4M12 3v3.5|M18 7l1.5-1.5',
  hourglass: '~M7 4v3c0 2.5 5 3.5 5 5s-5 2.5-5 5v3h10v-3c0-2.5-5-3.5-5-5s5-2.5 5-5V4z|M5.5 4h13M5.5 20h13',
  calendar: '~r3.5,5,17,15.5,2.5|M3.5 10h17|M8 3v4M16 3v4|*o8,14,1|*o12,14,1|*o16,14,1|*o8,17.2,1|*o12,17.2,1',
  up: 'M4 4v16h16|M7.5 15.5l4-4.5 3 2.5L20 7|M16 7h4v4',
  down: 'M4 4v16h16|M7.5 8l4 4.5 3-2.5L20 16|M16 16h4v-4',
  bars: '~r4,12,4,8,1|~r10,5,4,15,1|~r16,9,4,11,1|M2.5 20.5h19',
  trophy: '~M7 4h10v5a5 5 0 0 1-10 0z|M7 5.5H3.5C3.5 9 5 10.5 7.5 10.5M17 5.5h3.5c0 3.5-1.5 5-4 5|M12 14v3.5|M8 20.5h8l-1-3H9z',
  link: 't-45,12,12|M10 7.5H6.5a4.5 4.5 0 0 0 0 9H10|M14 7.5h3.5a4.5 4.5 0 0 1 0 9H14|M8 12h8',
  gear: '~M10.3 5.3L10.5 2.4L13.5 2.4L13.7 5.3L15.6 6.1L17.7 4.2L19.8 6.3L17.9 8.4L18.7 10.3L21.6 10.5L21.6 13.5L18.7 13.7L17.9 15.6L19.8 17.7L17.7 19.8L15.6 17.9L13.7 18.7L13.5 21.6L10.5 21.6L10.3 18.7L8.4 17.9L6.3 19.8L4.2 17.7L6.1 15.6L5.3 13.7L2.4 13.5L2.4 10.5L5.3 10.3L6.1 8.4L4.2 6.3L6.3 4.2L8.4 6.1zM15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0z',
  house: '~M5 10v10.5h14V10l-7-6z|M2.5 12L12 4l9.5 8|M10 20.5V15h4v5.5',
  // doing things
  pencil: '~M4 20l1-4.5L16 4.5a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19z|M14 6.5l3.5 3.5',
  writing: '~M18 13v7.5H4.5v-17H13|M8 8.5h4M8 12h2|M11 16l.6-2.6 7.4-7.4 2 2-7.4 7.4z',
  trash: '~M6 7l1 13.5h10L18 7z|M4 7h16|M9.5 7V4h5v3|M10 11v6M14 11v6',
  broom: 'M20 3.5l-7 8|~M9.5 10l5.5 5-3 6C7 21 4 19 3 15.5z|M7 19.5l2-3',
  scissors: 'o6.5,17.5,3|o17.5,17.5,3|M8.3 15.2L16.5 3.5M15.7 15.2L7.5 3.5',
  magnifier: '~o10.5,10.5,6.5|M15.5 15.5L21 21',
  repeat: 'M4 11V9.5A3.5 3.5 0 0 1 7.5 6H19|M16 3l3 3-3 3|M20 13v1.5a3.5 3.5 0 0 1-3.5 3.5H5|M8 21l-3-3 3-3',
  refresh: 'M19.5 9A8 8 0 0 0 5 8|M5 4v4.5h4.5|M4.5 15A8 8 0 0 0 19 16|M19 20v-4.5h-4.5',
  shuffle: 'M3 7h3.5c5 0 6 10 11 10H20|M3 17h3.5c1.7 0 2.9-1.2 3.9-2.8M13 9.5C14 8 15.5 7 17.5 7H20|M17.5 4.5L20 7l-2.5 2.5M17.5 14.5L20 17l-2.5 2.5',
  undo: 'M5 9h9a5 5 0 0 1 0 10H9|M9 5L5 9l4 4',
  redo: 'M19 9h-9a5 5 0 0 0 0 10h5|M15 5l4 4-4 4',
  wide: 'M3 12h18M6.5 8L3 12l3.5 4M17.5 8l3.5 4-3.5 4',
  tall: 'M12 3v18M8 6.5L12 3l4 3.5M8 17.5l4 3.5 4-3.5',
  brush: 'M20.5 3.5L11 13|~M10 11.5l2.5 2.5c.5 4-3 6.5-8.5 6 1.5-1 1.5-2.5 1.8-4.5.4-2.5 2.200-4 4.200-4z',
  sponge: '~r3,9,18,10,3|*o8,13,1.2|*o12.5,15.5,1.2|*o16.5,12.5,1.2|M7 5.5v.01M12 4v.01M16.5 5.5v.01',
  play: '~M7 4.5v15l12-7.5z',
  download: 'M12 3.5v11M7.5 10.5L12 15l4.5-4.5|M4 16v4h16v-4',
  upload: 'M12 15V4M7.5 8.5L12 4l4.5 4.5|M4 16v4h16v-4',
  save: '~M4 5a1.5 1.5 0 0 1 1.5-1.5H16L20.5 8v10.5a2 2 0 0 1-2 2h-13A1.5 1.5 0 0 1 4 19z|M8 3.5V8h7V3.5|M8 20.5V14h8.5v6.5',
  clipboard: '~r5,4.5,14,16.5,2|r9,2.8,6,3.6,1|M8.5 11h7M8.5 14.5h7M8.5 18h4',
  page: '~M6 3h8.5L19 7.5V21H6z|M14 3v5h5|M9 12.5h7M9 16.5h7',
  notepad: '~r5,5,14,16,2|M8.5 3v4M12 3v4M15.5 3v4|M8.5 11.5h7M8.5 15h7M8.5 18h4',
  receipt: '~M5 3.5l2 1.5 2.5-1.5L12 5l2.5-1.5L17 5l2-1.5v17L17 19l-2.5 1.5L12 19l-2.5 1.5L7 19l-2 1.5z|M8.5 9.5h7M8.5 13.5h7',
  cards: 't12,14,14|r9.5,4.5,10,14,2|t-8,10,12|~r4.5,5.5,10,14,2|M7.5 10h4M7.5 13.5h4',
  cardindex: '~r3,8,18,12,2|M6 8V5h12v3|M7 12.5h6M7 16h9',
  tag: '~M3.5 4.5v7L13 21l8-8-9.5-9.5h-7a1 1 0 0 0-1 1z|*o8,8,1.4',
  box: '~M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z|M3.5 7.5L12 12l8.5-4.5M12 12v9',
  camera: '~M3 8.5A1.5 1.5 0 0 1 4.5 7H8l1.5-2.5h5L16 7h3.5A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z|o12,13.3,3.6',
  picture: '~r3,4.5,18,15,2|o8.5,9.5,1.6|M3.5 17.5l5-4.5 3.5 3 4-5 4.5 5',
  clapper: '~r3.5,10,17,10.5,1.5|M3.5 10L20 5.8l-.8-3L2.8 7z|M8 5.7l2.3 2.6M13.3 4.3l2.3 2.6',
  film: '~r3,5,18,14,2|M7.5 5v14M16.5 5v14|M3 9.7h4.5M3 14.3h4.5M16.5 9.7H21M16.5 14.3H21',
  speaker: '~M4 9.5h3.5L12 5.5v13l-4.5-4H4z|M15 9.5a3.5 3.5 0 0 1 0 5|M17.5 7a7 7 0 0 1 0 10',
  mute: '~M4 9.5h3.5L12 5.5v13l-4.5-4H4z|M15.5 9.5l5 5M20.5 9.5l-5 5',
  mic: '~r9,3,6,11,3|M5.5 11.5a6.5 6.5 0 0 0 13 0|M12 18v3M8.5 21h7',
  handmic: '~o15.5,8.5,5|M12 12l-8 8.5M11 8.5l4.5 4.5',
  headphones: 'M4 15v-2.5a8 8 0 0 1 16 0V15|~r3,14,4.5,6.5,1.8|~r16.5,14,4.5,6.5,1.8',
  ear: '~M7 10a5.5 5.5 0 0 1 11 0c0 4-3.5 4.5-4 7.5-.3 2-1.5 3-3 3s-3-1-3-3|M10 10.5a2.5 2.5 0 0 1 5 0c0 1.5-1.5 1.8-1.5 3',
  eye: '~M2.5 14.5C5 10.3 8.3 8.5 12 8.5s7 1.8 9.5 6c-2.5 4.2-5.8 6-9.5 6s-7-1.8-9.5-6z|*o12,14.5,2.7|M12 8.5V5.3|M6.3 10.2L4.6 7.7|M17.7 10.2l1.7-2.5|M2.5 14.5C5 10.3 8.3 8.5 12 8.5s7 1.8 9.5 6c-2.5 4.2-5.8 6-9.5 6s-7-1.8-9.5-6z',
  bell: '~M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z|M10 20.8c.9 1 3.1 1 4 0|M12 5V3',
  lock: '~r5,10.5,14,10,2|M8 10.5V7.5a4 4 0 0 1 8 0v3|M12 14.5v2.5',
  unlock: '~r5,10.5,14,10,2|M8 10.5V7a4 4 0 0 1 7.7-1.5|M12 14.5v2.5',
  key: 't-45,12,12|~M11.6 10.9H22V16.6H19.9V13.1H17.3V16H15.2V13.1H11.6A5.2 5.2 0 1 1 11.6 10.9zM8.3 12a2.4 2.4 0 1 0-4.8 0 2.4 2.4 0 1 0 4.8 0z',
  keyboard: '~r2.5,6,19,12.5,2|M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M6.5 14h.01M17.5 14h.01|M10 14.5h4',
  compass: '~o12,12,9|*M15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3z',
  // how it went
  flame: '~M12 2.5c1 3.5 6.5 6 6.5 12a6.5 6.5 0 0 1-13 0c0-2.5 1.3-4.3 2.8-5.5.2 1.5.8 2.3 1.7 2.8C9.5 8 10 5 12 2.5z|M12 21c-1.8 0-3-1.2-3-2.9 0-1.6 1.5-2.5 3-4.6 1.5 2.1 3 3 3 4.6 0 1.7-1.2 2.9-3 2.9z',
  star: '~M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z',
  sparkles: '~M10 5l1.8 5.2L17 12l-5.2 1.8L10 19l-1.8-5.2L3 12l5.2-1.8z|M18 3v5M15.5 5.5h5|M19 16.5v4M17 18.5h4',
  bolt: '~M13.5 2.5L5 13.5h6l-1 8 9-11.5h-6z',
  target: '~o12,12,9|o12,12,5.3|*o12,12,1.8',
  check: '~r3.5,3.5,17,17,4|M8 12.3l3 3 5.2-6.3',
  cross: 'M5.5 5.5l13 13M18.5 5.5l-13 13',
  plus: 'M12 5v14M5 12h14',
  warn: '~M12 3.5L22 20.5H2z|M12 10v5|M12 17.8v.01',
  question: '~o12,12,9|M9.3 9.5a2.7 2.7 0 1 1 4 2.4c-.9.5-1.3 1-1.3 2|M12 17v.01',
  bang: 'M12 4v10|M12 19v.01',
  bulb: '~M8.5 16.5c0-2-3-3.3-3-7a6.5 6.5 0 0 1 13 0c0 3.7-3 5-3 7z|M9 19.2h6M10.5 21.8h3|M10 10l2 2 2-2M12 12v4',
  medal: '~o12,15,5.8|M8 10L4.5 3h5L12 8l2.5-5h5L16 10|M12 12.7v4.6',
  crown: '~M4 18.5L2.5 7.5 8 11.5l4-7.5 4 7.5 5.5-4-1.5 11z|M4 21.5h16',
  flagdone: 'M5 21.5V3.5|~M5 4h14v10H5z|*M5 4h4.7v5H5zM14.3 4H19v5h-4.7zM9.7 9h4.6v5H9.7z',
  flag: 'M5 21.5V3|~M5 4.5c4-2 7 2 14 0v9c-7 2-10-2-14 0z',
  snow: 'M12 2.5v19M3.8 7.3l16.4 9.4M20.2 7.3L3.8 16.7|M9.5 4l2.5 2.3L14.5 4M9.5 20l2.5-2.3 2.5 2.3|M3.8 10.7l3.3-1.2-.8-3.4M20.2 13.3l-3.3 1.2.8 3.4M20.2 10.7l-3.3-1.2.8-3.4M3.8 13.3l3.3 1.2-.8 3.4',
  party: '~M3 21l5-13 8 8z|M13 8c2 0 2.5-2.5 1-4.5|M16 11c0-2 2.5-3 5-1.5|M18.5 4v.01M20.5 14.5v.01M9.5 3.5v.01',
  balloon: '~M12 2.5c3.8 0 6.5 3 6.5 6.7 0 3.8-3.3 7.3-6.5 7.3s-6.5-3.5-6.5-7.3c0-3.7 2.7-6.7 6.5-6.7z|M12 16.5c-2 2.5 2 2.5 0 5.5|M14.5 6c1 .6 1.5 1.5 1.5 2.5',
  gift: '~r4,11,16,9.5,1|r3,7.5,18,3.5,1|M12 7.5v13|M12 7.5C9 7.5 7 6.5 7 4.8 7 2.5 11 2.5 12 7.5c1-5 5-5 5-2.7 0 1.7-2 2.7-5 2.7z',
  seedling: 'M12 21v-9|~M12 12.5C12 8 9 6 3.5 6c0 4.5 3 6.5 8.5 6.5z|~M12 10c0-4 3-6 8.5-6 0 4.5-3 6-8.5 6z|M7 21h10',
  herb: 'M6 21C8 13 12 8 19 3.5|~M9.5 14c-4 .5-6-1.5-6-5.5 4-.5 6 1.5 6 5.5z|~M12 10c-1.5-3.5-.5-6 3-7.5 1.5 3.5.5 6-3 7.5z|~M9.5 15c2.5-3 5.5-3.5 9-1-2.5 3-5.5 3.5-9 1z',
  peanut: '~M15.5 3c3.3 0 5 2.5 5 5s-1.8 3.8-3.5 4.8-1.8 1.7-2.5 3.7c-.8 2.6-2.8 4.5-5.5 4.5-3.3 0-5.5-2.5-5.5-5.5 0-2.8 2-4.5 4-5.3s2.3-1.3 3-3.2C11.3 4.5 13 3 15.5 3z|M8 14.5l2 2M15 7l2 2M7.5 18h.01M17.5 5.8h.01',
  coffee: '~M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z|M17 10.5h1.5a2.7 2.7 0 0 1 0 5.5H17|M8 3v3M12.5 3v3',
  // people, talking, games
  person: '~o12,8,4|~M4.5 20.5c0-4 3-6.5 7.5-6.5s7.5 2.5 7.5 6.5z',
  people: '~o9,8.5,3.5|~M2.5 20c0-4 2.5-6 6.5-6s6.5 2 6.5 6z|M15.5 5.2a3.5 3.5 0 0 1 0 6.6M18 14.5c2.2.8 3.5 2.7 3.5 5.5',
  speech: '~M4 4.5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8.5L7 20.5v-4H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z|M7.5 9h9M7.5 12.5h5.5',
  talking: '~M4 20.5V17c-.8-1.5-1.5-3-1.5-5A6.5 6.5 0 0 1 14 8.5l1.5 4-1.5.8V16a1.5 1.5 0 0 1-1.5 1.5h-2v3z|M18 9a6 6 0 0 1 0 6.5M20.5 6.5a9.5 9.5 0 0 1 0 11.5',
  handshake: '*r.8,7.6,3,9.8,1|*r20.2,7.6,3,9.8,1|~M19 9h-2.5l-3.1-1.4c-.6-.2-1.2-.1-1.7.3l-2.8 2.7c-1 1 .2 2.7 1.6 2.1l2.1-1 5.3 4.6H19z|~M5 9h2.6l2.6-1.2.9.5-2.2 2.3c-1 1 .2 2.7 1.6 2.1l2.1-1 5.1 4.5c1 1-.2 2.4-1.4 1.7.4 1.2-1 2-2 1.2 0 1.1-1.4 1.5-2.3.7-.4.8-1.6.8-2.3.2L6.9 16.3H5z|M16.1 17.8l-2.5-2.1M13.9 19l-2.2-1.9',
  thumb: '~M8 10.5L12 3c1.8 0 2.8 1.2 2.5 3l-.5 3.5h5a2 2 0 0 1 2 2.3l-1 6.5a2.5 2.5 0 0 1-2.5 2.2H8z|r3,10.5,5,10,1',
  hand: '~M7.5 13V6a1.5 1.5 0 0 1 3 0V4a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1 3 0V8a1.5 1.5 0 0 1 3 0v7a6.5 6.5 0 0 1-12 3.5L3.8 14c-.8-1.6 1.2-2.8 2.3-1.5z|M10.5 6v5.5M13.5 5.5v6M16.5 8v3.5',
  gamepad: '~M7.5 7h9c3 0 5 4.5 5 8.5 0 3.5-3.2 4-5 1.5L15 15H9l-1.5 2c-1.8 2.5-5 2-5-1.5C2.5 11.5 4.5 7 7.5 7z|M8 9.5v3M6.5 11h3|*o15,12,1|*o17.3,10,1',
  puzzle: '~M4 8.5h4.5C7 5.5 8.5 3.5 10.5 3.5S14 5.5 12.5 8.5H17V13c3-1.5 4.5 0 4.5 2S20 18.5 17 17v4H4z',
  die: '~r4,4,16,16,3.5|*o8.5,8.5,1.3|*o15.5,8.5,1.3|*o12,12,1.3|*o8.5,15.5,1.3|*o15.5,15.5,1.3',
  wheel: '~o12,11,8|M12 3v16M4 11h16M6.3 5.3l11.4 11.4M17.7 5.3L6.3 16.7|M9.5 18.5L8 22M14.5 18.5L16 22',
  wall: '~r3,5,18,14,1|M3 9.7h18M3 14.3h18|M10 5v4.7M16.5 5v4.7M7 9.7v4.6M13.5 9.7v4.6M10 14.3V19M16.5 14.3V19',
  swords: 'M4 4l14 14M20 4L6 18|M4 4v3M4 4h3M20 4v3M20 4h-3|M12.5 18.5l6-6M11.5 18.5l-6-6|M18 18l2.5 2.5M6 18l-2.5 2.5',
  sword: '~M20 4v4.5l-8.5 8-4-4L15.5 4z|M5 11.5l7.5 7.5|M8.5 15.5L4 20',
  shield: '~M12 3l8 2.5V12c0 4.5-3.5 7.5-8 9.5-4.5-2-8-5-8-9.5V5.5z|M12 3v18.5',
  pawn: '~o12,7,3.5|~M9.5 11h5c0 3 1 5 3 7h-11c2-2 3-4 3-7z|M5 21h14|M8.5 11h7',
  robot: '~r4.5,8,15,11.5,3|*o9.5,13,1.4|*o14.5,13,1.4|M10 16.5h4|M12 8V4.5|*o12,4,1.3|M2 12v4M22 12v4',
  map: '~M3 6.5L9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z|M9 4v13.5M15 6.5V20',
  pin: '~M12 21.5C8 16.5 5.5 13 5.5 9.5a6.5 6.5 0 0 1 13 0c0 3.5-2.5 7-6.5 12z|o12,9.5,2.5',
  city: '~r3,10,6,11,0|~r9,4,7,17,0|~r16,12,5,9,0|M12 8h1M12 12h1M12 16h1M5.5 14h1M5.5 17.5h1M18 15.5h1',
  coin: '~o12,12,9|M15 9c-.5-1.2-1.6-1.8-3-1.8-3.8 0-3.8 4.5 0 4.8s3.8 4.8 0 4.8c-1.5 0-2.7-.7-3.1-2|M12 5.5v13',
  moneybag: '~M9 7.5C5 10.5 3.5 14 3.5 16.5c0 3 2 4.5 4.5 4.5h8c2.5 0 4.5-1.5 4.5-4.5 0-2.5-1.5-6-5.5-9z|M9 7.5L7.5 3.5c3 1 6 1 9 0L15 7.5z|M12 10.5v8M14 12.7c-2-1.2-4-.4-4 .8 0 2 4 .7 4 2.5 0 1.3-2.2 2-4 .8',
  banknote: '~r2.5,6,19,12,1.5|o12,12,3|M6 9.5h.01M18 14.5h.01',
  gem: '~M7 4h10l4.5 6L12 21 2.5 10z|M2.5 10h19|M7 4l2 6 3 11 3-11 2-6|M9 10l3-6 3 6',
  // subjects and tools
  flask: 'M8.5 3.5h7M10 3.5v6L5 18.8A1.5 1.5 0 0 0 6.3 21h11.4a1.5 1.5 0 0 0 1.3-2.2L14 9.5v-6|~M7 15.5h10l2 3.3a1.5 1.5 0 0 1-1.3 2.2H6.3A1.5 1.5 0 0 1 5 18.8z',
  tube: 't35,12,12|M9.5 3.5v15a2.5 2.5 0 0 0 5 0v-15|~M9.5 11h5v7.5a2.5 2.5 0 0 1-5 0z|M8 3.5h8',
  telescope: 't-25,12,10|~r4,7.5,9,5,1|~r13,6,7,8,1|t0,0,0|M11 14l-4 7.5M13 14l4 7.5M12 14v5',
  rock: '~M3 18.5l2-7L10.5 6l6 1 4.5 6-1 5.5-5 2H6z|M10.5 6l1.5 6-7-.5M12 12l4.5-5M12 12l3 8.5',
  ruler: '~M4 20V4l16 16z|M8 16v-3l3 3z',
  brain: '~M12 5.5C10.5 3 7 3.5 6.8 6.3 4 6.5 3 9.5 4.7 11.5 2.8 13.5 4 16.8 6.7 17c.3 3 4 3.8 5.3 1.5 1.3 2.3 5 1.5 5.3-1.5 2.7-.2 3.9-3.5 2-5.5 1.7-2 .7-5-2.1-5.2C17 3.5 13.5 3 12 5.5z|M12 5.5v13|M7.5 10c1.2 0 2.2.6 2.2 1.8M16.5 10c-1.2 0-2.2.6-2.2 1.8',
  cap: '~M12 4.5L23 9.5l-11 5-11-5z|M6 12v5c3.5 2.5 8.5 2.5 12 0v-5|M21.5 10.5v6',
  bug: '~M7 11a5 5 0 0 1 10 0v4a5 5 0 0 1-10 0z|M12 10v10M8 8.5h8|M9 6.5L7.5 4M15 6.5L16.5 4|M7 13.5H3.5M20.5 13.5H17M7.5 17l-3 2.5M16.5 17l3 2.5M7 10.5L4.5 8M17 10.5L19.5 8',
  phone: '~r6.5,2.5,11,19,2.5|M10.5 18.5h3',
  mail: '~r3,5.5,18,13.5,2|M3.5 7l8.5 6.5L20.5 7',
  drum: '~M4 9.5v7c0 2 3.5 3.5 8 3.5s8-1.5 8-3.5v-7|M4 9.5C4 7.5 7.5 6 12 6s8 1.5 8 3.5S16.5 13 12 13 4 11.5 4 9.5z|M8 12.5v7M16 12.5v7|M13 8.5l7-5.5',
  piano: '~r3,4.5,18,15,1.5|M9 13v6.5M15 13v6.5|*r7.3,4.5,3.4,8.5,.5|*r13.3,4.5,3.4,8.5,.5',
  sliders: 'M6 3.5v17M12 3.5v17M18 3.5v17|*r3.8,13,4.4,3.5,1|*r9.8,6,4.4,3.5,1|*r15.8,11,4.4,3.5,1',
  guitar: '~M12.5 8.5c-2-1-4 0-4.5 2-.3 1.3-1 1.5-2 1.8-3 1-3.5 4.7-1.3 6.9s6 1.7 7-1.3c.3-1 .5-1.7 1.8-2 2-.5 3-2.5 2-4.5z|o9.5,14.5,1.6|M11 13l8.5-8.5M18 3l3 3',
  trumpet: '~M15 11.5c3-.5 4.5-2 6-4.5v11c-1.5-2.5-3-4-6-4.5z|M3 12.5h12M3 10.5v4|M7.5 12.5V8M11 12.5V8|M7.5 12.5c-3 0-3 5 0 5h3.5c3 0 3-5 0-5',
  sun: '~o12,12,4.5|M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7',
  moon: '~M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
  rainbow: 'M3 18a9 9 0 0 1 18 0|M6.5 18a5.5 5.5 0 0 1 11 0|M10 18a2 2 0 0 1 4 0',
  heart: '~M12 20.5C6 16 3 13 3 9a4.8 4.8 0 0 1 9-2.3A4.8 4.8 0 0 1 21 9c0 4-3 7-9 11.5z',
  satchel: '~r4,8,16,12.5,3|M8.5 8V6a3.5 3.5 0 0 1 7 0v2|r8,14.5,8,6,1|M4 11.5h16',
  briefcase: '~r3,7.5,18,12.5,2|M8.5 7.5V5h7v2.5|M3 13h18M12 12v2.5',
  scroll: '~M8 4h10v13H8z|M8 4C5 4 5 8 8 8|M18 17c2.5 0 2.5 3.5 0 3.5H8c-2.5 0-2.5-3.5 0-3.5|M11 8.5h4M11 12h4',
  zzz: 'M4 6h6l-6 7h6|M13 12h5l-5 6h5|M16.5 4H20l-3.5 4H20',
  abc: 'M2.5 18.5L7.2 6h.6l4.7 12.500M4.300 14h6.400|o17.2,15,3.5|M20.7 11.300v7.200',
  hundred: 'M3 8.500L5 7v8|o10.2,11,2.2|o17.2,11,2.2|M4 19c5-1.500 10-1.500 16-.5',
  nosign: 'o12,12,9|M5.700 5.700l12.600 12.600',
  next: '~M4.500 5v14l9-7z|~M12.500 5v14l7-7z|M20.500 5v14',
  rocket: '~M12 2.5c4 3 5 7.5 4 13H8c-1-5.5 0-10 4-13z|o12,9,1.8|M8 12l-3 3.5v4l3.5-2M16 12l3 3.5v4l-3.5-2|M12 18.5v3'
};
const GL_OF = {
  '🗂': 'decks', '🗃': 'decks', '📁': 'folder', '📂': 'openfolder', '📖': 'book', '📚': 'books', '📗': 'onebook', '🧮': 'abacus', '🔢': 'numbers', '🎵': 'note', '🎶': 'note', '🎼': 'score',
  '🖥': 'monitor', '🐘': 'elephant', '🔬': 'microscope', '🎨': 'palette', '💻': 'laptop', '🌎': 'globe', '🌍': 'globe', '🌐': 'translate', '🏛': 'columns', '🕰': 'mantelclock', '🕒': 'clock', '⏰': 'alarm', '⏱': 'stopwatch', '⏳': 'hourglass',
  '📅': 'calendar', '🗓': 'calendar', '📈': 'up', '📉': 'down', '📊': 'bars', '🥧': 'bars', '🏆': 'trophy', '🔗': 'link', '⚙': 'gear', '🏠': 'house',
  '✏': 'pencil', '✍': 'writing', '📝': 'writing', '🗑': 'trash', '🧹': 'broom', '✂': 'scissors', '🔎': 'magnifier', '🔍': 'magnifier', '🔁': 'repeat', '🔄': 'refresh', '🔀': 'shuffle', '↩': 'undo', '↪️': 'redo', '↔️': 'wide', '↕️': 'tall', '🖌': 'brush', '🧽': 'sponge', '▶️': 'play', '⬆': 'upload',
  '⬇': 'download', '📥': 'download', '📤': 'upload', '💾': 'save', '📋': 'clipboard', '📄': 'page', '🗒': 'notepad', '🧾': 'receipt', '🎴': 'cards', '📇': 'cardindex', '🏷': 'tag', '📦': 'box',
  '📷': 'camera', '🖼': 'picture', '🎬': 'clapper', '🎞': 'film', '🔊': 'speaker', '🔇': 'mute', '🎙': 'mic', '🎤': 'handmic', '🎧': 'headphones', '👂': 'ear', '👁': 'eye', '🔔': 'bell',
  '🔒': 'lock', '🔓': 'unlock', '🔑': 'key', '⌨': 'keyboard', '🧭': 'compass',
  '🔥': 'flame', '⭐': 'star', '🌟': 'star', '✨': 'sparkles', '⚡': 'bolt', '🎯': 'target', '✅': 'check', '❌': 'cross', '➕': 'plus', '⚠': 'warn', '❓': 'question', '❗': 'bang', '💡': 'bulb',
  '🏅': 'medal', '👑': 'crown', '🏁': 'flagdone', '🏳': 'flag', '🚩': 'flag', '❄': 'snow', '🎉': 'party', '🎈': 'balloon', '🎁': 'gift', '🌱': 'seedling', '🌿': 'herb', '🥜': 'peanut', '☕': 'coffee',
  '👤': 'person', '👥': 'people', '💬': 'speech', '🗣': 'talking', '🤝': 'handshake', '👍': 'thumb', '✋': 'hand', '🎮': 'gamepad', '🧩': 'puzzle', '🎲': 'die', '🎡': 'wheel', '🧱': 'wall',
  '⚔': 'swords', '🗡': 'sword', '🛡': 'shield', '♟': 'pawn', '🤖': 'robot', '🗺': 'map', '📍': 'pin', '🏙': 'city', '🪙': 'coin', '💰': 'moneybag', '💵': 'banknote', '💎': 'gem',
  '⚗': 'flask', '🧪': 'tube', '🔭': 'telescope', '🪨': 'rock', '📐': 'ruler', '🧠': 'brain', '🎓': 'cap', '🐞': 'bug', '📱': 'phone', '📧': 'mail', '🥁': 'drum', '🎹': 'piano', '🎛': 'sliders', '🎸': 'guitar', '🎺': 'trumpet',
  '☀': 'sun', '🌙': 'moon', '🌈': 'rainbow', '💚': 'heart', '🎒': 'satchel', '💼': 'briefcase', '📜': 'scroll', '💤': 'zzz', '🚀': 'rocket',
  '🔤': 'abc', '💯': 'hundred', '🚫': 'nosign', '⏭': 'next', '📲': 'phone', '✉': 'mail', '🃏': 'cards', '☑': 'check', '👀': 'eye', '⏱': 'stopwatch', '💸': 'banknote', '💛': 'heart', '❤': 'heart', '🙂': 'person', '👋': 'hand', '🏘': 'city', '🗽': 'flag'
};
/* 🎨 Color glyphs: the same drawings, solid and shaded, in colors like the emoji's.
   "fill lines", then what differs, by part number (from 0, turns not counted): 2=#hex is that part's color, f2=#hex fills a part that is only an outline in the line glyphs. */
const GL_COLORS = {
  elephant: '#a9c0e6 #5d739b', monitor: '#7cb0ff #5d739b', pack: '#3f63e0 #f9bd35',
  decks: '#4b82f0 #2450b8 1=#f2a93b 2=#ffffff', folder: '#f9bd35 #c07f0a', openfolder: '#f9bd35 #c07f0a f0=#e0992a', book: '#5aa9f5 #1f5fae', books: '#e5534b #93302b f1=#3fae6a 2=#4b82f0',
  onebook: '#4cb866 #2a7f41 2=#ffffff', abacus: '#e9b277 #a8642a f0=#ffe9c7 2=#e5534b 3=#e5534b 4=#3b82f6 5=#3b82f6 6=#35a05a 7=#35a05a', numbers: '#4b82f0 #2450b8 1=#ffffff 2=#ffffff 3=#ffffff',
  note: '#7a5cf0 #5a3fd0', score: '#7a5cf0 #8a97ab 1=#7a5cf0 2=#7a5cf0 3=#7a5cf0 4=#7a5cf0', microscope: '#5b8cff #5d739b', palette: '#e9b277 #a86a2e 1=#e5534b 2=#3b82f6 3=#35a05a', laptop: '#7cc0ff #6b7c96',
  globe: '#49a9f2 #1c6fb8', translate: '#2f6fe0 #3b7cf0 3=#e5534b', columns: '#e3d3b0 #9a8552', clock: '#5b8cff #ffffff', mantelclock: '#b9783f #7d4e26 f1=#8f5729 f2=#fff4dc', alarm: '#ef5350 #b3443f 1=#ffffff',
  stopwatch: '#8ea1bd #5d739b 1=#ffffff', hourglass: '#ffd27a #a8642a', calendar: '#ffe4df #d64541', up: '#35a05a #7a89a0 1=#2fa35b 2=#2fa35b', down: '#e5534b #7a89a0 1=#e5534b 2=#e5534b',
  bars: '#35a05a #7a89a0 1=#e5534b 2=#3b82f6', trophy: '#f9bd35 #b97c08 3=#a8642a', link: '#7d8fa8 #7d8fa8', gear: '#93a3ba #4d5c74', house: '#ffd9a0 #c2553d 2=#8a5528',
  pencil: '#ffc53d #b9770a', writing: '#c9d8ee #6d82a3 f2=#ffc53d', trash: '#b8c4d4 #64748b', broom: '#f0b548 #a8642a', scissors: '#e5534b #8a97ab 0=#e5534b 1=#e5534b', magnifier: '#bfe3ff #3d6fa8 1=#a0652f',
  repeat: '#3b82f6 #3b82f6', refresh: '#3b82f6 #3b82f6', shuffle: '#3b82f6 #3b82f6', undo: '#3b82f6 #3b82f6', redo: '#3b82f6 #3b82f6', wide: '#3b82f6 #3b82f6', tall: '#3b82f6 #3b82f6',
  brush: '#3b82f6 #b9783f', sponge: '#ffc53d #c98a00 4=#7cc0ff', play: '#4b82f0 #2450b8', download: '#35a05a #7a89a0 0=#2fa35b', upload: '#3b82f6 #7a89a0 0=#3b82f6',
  save: '#4b82f0 #2450b8 f1=#c4d3ea f2=#f3f7ff', clipboard: '#d59a5b #7d4e26 f1=#8a97ab', page: '#c9d8ee #6d82a3', notepad: '#ffe08a #b07a10', receipt: '#d3deec #6d82a3', cards: '#4b82f0 #ffffff f0=#e5534b',
  cardindex: '#f2a93b #a86a10', tag: '#f2a93b #8a5510', box: '#cf9a5e #8a5a28', camera: '#74849c #3b485c f1=#a9d8ff', picture: '#c4e9ff #2e7fb8 f1=#ffc53d 2=#35a05a', clapper: '#6a7a92 #ffffff f1=#55657e', film: '#6a7a92 #cdd8e6',
  speaker: '#8ea1bd #3b82f6', mute: '#8ea1bd #e5534b', mic: '#a6b4c9 #6b7c96', handmic: '#a6b4c9 #6b7c96', headphones: '#7a5cf0 #6b7c96', ear: '#f3b98c #a8643a', eye: '#cfe4ff #3d6fa8 1=#2f6fe0',
  bell: '#ffc53d #b9770a', lock: '#ffc53d #8a6414 1=#8a97ab', unlock: '#ffc53d #8a6414 1=#8a97ab', key: '#f9bd35 #b97c08', keyboard: '#9fb0c8 #34425a', compass: '#4f9be8 #ffffff 1=#ffffff',
  flame: '#ff7a2f #cf430c 1=#ffd23e', star: '#ffc933 #c98700', sparkles: '#ffc933 #e0a010', bolt: '#ffbe2e #c97700', target: '#ef5350 #b3261e f1=#ffffff 2=#ef5350', check: '#35b36a #ffffff', cross: '#e5383b #e5383b', plus: '#7a5cf0 #7a5cf0',
  warn: '#ffc53d #5a3c00', question: '#ef5350 #ffffff', bang: '#e5383b #e5383b', bulb: '#ffd84a #b98500 1=#7a89a0 2=#7a89a0', medal: '#f9bd35 #3b6fd6 2=#8a6414', crown: '#f9bd35 #e09a12', flagdone: '#cfd8e6 #7a89a0 2=#3b485c', flag: '#ef5350 #7a89a0',
  snow: '#3aa6e8 #3aa6e8', party: '#ffc53d #e5534b 2=#3b82f6 3=#35a05a', balloon: '#ef5350 #8a97ab 2=#ffd0cf', gift: '#ef5350 #b3261e f1=#ef5350 2=#ffd23e 3=#ffd23e', seedling: '#4cb866 #2f8a48', herb: '#4cb866 #2f8a48', peanut: '#dba561 #935d20',
  coffee: '#b9783f #8f5c2e 2=#a9b6c8', person: '#6f8df5 #3a55b8', people: '#6f8df5 #5570cf', speech: '#5b8cff #ffffff', talking: '#7c6cf0 #7c6cf0', handshake: '#f9c98f #c07c3c 0=#3b82f6 1=#35a05a 2=#dd9c62', thumb: '#f9c35a #b97c08 f1=#3b82f6', hand: '#f9c35a #c08a2a',
  gamepad: '#7c6cf0 #ffffff 3=#ffffff 4=#ffffff 2=#ffffff', puzzle: '#4cb866 #2a7f41', die: '#ef5350 #ffffff', wheel: '#ffd9a0 #d64541 2=#3b6fd6', wall: '#d9694a #8f3a22', swords: '#8a97ab #8a97ab 2=#d09415 3=#a0652f', sword: '#b4c2d6 #a0652f 1=#d09415',
  shield: '#4b82f0 #dbe6ff', pawn: '#74849c #55657e', robot: '#8ea1bd #6b7c96 1=#ffffff 2=#ffffff 3=#ffffff 5=#ef5350', map: '#8fd19a #3a8a52', pin: '#ef5350 #b3261e f1=#ffffff', city: '#5b8cff #ffe9a8 0=#8ea1bd 2=#7a5cf0',
  coin: '#f9bd35 #9a6200', moneybag: '#f0b548 #8a5a10 f1=#b97c08', banknote: '#4cb866 #1f6b3a f1=#c9efd2', gem: '#5cc3f7 #1c7fc0', flask: '#4cb866 #7a93ad f0=#d9ecfb', tube: '#35c46a #7a93ad f0=#d9ecfb', telescope: '#5b8cff #5d739b 1=#f2a93b',
  rock: '#a3afc0 #667489', ruler: '#ffc53d #b97c08', brain: '#f59ab5 #b8476d', cap: '#5b6fd6 #f2a93b f1=#4656b5', bug: '#ef5350 #8c3a38', phone: '#4f8df0 #ffffff', mail: '#7cb0ff #2450b8', drum: '#ef5350 #a8642a f1=#ffe9c7 2=#ffd9a0',
  piano: '#dbe3ee #8a97ab 2=#34425a 3=#34425a', sliders: '#3b82f6 #8a97ab 1=#e5534b 2=#3b82f6 3=#35a05a', guitar: '#e07a3a #9a5422 f1=#6e3a14', trumpet: '#f9bd35 #d09415', sun: '#ffc933 #f2a516', moon: '#ffd25a #c98700', rainbow: '#ef5350 #ef5350 1=#ffc53d 2=#3b82f6',
  heart: '#35b36a #1d7a43', satchel: '#e5534b #93302b f2=#f08a86', briefcase: '#a8703a #6e4420', scroll: '#ecd3a0 #a07436', zzz: '#5b8cff #5b8cff', abc: '#3b82f6 #3b82f6', hundred: '#e5383b #e5383b', nosign: '#e5383b #e5383b', next: '#4b82f0 #2450b8', rocket: '#c3cfdf #e5534b f1=#7cc0ff 3=#f2a516'
};
// whole screens that keep their emoji: there they are the pictures of a game, not labels
const GL_SKIP_VIEWS = new Set(['game', 'runner', 'sagaTitle', 'saga', 'trailsTitle', 'trails', 'townSetup', 'wordTown', 'towerSetup', 'tower', 'showdownSetup', 'showdown', 'spinSetup', 'spinSpell', 'priceSetup', 'priceParty', 'millionaire', 'numgame', 'speakgame', 'keys', 'chess', 'packOpen', 'gallery']);
// the simple layout has no emoji in its menus either, so there only the games being played (and the picture cards) keep theirs
const GL_PLAY_VIEWS = new Set(['game', 'runner', 'saga', 'trails', 'wordTown', 'tower', 'showdown', 'spinSpell', 'priceParty', 'millionaire', 'chess', 'packOpen', 'gallery']);
const glSkipView = () => (phoneCalm() ? GL_PLAY_VIEWS : GL_SKIP_VIEWS).has(typeof view !== 'undefined' ? view?.name : '');
const GL_SKIP = '.gl,.wcard,.rich,.word,.notes,.de-word,.rem-text,[contenteditable],input,textarea,select,option,script,style,svg,canvas,pre,code,.keep-emoji';
const GL_RE = /\p{Extended_Pictographic}️?(?:‍\p{Extended_Pictographic}️?)*/gu;
const glName = e => GL_OF[e] || GL_OF[e.replace(/️/g, '')];   // ▶ ↔ ↕ ↪ are plain text without the emoji mark: left as they are

const GL_GLOBE = /^\s*(World|Forms of government)\b/;   // 🌐 means “translate” in the app, except in front of these

// a shade lighter at the top, deeper but just as vivid at the bottom
const glLight = h => '#' + [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(v + (255 - v) * .22).toString(16).padStart(2, '0'); }).join('');
const glDeep = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), m = Math.max(...c, 1); return '#' + c.map(v => Math.round(v === m ? v * .93 : v * (.66 + .2 * v / m)).toString(16).padStart(2, '0')).join(''); };
function glSvg(name, color, lines0) {   // lines0: only the lines, no soft fill
  let turn = '', i = -1, defs = '', shades = 0;
  const n = v => v.split(',').map(Number);
  const [main, lines, ...rest] = (color && GL_COLORS[name] || '').split(' '), own = Object.fromEntries(rest.map(r => r.split('=')));
  const shade = c => { if (c === '#ffffff') return c; const id = 's' + shades++; defs += `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${glLight(c)}"/><stop offset="1" stop-color="${glDeep(c)}"/></linearGradient>`; return `url(#${id})`; };
  const body = GL_ART[name].split('|').map(p => {
    const soft = p[0] === '~', solid = p[0] === '*'; if (soft || solid) p = p.slice(1);
    if (p[0] === 't') { const [d, x, y] = n(p.slice(1)); turn = d ? ` transform="rotate(${d} ${x} ${y})"` : ''; return ''; }
    i++;
    let a = turn;
    if (!color) a += soft ? (lines0 ? '' : ' fill="#000" fill-opacity=".2"') : solid ? ' fill="#000" stroke="none"' : '';
    else if (solid) a += ` fill="${shade(own[i] || lines)}" stroke="none"`;
    else if (soft || own['f' + i]) { const c = shade(own['f' + i] || own[i] || main); a += ` fill="${c}" stroke="${c}" stroke-width="1.2"`; }
    else a += ` stroke="${own[i] || lines}" stroke-width="2"`;
    if (p[0] === 'o') { const [x, y, r] = n(p.slice(1)); return `<circle cx="${x}" cy="${y}" r="${r}"${a}/>`; }
    if (p[0] === 'r') { const [x, y, w, h, c] = n(p.slice(1)); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${c}"${a}/>`; }
    return `<path d="${p}"${a}/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${defs && `<defs>${defs}</defs>`}${body}</svg>`;
}
const glMode = () => phoneCalm() ? 'glyphs' : typeof S !== 'undefined' && S?.settings?.icons || 'emoji';   // emoji, glyphs or color (the simple phone layout has its own: dark lines)
const glOn = () => glMode() === 'glyphs' || glMode() === 'color';
const glSpan = (e, name) => { const s = document.createElement('span'); s.className = 'gl'; s.dataset.g = name; s.textContent = e; return s; };

// your own words keep the emoji you typed: deck, folder and profile names, and everything on the cards
let glMine = null, glMineAt = null;
const GL_NONE = { exact: new Set(), inside: [] };
function glUserText() {
  const at = `${typeof currentProfileId !== 'undefined' ? currentProfileId : ''}:${S.savedAt}:${S.cards.length}:${S.decks.length}`;
  if (glMine && glMineAt === at) return glMine;
  const all = new Set(), add = t => { if (typeof t === 'string' && t && t.search(GL_RE) >= 0) all.add(t.trim()); };
  for (const d of S.decks) if (!d.name.startsWith('🎴 Collection')) add(d.name);   // that name is the app's own (Packs)
  for (const f of S.folders || []) add(f.name);
  for (const p of (typeof profiles !== 'undefined' && profiles?.list) || []) add(p.name);
  const packs = new Set(S.decks.filter(d => d.name.startsWith('🎴 Collection')).map(d => d.id));   // pack cards are the app's own too
  // card text shows in its own boxes (.rich, .word, .notes, .keep-emoji), which keep their emoji anyway. Here a card counts only
  // with words in it: a card that is just 🎵 or 🏠 would otherwise keep the app's own Music or tour icon from becoming a glyph
  const addCard = t => { if (typeof t === 'string' && /[\p{L}\p{N}]/u.test(t)) add(t); };
  for (const c of S.cards) if (!packs.has(c.deckId)) { addCard(c.front); addCard(c.back); addCard(c.notes); addCard(c.example); }
  glMineAt = at;
  return glMine = { exact: all, inside: [...all].filter(t => /[\p{L}\p{N}]/u.test(t)) };
}
// simple layout: an emoji without a line icon of its own is left out when there are words next to it (an emoji that stands alone stays)
const glHides = (e, el) => /\p{Emoji_Presentation}|\uFE0F/u.test(e) && /[\p{L}\p{N}]/u.test(el.textContent);
// lists can't show drawings, only text: the simple layout leaves their emoji out. Your own names keep theirs
function glOption(o) {
  const all = o.tagName === 'OPTGROUP' ? o.label : o.textContent; if (!phoneCalm() || all.search(GL_RE) < 0) return;
  const mine = glUserText(); if (mine.exact.has(all.trim()) || mine.inside.some(m => all.includes(m))) return;
  const now = all.replace(GL_RE, e => /\p{Emoji_Presentation}|\uFE0F/u.test(e) || glName(e) ? '' : e).replace(/\(\s+/g, '(').replace(/ {2,}/g, ' ').trim(); if (!now) return;
  if (o.tagName === 'OPTGROUP') { o.dataset.glo = all; o.label = now; return; }
  if (!o.hasAttribute('value')) o.value = o.value;   // without one, the text is the value
  o.dataset.glo = all; o.textContent = now;
}
function glText(node) {
  const t = node.data; if (t.search(GL_RE) < 0) return;
  const el = node.parentElement; if (el?.tagName === 'OPTION') return glOption(el);
  if (!el || el.closest(GL_SKIP)) return;
  if (glSkipView() && !el.closest('header.top')) return;
  const mine = el.closest('#tour') ? GL_NONE : glUserText(); if (mine.exact.has(t.trim())) return;   // the tour is all the app's own words
  const calm = phoneCalm(), keep = []; for (const m of mine.inside) for (let i = t.indexOf(m); i >= 0; i = t.indexOf(m, i + m.length)) keep.push([i, i + m.length]);
  const out = document.createDocumentFragment(); let at = 0, n = 0;
  for (const m of t.matchAll(GL_RE)) {
    let name = glName(m[0]); if (name === 'translate' && GL_GLOBE.test(t.slice(m.index + m[0].length))) name = 'globe';
    if (keep.some(([a, b]) => m.index >= a && m.index < b)) continue;
    const gone = !name && calm && glHides(m[0], el); if (!name && !gone) continue;
    if (m.index > at) out.append(t.slice(at, m.index));
    if (gone) { const s = document.createElement('span'); s.className = 'gl gl-gone'; s.hidden = true; s.textContent = m[0]; out.append(s); } else out.append(glSpan(m[0], name));
    at = m.index + m[0].length; n++;
  }
  if (!n) return;
  if (at < t.length) out.append(t.slice(at));
  // in a flex or grid box each piece would become its own cell: keep the line together
  if (out.childNodes.length > 1 && /flex|grid/.test(getComputedStyle(el).display)) { const w = document.createElement('span'); w.className = 'gl-line'; w.append(out); node.replaceWith(w); }
  else node.replaceWith(out);
}
function glApply(root) {
  if (root.nodeType === 3) return glText(root);
  if (root.nodeType !== 1) return;
  if (phoneCalm()) { if (root.matches('option,optgroup')) glOption(root); root.querySelectorAll('option,optgroup').forEach(glOption); }
  if (root.matches(GL_SKIP)) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = []; while (w.nextNode()) list.push(w.currentNode);
  list.forEach(glText);
}
function glUndo() {
  for (const o of document.querySelectorAll('[data-glo]')) { o.tagName === 'OPTGROUP' ? o.label = o.dataset.glo : o.textContent = o.dataset.glo; delete o.dataset.glo; }
  for (const s of document.querySelectorAll('.gl:not(.gl-show)')) { const p = s.parentNode; s.replaceWith(s.textContent); p.normalize(); }
  for (const s of document.querySelectorAll('.gl-line')) { const p = s.parentNode; s.replaceWith(...s.childNodes); p.normalize(); }
}
let glWatch = null, glCalmWas = null;
function glStyle() {
  if (document.getElementById('glStyle')) return;
  const st = document.createElement('style'); st.id = 'glStyle';
  st.textContent = `.gl{display:inline-block;position:relative;width:1.2em;height:1.2em;vertical-align:-.25em;overflow:hidden;white-space:nowrap;line-height:1.2;text-indent:2em;letter-spacing:0;flex:none}
.gl::before{content:"";position:absolute;inset:0;background:currentColor;-webkit-mask:var(--g) center/100% 100% no-repeat;mask:var(--g) center/100% 100% no-repeat}
.gl-gone{display:none!important}
.gl{color:var(--accent)}
/* on something already colored, the glyph takes the color of the words there */
:is(.btn.primary,.subj-tab.on,.folder-head,.dup-tag,.pn-more,#toast,.cal-day.today .cal-num,.mu-track.on .mu-track-name,.mu-snd-dot,.mu-inst-b.on,.tray-num,.sf-due,.civ-tag,.civ-num,.hb-count.due,.sk-mic.on) .gl{color:inherit}
.sticky-del .gl{color:#4a4330}
/* color glyphs: the shaded picture itself, except on something already colored, where the plain glyph reads better */
.gl-color .gl:not(.as-line)::before,.gl.as-color::before{background:var(--gc) center/100% 100% no-repeat;-webkit-mask:none;mask:none}
.gl-color :is(.btn.primary,.subj-tab.on,.folder-head,.dup-tag,.pn-more,#toast,.cal-day.today .cal-num,.mu-track.on .mu-track-name,.mu-snd-dot,.mu-inst-b.on,.tray-num,.sf-due,.civ-tag,.civ-num,.hb-count.due,.sk-mic.on) .gl:not(.as-line)::before{background:currentColor;-webkit-mask:var(--g) center/100% 100% no-repeat;mask:var(--g) center/100% 100% no-repeat}
.folder-icon:has(.gl){background:none!important}
.gl-sheet{display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));gap:8px}
.gl-sheet>div{display:flex;align-items:center;justify-content:center;gap:12px;padding:10px 6px;border:1px solid var(--border);border-radius:10px;font-size:24px}
${Object.keys(GL_ART).map(k => `.gl[data-g=${k}]{--g:url("data:image/svg+xml,${encodeURIComponent(glSvg(k))}");--gc:url("data:image/svg+xml,${encodeURIComponent(glSvg(k, true))}")}`).join('\n')}`;
  document.head.append(st);
}
function glCalmStyle() {
  if (document.getElementById('glCalm')) return;
  const st = document.createElement('style'); st.id = 'glCalm';
  st.textContent = `.ph-calm .gl:not(.gl-show){color:var(--text)} .ph-calm #phBar .gl,.ph-calm .btn.on .gl:not(.gl-show){color:inherit}
/* two tiles have a drawing instead of an emoji: the card pack and the elephant */
.ph-calm .phm-tile .phm-i:has(svg)>*{display:none} .ph-calm .phm-tile .phm-i:has(svg)::before{content:"";display:inline-block;width:1.2em;height:1.2em;vertical-align:-.25em;background:var(--text);-webkit-mask:var(--pk) center/100% 100% no-repeat;mask:var(--pk) center/100% 100% no-repeat;--pk:url("data:image/svg+xml,${encodeURIComponent(glSvg('elephant', false, true))}")} .ph-calm .phm-tile .phm-i:has(.pack-ico)::before{--pk:url("data:image/svg+xml,${encodeURIComponent(glSvg('pack', false, true))}")}
${Object.entries(GL_ART).filter(([, a]) => a.includes('~')).map(([k]) => `.ph-calm .gl[data-g=${k}]:not(.gl-show){--g:url("data:image/svg+xml,${encodeURIComponent(glSvg(k, false, true))}")}`).join('\n')}`;
  document.head.append(st);
}
function glSync() {
  const calm = phoneCalm(); if (calm) glCalmStyle(); document.documentElement.classList.toggle('ph-calm', calm);
  const on = glOn(); document.documentElement.classList.toggle('gl-color', glMode() === 'color');
  if (glWatch && calm !== glCalmWas) { glWatch.disconnect(); glWatch = null; glUndo(); }   // the simple layout leaves more emoji out: start over
  glCalmWas = calm; if (on === !!glWatch) return;
  if (on) {
    glStyle(); glApply(document.body);
    glWatch = new MutationObserver(list => {
      if (!glOn()) return glSync();
      const todo = new Set();
      for (const m of list) if (m.type === 'characterData') todo.add(m.target); else for (const n of m.addedNodes) todo.add(n);
      for (const n of todo) if (n.isConnected) glApply(n);
    });
    glWatch.observe(document.body, { childList: true, subtree: true, characterData: true });
  } else { glWatch.disconnect(); glWatch = null; glUndo(); }
}
// Settings → Icons, under Appearance
function glSettingsHtml() {
  return `<div class="set-row"><div><b>Icons</b><div class="muted small">Icons drawn for Estudiamos that replace the emoji on buttons, menus and headings. Glyphs use your theme color; color glyphs are solid, like the emoji. Your cards, names and the games keep their emoji.</div></div>
    <div class="ctl"><button type="button" class="btn" data-gl="sheet">See them all</button><select class="inp" id="setIcons" style="margin:0;min-width:120px"><option value="emoji">Emoji</option>${[['glyphs', 'Glyphs'], ['color', 'Color glyphs']].map(([v, l]) => `<option value="${v}" ${S.settings.icons === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>`;
}
function glSheet() {
  glStyle();
  openDialog({ title: 'Emoji and glyphs', wide: true, ok: 'Close', body: `<div class="gl-sheet keep-emoji">${Object.entries(GL_OF).map(([e, g]) => `<div><span>${e}️</span><span class="gl gl-show as-line" data-g="${g}">${e}</span><span class="gl gl-show as-color" data-g="${g}">${e}</span></div>`).join('')}</div>` });
}
if (typeof views !== 'undefined' && typeof views.settings === 'function') {
  const base = views.settings, mark = '<div class="set-row"><div><b>Background theme and theme color</b>';
  views.settings = function () { return base.apply(this, arguments).replace(mark, () => glSettingsHtml() + mark); };
  document.addEventListener('change', e => { if (e.target.id !== 'setIcons') return; S.settings.icons = e.target.value; save(); glSync(); });
  document.addEventListener('click', e => { if (e.target.closest?.('[data-gl="sheet"]')) glSheet(); });
  // each profile has its own choice, so look again whenever the app draws a screen
  const draw = render; render = function () { const r = draw.apply(this, arguments); glSync(); return r; };
  glSync();
}
