// The spotting game's list: id, picture, name, hint. These are filler animations kids can recognise.
// Never change an id: phones store them. Add or drop lines when the filler changes.
const SPOTS = [
  ['sleigh', '🛷', "Santa's sleigh", 'Flying across the sky'],
  ['elf', '🧝', 'The hiding elf', 'Hides somewhere new every night'],
  ['rudolph', '🦌', 'Rudolph', 'Look for the big red nose'],
  ['santa', '🎅', 'Santa peeking in', 'He might be upside down!'],
  ['snowman', '⛄', 'Building a snowman', 'Watch him get his hat'],
  ['snowball', '❄️', 'Snowball fight', 'Two snowmen, one battle'],
  ['pong', '🏓', 'Bat and ball', 'Red against green'],
  ['robin', '🐦', 'The robin', 'Sitting on a snowy branch'],
  ['gingerbread', '🦊', 'Gingerbread man', 'Run! The fox is coming'],
  ['tree', '🎄', 'Decorating the tree', 'The star goes on last'],
  ['globe', '🔮', 'Snow globe', 'Give it a shake'],
  ['presents', '🎁', 'Falling presents', 'Stack them up neatly'],
  ['snake', '🐍', 'Fairy light snake', 'It grows and grows'],
  ['baubles', '🔴', 'Bauble drop', 'They pile up to the top'],
  ['candy', '🍭', 'Candy cane', 'Red and white stripes'],
  ['fire', '🔥', 'Cosy fireplace', 'Warm your hands'],
  ['wrap', '🎀', 'Wrapped up windows', 'With a big red bow'],
  ['fireworks', '🎆', 'Fireworks', 'Whoosh! Bang!'],
];
const SPOT_KEY = 'spotted';
function spotLoad() {
  try { const a = JSON.parse(localStorage.getItem(SPOT_KEY)); return new Set(Array.isArray(a) ? a : []); } catch (e) { return new Set(); }
}
function spotSave(set) { try { localStorage.setItem(SPOT_KEY, JSON.stringify([...set])); } catch (e) {} }
