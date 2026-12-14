// Load model files in a fake environment and print their summary (id, name, emoji, tagline, parts) as JSON.
// Usage: node tools/thing_info.js js/things/airport.js js/things/body.js ...
global.ISO = new Proxy({}, { get: () => () => {} });
const path = require('path');
const out = [];
for (const f of process.argv.slice(2)) {
  let thing; global.registerThing = t => (thing = t);
  require(path.resolve(f));
  out.push({ id: thing.id, name: thing.name, emoji: thing.emoji, tagline: thing.tagline || '',
             parts: thing.parts.map(p => p.name) });
}
console.log(JSON.stringify(out, null, 1));
