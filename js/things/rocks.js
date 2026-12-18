/* Peek Inside — Rocks & Caves: a mountain sliced open */
(function () {
  const { el, g } = ISO;

  const parts = [
    { id: 'cave', emoji: '🕳️', name: 'Cave', short: 'Carved by rainwater', anchor: [430, 226],
      what: 'This cave goes deep inside the mountain. It is made of limestone, a rock that slowly dissolves in water.',
      does: 'Rainwater is very slightly acidic, like a weak lemon juice. Over hundreds of thousands of years, it trickles through cracks and dissolves the limestone, making tunnels and huge rooms.',
      fact: 'The biggest cave room in the world, in Vietnam, is so huge that a whole jungle grows inside it, and it even has its own clouds!',
      who: 'Put a piece of chalk in a glass of vinegar. Watch the bubbles: the chalk is slowly dissolving, just like limestone making a cave!',
      hw: [['Why is it always cool inside a cave?', 'Deep underground, the rock keeps the same temperature all year round. So caves feel cool in summer and warm in winter!']],
      tc: [['Imagine a cave tunnel grows 1 centimetre wider every 100 years. How long would it take to grow 5 centimetres?', '500 years: 100 + 100 + 100 + 100 + 100 = 500.']] },
    { id: 'stalactites', emoji: '🧊', name: 'Stalactites', short: 'Stone icicles', anchor: [540, 314],
      what: 'Stalactites hang down from the cave ceiling like stone icicles.',
      does: 'Each drop of water carries a tiny bit of dissolved rock. When the drop hangs from the ceiling, a little bit of rock is left behind. Drip after drip, the stalactite grows longer.',
      fact: 'Stalactites grow incredibly slowly. One as long as your arm can take thousands of years!',
      who: 'A trick to remember: stalac-T-ites hold on Tight to the ceiling, and stalag-M-ites Might grow up to meet them!',
      hw: [['Why are stalactites hollow at first?', 'A new stalactite starts as a thin stone straw, with water dripping down the middle. Later the straw blocks up and it grows thicker on the outside.']],
      tc: [['A stalactite grows 1 centimetre every 100 years. How long will it be after 1,000 years?', '10 centimetres: 1,000 ÷ 100 = 10.']] },
    { id: 'stalagmites', emoji: '🗻', name: 'Stalagmites', short: 'Growing from the floor', anchor: [640, 470],
      what: 'Stalagmites grow up from the cave floor, right underneath the dripping stalactites.',
      does: 'When a drip lands on the floor, it leaves its tiny bit of rock behind. Over thousands of years, a stone mound builds up.',
      fact: 'When a stalactite and a stalagmite finally meet, they join together to make a column, like a stone pillar!',
      who: 'With a grown-up, hang a woolly string between two jars of very salty water. After a week, look under the middle of the string!',
      hw: [['Why are stalagmites usually fatter than stalactites?', 'The drops splash when they land, spreading the rock out over a wider area, so stalagmites grow wider and rounder.']],
      tc: [['A stalactite is 30 cm long and the stalagmite below is 50 cm tall. The gap between them is 20 cm. How tall is the cave there?', '100 cm, that is 1 metre: 30 + 20 + 50 = 100.']] },
    { id: 'bats', emoji: '🦇', name: 'Bats', short: 'Upside-down sleepers', anchor: [700, 330],
      what: 'Bats sleep in caves in the daytime, hanging upside down by their feet from the ceiling.',
      does: 'At dusk they fly out to catch insects. In the dark, they make high squeaks and listen for the echoes to find their way and their food.',
      fact: 'Some caves are home to millions of bats! When they all fly out at sunset, they look like a huge cloud of smoke.',
      who: 'On a summer evening, watch the sky near trees or water at dusk. Can you see bats flitting around catching insects?',
      hw: [['Why do bats hang upside down?', 'Bats cannot take off from the ground like birds. Hanging up high, they just let go and drop into flight! Their feet lock tight, so holding on takes no effort.']],
      tc: [['A bat eats 600 insects in an hour. How many in half an hour?', '300 insects: half of 600 is 300.']] },
    { id: 'art', emoji: '🦌', name: 'Cave Paintings', short: 'Art from the Stone Age', anchor: [430, 380],
      what: 'Long, long ago, people painted animals and hand prints on cave walls.',
      does: 'They made paint from coloured earth, charcoal and animal fat, and painted by the light of flickering fire. Some hand prints were made by blowing paint around a hand, like a stencil.',
      fact: 'Some cave paintings are more than 40,000 years old! They are some of the oldest pictures ever made by people.',
      who: 'Make your own hand stencil: put your hand on paper and dab paint around it with a sponge. Lift it off and look!',
      hw: [['Why have the paintings lasted so long?', 'Deep inside a cave, there is no rain, no wind and no sunshine to fade them. The air stays the same for thousands of years.']],
      tc: [['The cave wall has 4 deer, 3 horses and 5 hand prints. How many pictures altogether?', '12 pictures: 4 + 3 + 5 = 12.']] },
    { id: 'lake', emoji: '💧', name: 'Underground Lake', short: 'Dark, still water', anchor: [560, 490],
      what: 'Deep in the cave, water collects into a still, dark lake.',
      does: 'Rainwater trickles down through the rock and gathers here. Underground streams can flow for many kilometres before coming out as a spring.',
      fact: 'Some fish that live in dark cave lakes have no eyes at all! They do not need them in the dark, so they find food by feeling and smelling.',
      who: 'Pour a cup of water onto a pot of dry soil and watch it soak in. Where does it go? Lift the pot to find out!',
      hw: [['Is cave water clean?', 'It is often very clear, because the rock filters it. But it can still have germs, so explorers never drink it without cleaning it first.']],
      tc: [['A drip falls into the lake every 2 seconds. How many drips in 1 minute?', '30 drips: 60 ÷ 2 = 30.']] },
    { id: 'shells', emoji: '🐚', name: 'Seashell Fossils', short: 'The mountain was a seabed', anchor: [840, 158],
      what: 'High up in the mountain rock there are fossil seashells. How did they get up there?',
      does: 'Millions of years ago, this rock was mud at the bottom of the sea, full of shells. The mud turned to limestone, and slowly, the Earth pushed it up into a mountain!',
      fact: 'There are fossil sea creatures at the very top of Mount Everest, the highest mountain in the world!',
      who: 'Look closely at stone walls, steps or buildings. Sometimes you can spot tiny shell fossils in the stone!',
      hw: [['How can the Earth push up a mountain?', 'The Earth’s outer layer is broken into giant pieces that slowly move. When two pieces push together, the rock crumples upwards, like a rug pushed against a wall.']],
      tc: [['Imagine a mountain grows 1 centimetre taller every year. How many years to grow 1 metre (100 centimetres)?', '100 years!']] },
    { id: 'layers', emoji: '🥞', name: 'Rock Layers', short: 'Sedimentary rock', anchor: [1420, 392],
      what: 'Look at the stripes in the rock! These are layers of sedimentary rock, like a giant stack of pancakes.',
      does: 'Rivers carry sand, mud and pebbles into lakes and seas, where they settle in layers. Over millions of years, the layers are squashed and glued into rock: sandstone, mudstone and limestone.',
      fact: 'The deeper the layer, the older it is! Rock layers are like the pages of the Earth’s history book.',
      who: 'Shake soil, sand and small stones with water in a jar. Leave it overnight. Which layer settles at the bottom?',
      hw: [['Why are some rock layers bent or tilted?', 'They started flat, but later the Earth moved and squeezed them. Bent layers show that the ground has been pushed and folded.']],
      tc: [['There are 6 layers. Each takes 1,000 years to form. How long did all 6 take?', '6,000 years: 1,000 × 6 = 6,000.']] },
    { id: 'erosion', emoji: '🏞️', name: 'Canyon & Erosion', short: 'Water wears rock away', anchor: [150, 300],
      what: 'The river at the bottom of this canyon has cut deep into the rock.',
      does: 'Flowing water, ice, wind and rain slowly wear rocks away, grain by grain. This is called erosion. The river carries the bits away as sand and mud.',
      fact: 'The Grand Canyon in the USA was carved by the Colorado River over millions of years. It is deeper than three Eiffel Towers stacked up!',
      who: 'Make a pile of sand and pour water down it from a watering can. Watch the water carve little canyons!',
      hw: [['Where do all the bits of rock end up?', 'Rivers carry them all the way to the sea, where they settle and one day make new layers of rock. Nothing is wasted!']],
      tc: [['A river carves 1 millimetre deeper every year. How many years to carve 10 millimetres (1 centimetre)?', '10 years!']] },
    { id: 'soil', emoji: '🌱', name: 'Soil', short: 'Crushed rock + old plants', anchor: [1340, 318],
      what: 'Soil is the brown layer on top of the rock where plants grow.',
      does: 'It is made from tiny crumbs of broken-down rock, mixed with rotted leaves, air, water and lots of tiny creatures like worms and bugs.',
      fact: 'It can take hundreds of years to make a layer of soil as thick as your finger!',
      who: 'Put some soil on a white plate and spread it out. With a magnifying glass, find sand grains, bits of leaves and maybe a tiny bug!',
      hw: [['Why is soil important?', 'Almost all our food grows in soil! Plants get water and goodness from it, and animals eat the plants.']],
      tc: [['One handful of soil has 10 tiny creatures. How many in 7 handfuls?', '70 creatures: 10 × 7 = 70.']] },
    { id: 'magma', emoji: '🔥', name: 'Magma & Granite', short: 'Rock made by fire', anchor: [740, 870],
      what: 'Deep below the mountain, it is so hot that rock melts into a glowing liquid called magma.',
      does: 'When magma cools down, it turns into rock again. This is how rocks change in the rock cycle:',
      steps: [['🔥', 'Magma cools into new rock'], ['🌧️', 'Weather wears the rock away'], ['🏞️', 'Rivers carry sand to the sea'], ['🥞', 'Layers press into new rock'], ['⬇️', 'Rock sinks deep and melts again']],
      fact: 'Magma that cools slowly underground makes granite, full of big sparkly crystals. Lava that cools fast on the surface can make pumice, a rock so full of bubbles that it floats on water!',
      who: 'Look at a granite kitchen counter or gravestone up close. Can you see the different coloured crystals?',
      hw: [['Why are granite crystals bigger than crystals in lava rock?', 'Slow cooling gives the crystals lots of time to grow. Lava cools in minutes, so its crystals stay tiny.']],
      tc: [['The rock cycle has 5 steps. If a rock is on step 4, how many steps until it is back at step 1?', '2 steps: step 5, then step 1 again!']] },
    { id: 'marble', emoji: '🏛️', name: 'Marble', short: 'Rock changed by heat', anchor: [520, 752],
      what: 'Near the hot magma, the limestone has been baked and squeezed until it changed into a new rock: marble.',
      does: 'Rocks changed by heat and pressure are called metamorphic rocks, which means “changed shape”. Marble is smooth and can be carved and polished.',
      fact: 'Famous statues and buildings, like the Taj Mahal in India, are made of marble!',
      who: 'Press a ball of play dough flat with a heavy book. It changes shape but it is still play dough. That is like rock being squeezed into new rock!',
      hw: [['Is marble harder than limestone?', 'Yes! The squeezing and heating locks its crystals tightly together, so it is harder and lasts longer.']],
      tc: [['A sculptor carves 2 statues a year. How many years to carve 10 statues?', '5 years: 2 × 5 = 10.']] },
    { id: 'crystals', emoji: '💜', name: 'Crystals & Geodes', short: 'Treasure inside a rock', anchor: [1080, 690],
      what: 'This round rock is a geode. It looks plain outside, but inside it is full of sparkly purple crystals!',
      does: 'Water full of dissolved minerals seeped into a hollow space in the rock. Very slowly, the minerals came out of the water and grew into crystals.',
      fact: 'In a cave in Mexico, there are crystals longer than a bus and as thick as a tree trunk!',
      who: 'With a grown-up, dissolve lots of sugar or salt in hot water, hang a string in it, and wait a week. You will grow your own crystals!',
      hw: [['Why do crystals have flat sides and sharp edges?', 'The tiny particles in a crystal stack up in a neat repeating pattern, like building blocks, which makes flat faces and straight edges.']],
      tc: [['A geode has 4 crystals in each row and 5 rows. How many crystals?', '20 crystals: 4 × 5 = 20.']] },
    { id: 'gold', emoji: '🪙', name: 'Gold Vein', short: 'Precious metal in the rock', anchor: [1170, 560],
      what: 'The shiny yellow line in the rock is a vein of gold.',
      does: 'Long ago, very hot water deep underground carried tiny bits of gold up through cracks in the rock. When the water cooled, the gold was left behind in the cracks.',
      fact: 'All the gold that has ever been dug up in the whole world would fit into about four Olympic swimming pools!',
      who: 'Look at a gold ring or coin next to a copper coin. Gold never rusts or goes dull, which is one reason people love it.',
      hw: [['Why is gold so expensive?', 'It is rare, it never rusts, it is beautiful, and it is very hard to dig out. Lots of rock has to be crushed to find just a little gold.']],
      tc: [['A miner finds 3 gold nuggets every day. How many in a 5-day week?', '15 nuggets: 3 × 5 = 15.']] },
    { id: 'coal', emoji: '⬛', name: 'Coal Seam', short: 'Ancient forests turned to rock', anchor: [1000, 470],
      what: 'The black layer is coal. It is a rock that can burn!',
      does: 'Coal was made from giant swampy forests. When the plants died, they were buried, squashed and heated for millions of years until they turned into coal.',
      fact: 'Some coal is more than 300 million years old, made from forests that grew even before the dinosaurs!',
      who: 'Look closely at a piece of coal or charcoal (with clean hands after!). Sometimes you can see the shape of an ancient leaf.',
      hw: [['Why do we use less coal now?', 'Burning coal makes smoke and gases that dirty the air and warm up the planet. Now we make more electricity from wind and sunshine instead.']],
      tc: [['A coal layer is 2 metres thick. It took 10 metres of squashed plants to make each metre. How many metres of plants made it?', '20 metres: 10 × 2 = 20.']] },
    { id: 'diamonds', emoji: '💎', name: 'Diamonds', short: 'Squeezed in the deep', anchor: [930, 840],
      what: 'Diamonds form very deep underground, where it is incredibly hot and the rock squeezes very hard.',
      does: 'Diamonds are made of carbon, the same stuff as pencil lead! But deep down, the squeezing packs it together into the hardest natural material on Earth.',
      fact: 'Diamonds come up to the surface in the pipes of very ancient volcanoes, from much deeper than any mine can reach.',
      who: 'Scratch test: can your fingernail scratch chalk? A coin? Glass is harder still, and diamond can scratch everything!',
      hw: [['How can pencil lead and diamond be the same stuff?', 'In pencil lead, the carbon is stacked in slippery sheets that slide apart. In diamond, every bit is locked tightly to its neighbours in every direction.']],
      tc: [['Scratch scale: talc is 1, a fingernail is about 2, a coin about 3, glass about 5, diamond 10. Which can scratch glass: a coin or diamond?', 'Diamond! Only something harder (a higher number) can scratch glass.']] },
    { id: 'mine', emoji: '⛏️', name: 'Mine', short: 'Digging for treasure', anchor: [1264, 640],
      what: 'A mine is a set of tunnels dug deep underground to reach useful rocks and metals.',
      does: 'A lift carries miners down the shaft. They dig out the rock and load it into carts, which take it back up to the surface.',
      fact: 'Long ago, miners took canaries into mines. If dangerous gas was around, the little bird would get sick first, warning the miners to get out!',
      who: 'Find things in your house that came from a mine: metal spoons, coins, salt, a pencil, glass. Almost everything has some!',
      hw: [['Why do miners wear lamps on their helmets?', 'Deep underground there is no light at all. A helmet lamp lights the way and leaves both hands free to work.']],
      tc: [['A mine cart holds 50 kilograms of rock. How much do 4 carts hold?', '200 kilograms: 50 × 4 = 200.']] },
    { id: 'collector', emoji: '🔨', name: 'Rock Hunter', short: 'A geologist at work', anchor: [1474, 228],
      what: 'This rock hunter is a geologist, a scientist who studies rocks to learn the history of the Earth.',
      does: 'Geologists use a hammer to break rocks open, a magnifying glass to see the crystals, and a notebook to record where each rock came from.',
      fact: 'Rocks can tell us about volcanoes, deserts and seas from millions of years ago!',
      who: 'Start a rock collection! Find 5 different pebbles. Sort them by colour, size, or by smooth and rough. Which is the heaviest?',
      hw: [['Why are pebbles on the beach round and smooth?', 'Waves roll them against each other, again and again, for years, knocking off all their sharp corners.']],
      tc: [['You have 12 pebbles. You sort them equally into 3 boxes. How many in each box?', '4 pebbles: 12 ÷ 3 = 4.']] }
  ];

  const path = (par, d, a) => el('path', Object.assign({ d }, a || {}), par);
  const c = (par, cx, cy, r, fill, a) => el('circle', Object.assign({ cx, cy, r, fill }, a || {}), par);
  const ell = (par, cx, cy, rx, ry, fill, a) => el('ellipse', Object.assign({ cx, cy, rx, ry, fill }, a || {}), par);
  const rect = (par, x, y, w, h, fill, a) => el('rect', Object.assign({ x, y, width: w, height: h, fill }, a || {}), par);
  const SURF = 'M-400,300 L60,300 L80,302 L110,360 L200,362 L230,302 L300,300 C420,240 600,120 760,74 C900,120 1020,230 1120,300 L2000,300';

  function build(world) {
    const P = id => g(world, id ? { 'data-part': id } : {});
    rect(world, -400, -900, 2400, 1300, 'url(#rSky)');
    c(world, 1010, 70, 34, '#FFE082');
    // rock body with layers (clipped to below surface)
    const clip = el('clipPath', { id: 'rClip' }, ISO.defs());
    path(clip, SURF + ' L2000,1900 L-400,1900 Z');
    const rock = g(world, { 'clip-path': 'url(#rClip)' });
    rect(rock, -400, 0, 2400, 1900, '#A1887F');
    const LAY = ['#D7B98E', '#C8A27A', '#E0C9A6', '#B08968', '#CDB38A', '#9C7A5B'];
    LAY.forEach((col, i) => path(rock, `M-400,${300 + i * 42} C200,${290 + i * 42} 900,${330 + i * 42} 2000,${300 + i * 42} L2000,${342 + i * 42} C900,${372 + i * 42} 200,${332 + i * 42} -400,${342 + i * 42} Z`, { fill: col }));
    // mountain limestone upper part
    path(rock, 'M300,300 C420,240 600,120 760,74 C900,120 1020,230 1120,300 C900,320 500,320 300,300 Z', { fill: '#E6DCC8' });
    // deep rock + metamorphic zone
    path(rock, 'M-400,560 C300,540 900,580 2000,550 L2000,1900 L-400,1900 Z', { fill: '#7B6A60' });
    path(rock, 'M-400,760 C300,740 900,770 2000,760 L2000,1900 L-400,1900 Z', { fill: '#5D4E46' });
    // soil band on top
    path(rock, SURF, { stroke: '#6D4C41', 'stroke-width': 24, fill: 'none' });
    path(world, SURF, { stroke: '#7CB342', 'stroke-width': 8, fill: 'none' });
    // snowcap
    path(world, 'M700,96 C730,82 745,76 760,74 C780,80 800,90 820,102 L800,98 L786,110 L770,98 L752,112 L738,100 L718,108 Z', { fill: '#FFFFFF' });

    // erosion canyon on left
    const er = P('erosion');
    path(er, 'M80,302 L110,360 L200,362 L230,302', { fill: 'none', stroke: '#8D6E63', 'stroke-width': 3 });
    for (let i = 0; i < 4; i++) path(er, `M${86 + i * 6},${314 + i * 12} L${224 - i * 6},${314 + i * 12}`, { stroke: LAY[i], 'stroke-width': 6, opacity: 0 });
    path(er, 'M110,356 L200,358', { stroke: '#4FC3F7', 'stroke-width': 8, 'stroke-linecap': 'round' });
    path(er, 'M110,356 L200,358', { stroke: '#B3E5FC', 'stroke-width': 3, 'stroke-dasharray': '6 10', class: 'stream' });
    for (const [x, y] of [[96, 330], [214, 330], [92, 344], [218, 346]]) c(er, x, y, 3, '#8D6E63');

    // cave
    const cv = P('cave');
    const CAVE = 'M418,244 C430,270 400,290 380,320 C340,380 360,470 420,500 C480,530 640,530 720,500 C780,470 790,380 760,330 C730,290 640,280 560,290 C500,294 460,280 446,240 Z';
    path(cv, CAVE, { fill: '#3E2F2A' });
    path(cv, CAVE, { fill: 'url(#rCaveLight)' });
    // stalactites
    const sa = P('stalactites');
    for (const [x, y, h] of [[480, 296, 40], [512, 292, 60], [546, 290, 36], [600, 288, 54], [640, 290, 30], [690, 300, 46], [730, 316, 34]]) path(sa, `M${x - 7},${y} L${x},${y + h} L${x + 7},${y} Z`, { fill: '#E0D3C0' });
    for (const [x, y, d] of [[512, 354, 0], [600, 344, 0.8]]) ell(sa, x, y + 6, 2.5, 4, '#81D4FA', { class: 'dropfall', style: `animation-delay:${d}s` });
    // stalagmites + column
    const sg = P('stalagmites');
    for (const [x, h] of [[600, 40], [640, 60], [690, 34], [740, 50]]) path(sg, `M${x - 12},508 Q${x},${508 - h * 1.3} ${x + 12},508 Z`, { fill: '#E0D3C0' });
    path(sg, 'M748,320 L756,320 L760,500 L742,500 Z', { fill: '#D7C8B2' });
    // underground lake
    const lk = P('lake');
    path(lk, 'M440,504 C470,490 560,486 590,504 Z', { fill: '#1E88E5', opacity: 0.85 });
    path(lk, 'M460,498 l30,0 M520,496 l40,0', { stroke: '#90CAF9', 'stroke-width': 2, class: 'shine' });
    const cf = g(lk, { class: 'school' });
    ell(cf, 520, 500, 6, 2.5, '#F8BBD0'); path(cf, 'M526,500 l5,-3 l0,6 Z', { fill: '#F8BBD0' });
    // cave paintings
    const ar = P('art');
    const dr = g(ar, { transform: 'translate(410,404)' });
    path(dr, 'M-20,0 C-14,-10 10,-10 18,-2 L24,-12 L28,-8 L22,2 L18,14 M-14,2 L-16,14 M-6,4 L-4,14 M8,4 L8,14 M-20,0 L-26,-4', { stroke: '#B23B1E', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' });
    path(dr, 'M24,-12 l2,-10 m-2,10 l8,-8', { stroke: '#B23B1E', 'stroke-width': 2, fill: 'none' });
    const hand = g(ar, { transform: 'translate(398,446) rotate(-10)' });
    ell(hand, 0, 0, 8, 10, '#C25A2E', { opacity: 0.8 });
    for (let i = 0; i < 4; i++) el('rect', { x: -7 + i * 4, y: -22, width: 3, height: 14, rx: 1.5, fill: '#C25A2E', opacity: 0.8 }, hand);
    el('rect', { x: 7, y: -6, width: 3, height: 10, rx: 1.5, fill: '#C25A2E', opacity: 0.8, transform: 'rotate(-40 8 -2)' }, hand);
    // bats
    const bt = P('bats');
    for (const [x, y, d] of [[690, 318, 0], [706, 322, 0.5], [676, 326, 1]]) {
      const b = g(bt, { class: 'sway', style: `animation-delay:${d}s` });
      path(b, `M${x},${y - 6} L${x},${y}`, { stroke: '#212121', 'stroke-width': 1.5 });
      ell(b, x, y + 8, 5, 9, '#4E342E');
      path(b, `M${x - 5},${y + 4} l-3,8 M${x + 5},${y + 4} l3,8`, { stroke: '#4E342E', 'stroke-width': 3 });
    }
    const fly = g(bt, { class: 'batfly' });
    path(fly, 'M820,200 q8,-8 14,0 q6,-8 14,0 q-6,0 -14,6 q-8,-6 -14,-6 Z', { fill: '#4E342E' });

    // seashell fossils in limestone
    const sh = P('shells');
    for (const [x, y, s] of [[820, 150, 1], [860, 170, 0.8], [800, 180, 0.7]]) {
      const f = g(sh, { transform: `translate(${x},${y}) scale(${s})` });
      path(f, 'M0,10 L-12,-6 Q0,-16 12,-6 Z', { fill: '#FFF8E1', stroke: '#BCAAA4', 'stroke-width': 1.5 });
      for (const dx of [-6, 0, 6]) path(f, `M0,10 L${dx},-10`, { stroke: '#BCAAA4', 'stroke-width': 1.2 });
    }
    const am = g(sh, { transform: 'translate(890,206)' });
    c(am, 0, 0, 10, '#FFF8E1', { stroke: '#BCAAA4', 'stroke-width': 1.5 });
    path(am, 'M0,0 m-6,0 a6,6 0 1,1 6,6 a4,4 0 1,1 -4,-4', { fill: 'none', stroke: '#BCAAA4', 'stroke-width': 1.2 });

    // sedimentary layer labels marker
    const ly = P('layers');
    for (let i = 0; i < 6; i++) { const y = 318 + i * 42; path(ly, `M1380,${y} l60,0`, { stroke: '#FFFFFF', 'stroke-width': 2, opacity: 0.6 }); }
    path(ly, 'M1460,316 L1460,540', { stroke: '#FFFFFF', 'stroke-width': 3, opacity: 0.8 });
    path(ly, 'M1452,528 L1460,544 L1468,528 Z', { fill: '#FFFFFF', opacity: 0.8 });

    // soil close-up with roots + worm
    const so = P('soil');
    for (const x of [1300, 1340, 1380]) { path(so, `M${x},300 l0,-20`, { stroke: '#558B2F', 'stroke-width': 3 }); ell(so, x - 6, 282, 6, 3, '#7CB342'); ell(so, x + 6, 284, 6, 3, '#7CB342'); path(so, `M${x},300 q-6,10 -2,22 M${x},300 q6,8 4,18`, { stroke: '#EFEBE9', 'stroke-width': 1.5, fill: 'none' }); }
    path(so, 'M1350,318 q6,-4 12,0 q6,4 12,0', { stroke: '#F48FB1', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', class: 'wiggle' });

    // coal seam
    const co = P('coal');
    path(co, 'M840,452 C1000,446 1200,456 1500,448 L1500,476 C1200,484 1000,474 840,480 Z', { fill: '#212121' });
    for (let i = 0; i < 12; i++) c(co, 860 + i * 52, 464 + (i % 3) * 3, 3, '#455A64');
    path(co, 'M980,458 l14,10 m-7,-5 l-5,6 m10,-2 l-6,6', { stroke: '#37474F', 'stroke-width': 1.5 });

    // gold vein
    const go = P('gold');
    path(go, 'M1100,620 L1130,590 L1150,600 L1180,560 L1200,570 L1230,530', { stroke: '#FFC107', 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round', class: 'glint' });
    for (const [x, y] of [[1132, 594], [1180, 562], [1214, 552]]) c(go, x, y, 4, '#FFE082', { class: 'twinkle' });

    // geode
    const cr = P('crystals');
    c(cr, 1080, 700, 42, '#8D8079', { stroke: '#6D5F58', 'stroke-width': 6 });
    c(cr, 1080, 700, 32, '#4A148C');
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const x = 1080 + Math.cos(a) * 30, y = 700 + Math.sin(a) * 30; path(cr, `M${x},${y} L${1080 + Math.cos(a) * 14},${700 + Math.sin(a) * 14}`, { stroke: i % 2 ? '#CE93D8' : '#BA68C8', 'stroke-width': 7, 'stroke-linecap': 'round' }); }
    c(cr, 1074, 694, 3, '#FFFFFF', { class: 'twinkle' });

    // mine
    const mi = P('mine');
    path(mi, 'M1210,300 L1220,200 L1280,200 L1290,300', { stroke: '#5D4037', 'stroke-width': 6, fill: 'none' });
    path(mi, 'M1214,250 L1286,250 M1220,200 L1280,240 M1280,200 L1220,240', { stroke: '#5D4037', 'stroke-width': 4 });
    c(mi, 1250, 196, 14, 'none', { stroke: '#5D4037', 'stroke-width': 4 });
    rect(mi, 1230, 300, 40, 380, '#2B211D');
    path(mi, 'M1250,196 L1250,600', { stroke: '#BCAAA4', 'stroke-width': 1.5 });
    const lift = g(mi, { class: 'liftmove' });
    rect(lift, 1236, 560, 28, 40, '#90A4AE', { stroke: '#607D8B', 'stroke-width': 2 });
    rect(mi, 1270, 640, 230, 40, '#2B211D');
    path(mi, 'M1270,676 L1500,676', { stroke: '#8D6E63', 'stroke-width': 3 });
    const cart = g(mi, { class: 'cartroll' });
    path(cart, 'M1380,650 L1430,650 L1424,670 L1386,670 Z', { fill: '#78909C' });
    for (const x of [1392, 1418]) c(cart, x, 672, 4, '#37474F');
    for (const [x, y] of [[1396, 648], [1408, 646], [1418, 648]]) c(cart, x, y, 6, '#8D6E63');
    const mn = g(mi, { transform: 'translate(1340,676)' });
    path(mn, 'M-6,0 L-4,-20 M6,0 L4,-20', { stroke: '#37474F', 'stroke-width': 5 });
    rect(mn, -9, -38, 18, 20, '#FF7043', { rx: 4 });
    c(mn, 0, -44, 7, '#FFCC80');
    path(mn, 'M-9,-46 Q0,-58 9,-46 Z', { fill: '#FDD835' });
    c(mn, 7, -50, 2.4, '#FFF9C4');
    path(mn, 'M9,-50 L40,-56 L40,-40 Z', { fill: '#FFF9C4', opacity: 0.45 });
    path(mn, 'M8,-30 L24,-38 M22,-46 L26,-28', { stroke: '#8D6E63', 'stroke-width': 3 });
    path(mn, 'M18,-46 q8,-4 12,2', { stroke: '#90A4AE', 'stroke-width': 3, fill: 'none' });

    // marble zone
    const ma = P('marble');
    path(ma, 'M380,800 C420,720 600,700 680,760 C720,800 700,840 640,850 C540,860 420,850 380,800 Z', { fill: '#ECEFF1' });
    for (const d of ['M400,790 C460,760 540,800 600,770', 'M430,820 C500,800 560,830 660,800']) path(ma, d, { stroke: '#B0BEC5', 'stroke-width': 2, fill: 'none' });

    // magma
    const mg = P('magma');
    path(mg, 'M520,950 L990,950 L1160,1900 L360,1900 Z', { fill: '#E65100' });
    path(mg, 'M500,960 C540,880 640,840 760,850 C880,860 960,900 1000,960 Z', { fill: 'url(#rMagma)', class: 'vglow' });
    for (const [x, y, d] of [[660, 900, 0], [760, 880, 0.7], [860, 910, 1.4]]) c(mg, x, y, 8, '#FFEB3B', { class: 'blob', style: `animation-delay:${d}s` });

    // diamonds
    const di = P('diamonds');
    for (const [x, y, s] of [[920, 830, 1], [950, 848, 0.7]]) path(di, `M${x - 10 * s},${y} L${x},${y - 10 * s} L${x + 10 * s},${y} L${x},${y + 14 * s} Z`, { fill: '#E1F5FE', stroke: '#81D4FA', 'stroke-width': 1.5, class: 'twinkle' });

    // rock hunter on the surface
    const rh = P('collector');
    const kid = g(rh, { transform: 'translate(1480,300)' });
    path(kid, 'M-6,0 L-4,-24 M6,0 L4,-24', { stroke: '#5D4037', 'stroke-width': 6, 'stroke-linecap': 'round' });
    rect(kid, -11, -50, 22, 28, '#43A047', { rx: 6 });
    c(kid, 0, -60, 9, '#FFCC80');
    path(kid, 'M-12,-62 Q0,-76 12,-62 L16,-60 L-16,-60 Z', { fill: '#8D6E63' });
    const hm = g(kid, { class: 'hammer' });
    path(hm, 'M10,-44 L28,-34', { stroke: '#FFCC80', 'stroke-width': 5, 'stroke-linecap': 'round' });
    path(hm, 'M28,-34 L34,-16', { stroke: '#8D6E63', 'stroke-width': 3 });
    rect(hm, 26, -20, 14, 6, '#78909C', { rx: 1 });
    ell(kid, 40, -4, 10, 6, '#9E9E9E');
    c(kid, -18, -36, 7, 'none', { stroke: '#455A64', 'stroke-width': 2.5 });
    path(kid, 'M-10,-40 L-13,-38', { stroke: '#455A64', 'stroke-width': 3 });
    return {};
  }

  function defs(d) {
    const lg = (id, stops) => { const e = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, d); stops.forEach(([o, col]) => el('stop', { offset: o, 'stop-color': col }, e)); };
    lg('rSky', [[0.5, '#81D4FA'], [1, '#E1F5FE']]);
    lg('rMagma', [[0, '#FFEB3B'], [0.4, '#FF9800'], [1, '#E65100']]);
    const rg = el('radialGradient', { id: 'rCaveLight', cx: 0.45, cy: 0.5, r: 0.6 }, d);
    el('stop', { offset: 0, 'stop-color': '#FFB74D', 'stop-opacity': 0.35 }, rg);
    el('stop', { offset: 1, 'stop-color': '#3E2F2A', 'stop-opacity': 0 }, rg);
  }

  registerThing({
    id: 'rocks', name: 'Rocks & Caves', emoji: '💎', color: '#AB47BC', color2: '#6A1B9A',
    tagline: 'Treasure hidden inside a mountain!',
    bg: 'linear-gradient(#81D4FA, #E1F5FE)',
    labels: { does: '⛏️ How is it made?', who: '🧪 Try this!' },
    viewBox: { x: -40, y: 20, w: 1580, h: 950 },
    phoneZoom: 1.7,
    noClouds: true,
    project: a => a,
    parts, defs, build
  });
})();
