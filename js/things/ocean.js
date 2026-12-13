/* Peek Inside — The Ocean, from the beach to the deepest trench */
(function () {
  const { el, g } = ISO;

  const parts = [
    { id: 'tides', emoji: '🌙', name: 'Tides', short: 'The Moon pulls the sea', anchor: [410, -24],
      what: 'Twice a day, the sea creeps up the beach and then slides back again. These are the tides.',
      does: 'The Moon’s gravity gently pulls on the Earth’s oceans, making the water bulge out towards it. As the Earth spins, beaches move in and out of the bulge, so the water rises and falls.',
      fact: 'In some places, like the Bay of Fundy in Canada, the sea rises and falls by more than the height of a three-storey house every tide!',
      who: 'At the beach, put a stick in the sand right at the water’s edge. Come back an hour later: is the water closer or further away?',
      hw: [['Why is there a line of seaweed and shells on the beach?', 'That is where the last high tide reached! The water drops everything it was carrying at its highest point.']],
      tc: [['There are about 2 high tides every day. How many high tides in a week?', 'About 14: 2 × 7 = 14.']] },
    { id: 'waves', emoji: '🌊', name: 'Waves', short: 'Made by the wind', anchor: [430, 90],
      what: 'Waves are ripples of energy travelling across the top of the sea.',
      does: 'Wind blowing over the water pushes it into ripples, and the ripples grow into waves. The stronger the wind and the longer it blows, the bigger the waves.',
      fact: 'The water in a wave hardly moves forward at all! It goes round in a circle, up and down, while the wave itself travels on.',
      who: 'Float a cork or a leaf in a bath and make waves at one end. Does the cork travel along with the waves, or just bob up and down?',
      hw: [['Why do waves crash on the beach?', 'As the water gets shallow, the bottom of the wave drags on the sand and slows down, while the top keeps going. The top tips over and crashes down!']],
      tc: [['A wave reaches the beach every 10 seconds. How many waves in 1 minute?', '6 waves: 10, 20, 30, 40, 50, 60.']] },
    { id: 'dolphin', emoji: '🐬', name: 'Dolphins', short: 'Clever ocean friends', anchor: [826, 40],
      what: 'Dolphins are mammals, not fish. They breathe air through a blowhole on top of their heads.',
      does: 'They find food by making clicking sounds and listening for the echoes, a bit like seeing with sound. This is called echolocation.',
      fact: 'Each dolphin has its own special whistle, like a name, so its friends know who is calling!',
      who: 'Clap your hands in a big empty room or a tunnel. Can you hear the echo coming back? Dolphins use echoes to find fish.',
      hw: [['How do dolphins sleep without drowning?', 'They rest one half of their brain at a time! The other half stays awake to keep swimming up for air.']],
      tc: [['A pod has 12 dolphins. Half of them jump out of the water. How many jump?', '6 dolphins: half of 12 is 6.']] },
    { id: 'plankton', emoji: '🦠', name: 'Plankton', short: 'Tiny life that feeds the sea', anchor: [568, 168],
      what: 'The sea is full of plankton: tiny plants and animals that drift along, most too small to see.',
      does: 'Plankton plants use sunlight to grow, just like plants on land. Tiny animals eat them, small fish eat those, and bigger animals eat the fish. This is called a food chain.',
      fact: 'Tiny ocean plants make about half of the oxygen we breathe! So every other breath you take, you can thank the sea.',
      who: 'Scoop up some pond or sea water in a clear glass and look at it with a magnifying glass. Can you see anything wriggling?',
      hw: [['Why do plankton plants live near the top of the sea?', 'They need sunlight to grow, and sunlight only reaches the top part of the ocean.']],
      tc: [['A fish eats 10 tiny plankton animals every minute. How many in 5 minutes?', '50: 10 + 10 + 10 + 10 + 10 = 50.']] },
    { id: 'turtle', emoji: '🐢', name: 'Sea Turtle', short: 'An ocean traveller', anchor: [690, 238],
      what: 'Sea turtles swim through the warm seas with flippers instead of feet.',
      does: 'They swim huge distances across the ocean. But the mothers come back to lay their eggs on the very same beach where they hatched!',
      fact: 'Unlike land tortoises, sea turtles cannot pull their head and legs inside their shell.',
      who: 'Find out: why should we never leave plastic bags at the beach? (Hint: to a turtle, a floating bag looks like a jellyfish!)',
      hw: [['How do baby turtles find the sea?', 'They hatch at night and crawl towards the brightest direction, which is the moonlight shining on the water.']],
      tc: [['A turtle lays 100 eggs. If 20 eggs hatch each night, how many nights until all have hatched?', '5 nights: 20 + 20 + 20 + 20 + 20 = 100.']] },
    { id: 'whale', emoji: '🐋', name: 'Blue Whale', short: 'The biggest animal ever', anchor: [1076, 226],
      what: 'The blue whale is the largest animal that has ever lived, even bigger than the biggest dinosaurs!',
      does: 'It eats millions of tiny shrimp-like animals called krill. It takes a giant gulp of water, then pushes it out through bristly plates called baleen, which catch the krill like a sieve.',
      fact: 'A blue whale’s heart weighs about as much as two or three grown-ups!',
      who: 'Measure 30 metres outside, about 40 big steps. That is how long a blue whale can be! How many of you lying head to toe?',
      hw: [['Why does a whale spout water?', 'It is not really water from inside! When the whale breathes out through its blowhole, the warm wet breath makes a misty fountain.']],
      tc: [['A blue whale is 30 metres long and a bus is 10 metres. How many buses long is the whale?', '3 buses: 10 + 10 + 10 = 30.']] },
    { id: 'reef', emoji: '🪸', name: 'Coral Reef', short: 'A rainforest of the sea', anchor: [430, 424],
      what: 'A coral reef looks like rocks and plants, but corals are really tiny animals that live together in huge groups.',
      does: 'Each coral builds a hard little cup around itself. Over hundreds of years, the cups pile up into a reef, a home for thousands of kinds of fish and sea creatures.',
      fact: 'The biggest coral reef in the world, the Great Barrier Reef in Australia, is so big it can be seen from space!',
      who: 'Make a reef in a shoebox with play dough, shells and paper fish. How many different hiding places can you make?',
      hw: [['Why do coral reefs only grow in warm, clear water?', 'Corals have tiny plants living inside them that need sunshine. If the water is too cold, cloudy or deep, there is not enough light.']],
      tc: [['A coral reef grows about 1 centimetre a year. How many years to grow 10 centimetres?', '10 years!']] },
    { id: 'fish', emoji: '🐠', name: 'Fish School', short: 'Safety in numbers', anchor: [536, 320],
      what: 'Lots of fish swimming together is called a school or a shoal.',
      does: 'Fish breathe underwater using gills, which take oxygen out of the water. In a big school, it is hard for a hunter to pick out just one fish.',
      fact: 'Fish in a school can all turn at the same moment, because they feel tiny movements in the water along the sides of their bodies.',
      who: 'Play “fish school” with friends: one leader swims and turns, and everyone copies at the same time!',
      hw: [['Do fish sleep?', 'Yes, but they cannot close their eyes, because they have no eyelids! They rest quietly, hovering in the water or tucked into a hiding place.']],
      tc: [['A school has 4 rows of fish with 6 fish in each row. How many fish?', '24 fish: 6 + 6 + 6 + 6 = 24.']] },
    { id: 'diver', emoji: '🤿', name: 'Scuba Diver', short: 'Breathing underwater', anchor: [372, 300],
      what: 'People cannot breathe underwater, so divers carry their own air in a tank on their back.',
      does: 'A tube brings air from the tank to the diver’s mouth. Flippers help them swim, and a mask lets them see clearly underwater.',
      fact: 'The deeper you go, the more the water squeezes you. That is why divers come back up slowly, stopping on the way.',
      who: 'Swim under the water at the pool and look up at the surface. What do you see?',
      hw: [['Why do things look bigger underwater?', 'Light bends when it passes from the water through the mask into the air, which makes things look closer and bigger than they really are.']],
      tc: [['A diver’s tank lasts 60 minutes. She has used 25 minutes. How many minutes are left?', '35 minutes: 60 − 25 = 35.']] },
    { id: 'octopus', emoji: '🐙', name: 'Octopus', short: 'Eight arms, three hearts', anchor: [612, 464],
      what: 'The octopus has eight bendy arms covered in suckers, and no bones at all.',
      does: 'It can squeeze through any gap bigger than its beak, change its colour to hide, and squirt a cloud of ink to escape.',
      fact: 'An octopus has three hearts and blue blood!',
      who: 'Press a suction cup onto a smooth window. That is how an octopus’s suckers grip!',
      hw: [['How does an octopus change colour?', 'Its skin is full of tiny bags of colour. By squeezing them bigger or smaller, it can change colour in less than a second.']],
      tc: [['An octopus has 8 arms. How many arms do 3 octopuses have?', '24 arms: 8 + 8 + 8 = 24.']] },
    { id: 'shark', emoji: '🦈', name: 'Shark', short: 'An ancient hunter', anchor: [830, 384],
      what: 'Sharks are fish with skeletons made of bendy cartilage, the same stuff that is in your ears and nose.',
      does: 'Sharks can smell a tiny drop of blood from far away and feel the electricity made by other animals’ muscles.',
      fact: 'Sharks were swimming in the sea before there were any trees on land! And a shark grows new teeth all its life, thousands of them.',
      who: 'Gently bend the top of your ear. That bendy stuff is cartilage, like a shark’s skeleton!',
      hw: [['Are sharks dangerous to people?', 'Very rarely! Most sharks are shy, and many are smaller than you. People are much more dangerous to sharks than sharks are to people.']],
      tc: [['A shark has 5 rows of teeth. If each row has 10 teeth, how many teeth?', '50 teeth: 10 + 10 + 10 + 10 + 10 = 50.']] },
    { id: 'jellyfish', emoji: '🪼', name: 'Jellyfish', short: 'No brain, no bones', anchor: [960, 476],
      what: 'Jellyfish are soft, see-through animals that drift through the sea, pulsing like an umbrella opening and closing.',
      does: 'Their long trailing tentacles have tiny stingers that catch small animals for food.',
      fact: 'Jellyfish have no brain, no heart and no bones. They are mostly water, and they lived in the sea long before the dinosaurs!',
      who: 'Open and close an umbrella in a bath full of water. Does it push the water like a jellyfish swimming?',
      hw: [['Why do jellyfish wash up on the beach?', 'They are not strong swimmers, so wind and tides push them around. Never touch one: even on the sand, it can still sting!']],
      tc: [['A jellyfish pulses 2 times every second. How many pulses in 10 seconds?', '20 pulses: 2 × 10 = 20.']] },
    { id: 'submarine', emoji: '🚇', name: 'Submarine', short: 'A ship that dives', anchor: [1196, 500],
      what: 'A submarine is a ship that can travel underwater, deep below the waves.',
      does: 'To dive, it lets sea water into big tanks to make itself heavy. To come back up, it blows air into the tanks to push the water out, and it rises like a bubble.',
      fact: 'Submarines use a periscope, a tube with mirrors, to peek above the waves while staying hidden underwater!',
      who: 'Push an empty bottle under water: it pops up. Fill it with water: it sinks. Now you know how a submarine works!',
      hw: [['How do people breathe inside a submarine?', 'Big submarines make their own oxygen from sea water, and special machines clean the air, so they can stay underwater for months.']],
      tc: [['A submarine dives 50 metres every minute. How deep is it after 4 minutes?', '200 metres: 50 + 50 + 50 + 50 = 200.']] },
    { id: 'squid', emoji: '🦑', name: 'Giant Squid', short: 'Eyes as big as plates', anchor: [1020, 690],
      what: 'The giant squid lives deep in the dark ocean. It can be longer than a school bus, including its two very long tentacles.',
      does: 'It uses its long tentacles to grab fish and pulls them to its sharp beak. It swims by squirting water out of its body, like a jet.',
      fact: 'Giant squids have the biggest eyes of any animal: as big as dinner plates! They help it see in the dark deep sea.',
      who: 'Blow up a balloon and let it go: it zooms away as the air rushes out. Squids jet through the water the same way!',
      hw: [['Why had nobody seen a living giant squid until recently?', 'They live so deep in the dark sea that people only found dead ones on beaches. The first photo of a living one was taken in 2004!']],
      tc: [['A squid has 8 arms and 2 long tentacles. How many altogether? How many on 2 squids?', '10 on one squid, and 20 on two.']] },
    { id: 'angler', emoji: '🐡', name: 'Anglerfish', short: 'A light in the dark', anchor: [1268, 700],
      what: 'Deep down, where sunlight never reaches, the anglerfish waits in the darkness with a glowing light on its head.',
      does: 'Small fish swim towards the light, thinking it is food, and SNAP! The anglerfish swallows them with its huge mouth full of pointy teeth.',
      fact: 'Most animals in the deep sea can make their own light! Some flash to talk, some to hide, and some, like the anglerfish, to trap their dinner.',
      who: 'In a dark room, hold a torch under a sheet and wiggle it. It is hard not to look at a light in the dark!',
      hw: [['How does the anglerfish’s light glow?', 'Tiny glowing bacteria live inside the lure on its head and make the light for it.']],
      tc: [['An anglerfish catches 1 fish every 3 days. How many fish in 12 days?', '4 fish: 3, 6, 9, 12.']] },
    { id: 'vent', emoji: '♨️', name: 'Deep-Sea Vents', short: 'Hot springs at the bottom', anchor: [1160, 836],
      what: 'On the deep sea floor are hot springs, where super-hot water full of minerals gushes out of tall rocky chimneys.',
      does: 'Giant tube worms, crabs and shrimp live around the vents. They do not need sunlight: tiny bacteria use the chemicals in the hot water to make food.',
      fact: 'The water from a vent can be hotter than an oven, but it does not boil, because the weight of all the sea above squashes it!',
      who: 'Drop a little food colouring into a glass of cold water through a straw filled with hot water. Watch the hot colour rise like a vent!',
      hw: [['Why are vents exciting for scientists?', 'They show that life can exist without sunlight. Some scientists think life on Earth may even have started at places like this!']],
      tc: [['A tube worm grows 2 centimetres a week. How long will it grow in 5 weeks?', '10 centimetres: 2 × 5 = 10.']] },
    { id: 'trench', emoji: '🕳️', name: 'The Deepest Trench', short: 'The bottom of the world', anchor: [1386, 868],
      what: 'The deepest place in all the oceans is the Mariana Trench in the Pacific Ocean. It is about 11 kilometres deep!',
      does: 'Trenches form where one giant piece of the Earth’s crust slides down underneath another. It is pitch dark and icy cold at the bottom.',
      fact: 'If you put Mount Everest, the tallest mountain, into the Mariana Trench, its top would still be more than 2 kilometres under the water!',
      who: 'Look up something 11 kilometres away from your home on a map. Imagine the ocean being that deep!',
      hw: [['How many people have been to the bottom of the trench?', 'Only a few, in special super-strong submarines. More people have walked on the Moon than visited the deepest places in the sea for many years!']],
      tc: [['The trench is 11 kilometres deep and Mount Everest is about 9 kilometres tall. How much deeper is the trench?', 'About 2 kilometres: 11 − 9 = 2.']] },
    { id: 'zones', emoji: '📏', name: 'Ocean Zones', short: 'Sunny, dim and dark', anchor: [1500, 300],
      what: 'The ocean has layers. The sunlight zone at the top is bright and warm. Below is the dim twilight zone, and below that the midnight zone, always dark.',
      does: 'Different animals live in each zone. The deeper you go, the colder, darker and more squashed it gets.',
      fact: 'We have better maps of the Moon than of the bottom of our own oceans! Most of the deep sea has never been explored.',
      who: 'Shine a torch through a tall glass of water with a little milk in it. Does the light get dimmer at the bottom? That is like the ocean getting darker.',
      hw: [['Why is the sea blue?', 'Water soaks up red light and lets blue light bounce around, so lots of water looks blue. A glass of it looks clear because it is too little water to show the colour.']],
      tc: [['The sunlight zone is about 200 metres deep. The twilight zone goes 5 times deeper. How deep does the twilight zone reach?', 'About 1,000 metres: 200 × 5 = 1,000.']] }
  ];

  const path = (par, d, a) => el('path', Object.assign({ d }, a || {}), par);
  const c = (par, cx, cy, r, fill, a) => el('circle', Object.assign({ cx, cy, r, fill }, a || {}), par);
  const ell = (par, cx, cy, rx, ry, fill, a) => el('ellipse', Object.assign({ cx, cy, rx, ry, fill }, a || {}), par);
  const txt = (par, x, y, t, a) => { const e = el('text', Object.assign({ x, y, 'font-size': 18, 'font-weight': 800, fill: '#FFFFFF', 'font-family': 'system-ui, sans-serif', 'text-anchor': 'end' }, a || {}), par); e.textContent = t; return e; };
  const SEA = 100;
  const FLOOR = 'M-400,60 L60,70 C140,90 230,250 300,380 C330,440 360,470 420,480 L720,482 C780,490 820,600 860,760 C880,840 900,868 940,872 L1320,874 C1340,880 1350,960 1386,980 C1420,960 1430,880 1460,874 L2000,874 L2000,1900 L-400,1900 Z';
  function fish(par, x, y, s, col, flip) {
    const f = g(par, { transform: `translate(${x},${y}) scale(${flip ? -s : s},${s})` });
    ell(f, 0, 0, 14, 8, col); path(f, 'M12,0 L24,-8 L24,8 Z', { fill: col });
    c(f, -7, -2, 2.2, '#FFFFFF'); c(f, -7.5, -2, 1.1, '#212121');
    path(f, 'M-2,-7 q4,-6 10,-3', { fill: col });
    return f;
  }

  function build(world) {
    const P = id => g(world, id ? { 'data-part': id } : {});
    el('rect', { x: -400, y: -900, width: 2400, height: 1000, fill: 'url(#oSky)' }, world);
    el('rect', { x: -400, y: SEA, width: 2400, height: 1800, fill: 'url(#oWater)' }, world);
    // light rays
    for (const x of [460, 640, 860, 1080]) path(world, `M${x},${SEA} L${x - 60},420 L${x + 30},420 Z`, { fill: '#FFFFFF', opacity: 0.07, class: 'twinkle' });

    // zones ruler
    const zo = P('zones');
    for (const [y1, y2, col, name] of [[SEA, 340, '#4FC3F7', 'Sunlight zone'], [340, 620, '#1565C0', 'Twilight zone'], [620, 1900, '#0D1B3E', 'Midnight zone']]) {
      el('rect', { x: 1490, y: y1, width: 18, height: y2 - y1, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, zo);
      txt(zo, 1480, Math.min(y1 + 34, 700) + (y1 === 620 ? 40 : 0), name, { opacity: 0.85 });
    }
    for (let y = SEA; y < 900; y += 40) path(zo, `M1490,${y} l-8,0`, { stroke: '#FFFFFF', 'stroke-width': 1.5, opacity: 0.6 });

    // tides: moon + beach marks
    const ti = P('tides');
    c(ti, 410, -24, 28, '#FFF8E1'); c(ti, 400, -32, 5, '#E0D6B8'); c(ti, 420, -16, 4, '#E0D6B8');
    path(ti, 'M396,10 C330,50 260,80 200,96', { stroke: '#FFF8E1', 'stroke-width': 2, 'stroke-dasharray': '4 6', fill: 'none', opacity: 0.8 });

    // floor
    path(world, FLOOR, { fill: 'url(#oSand)' });
    path(world, 'M-400,60 L60,70 C140,90 230,250 300,380 C330,440 360,470 420,480 L720,482 C780,490 820,600 860,760 C880,840 900,868 940,872 L1320,874 C1340,880 1350,960 1386,980 C1420,960 1430,880 1460,874 L2000,874', { stroke: '#BCAAA4', 'stroke-width': 4, fill: 'none' });
    // seaweed line at high tide + sandcastle + tide pool water
    path(ti, 'M-60,64 q20,-6 40,0 t40,0 t40,0', { stroke: '#558B2F', 'stroke-width': 4, fill: 'none' });
    const sc = g(world);
    path(sc, 'M-10,62 L-10,40 L-4,40 L-4,46 L2,46 L2,40 L8,40 L8,46 L14,46 L14,40 L20,40 L20,62 Z', { fill: '#E6C88A', stroke: '#C9A660' });
    path(sc, 'M5,40 L5,26 L14,30 L5,33', { stroke: '#8D6E63', 'stroke-width': 1.5, fill: '#E53935' });
    // tidal water creeping on the beach
    path(ti, 'M80,72 C140,90 180,96 220,100 L80,100 Z', { fill: '#4FC3F7', opacity: 0.6, class: 'tide' });

    // waves on top
    const wa = P('waves');
    const wv = g(wa, { class: 'waveslide' });
    let wd = 'M180,' + SEA; for (let x = 180; x < 1800; x += 40) wd += ' q10,-10 20,0 t20,0';
    path(wv, wd + ` L1800,${SEA + 14} L180,${SEA + 14} Z`, { fill: '#81D4FA' });
    path(wa, `M380,${SEA - 4} q30,-30 60,-10 q-10,-4 -18,8 q20,-6 24,8`, { fill: '#E1F5FE', class: 'bob' });

    // plankton dots
    const pl = P('plankton');
    for (let i = 0; i < 40; i++) c(pl, 480 + (i * 37) % 180, 130 + (i * 23) % 90, 2 + (i % 3), i % 3 ? '#AED581' : '#E1F5FE', { opacity: 0.8, class: 'twinkle', style: `animation-delay:${(i % 7) * 0.3}s` });

    // dolphin jumping
    const dl = P('dolphin');
    const dj = g(dl, { class: 'leap' });
    const dd = g(dj, { transform: 'translate(826,60) rotate(-25)' });
    path(dd, 'M-46,6 C-30,-14 10,-18 40,-6 L54,-4 L40,2 C20,12 -20,16 -46,6 Z', { fill: '#78909C' });
    path(dd, 'M-46,6 L-62,-6 L-58,8 L-64,18 Z', { fill: '#78909C' });
    path(dd, 'M-4,-14 L4,-30 L10,-12 Z', { fill: '#78909C' });
    path(dd, 'M-30,8 C-10,12 20,8 38,0', { stroke: '#CFD8DC', 'stroke-width': 4, fill: 'none' });
    c(dd, 30, -6, 2.4, '#212121');
    for (const [x, d] of [[790, 0], [860, 0.3]]) c(dl, x, SEA - 4, 6, '#E1F5FE', { class: 'splash', style: `animation-delay:${d}s` });

    // turtle
    const tu = P('turtle');
    const tt = g(tu, { class: 'swimdrift' });
    ell(tt, 690, 240, 40, 24, '#6D8B3A');
    for (const [x, y] of [[676, 232], [700, 230], [690, 248], [668, 248], [712, 248]]) path(tt, `M${x},${y} l8,-5 l8,5 l-8,5 Z`, { fill: '#8BC34A', opacity: 0.8 });
    c(tt, 738, 236, 12, '#9CCC65'); c(tt, 742, 232, 2.4, '#212121');
    const fl = g(tt, { class: 'paddle' });
    path(fl, 'M700,220 C716,196 740,190 750,196 C730,206 716,216 708,226 Z', { fill: '#9CCC65' });
    path(tt, 'M672,256 C660,272 646,278 638,276 C650,266 660,258 666,250 Z', { fill: '#9CCC65' });

    // blue whale
    const wh = P('whale');
    const ww = g(wh, { class: 'swimdrift slow' });
    path(ww, 'M900,250 C930,200 1040,190 1160,212 C1200,220 1230,236 1250,246 L1280,226 L1290,262 L1300,296 L1262,270 C1220,286 1160,298 1080,298 C990,298 920,286 900,250 Z', { fill: '#3F6E9C' });
    path(ww, 'M904,262 C940,290 1020,300 1100,296', { stroke: '#90A4AE', 'stroke-width': 3, fill: 'none' });
    for (let i = 0; i < 6; i++) path(ww, `M${920 + i * 12},${270 + i * 2.5} l30,3`, { stroke: '#90A4AE', 'stroke-width': 1.5, opacity: 0.8 });
    c(ww, 952, 248, 4, '#212121');
    path(ww, 'M1040,286 C1050,310 1070,320 1080,320 C1072,306 1068,296 1066,288 Z', { fill: '#2F5A82' });
    const spout = g(wh, { class: 'spout' });
    path(spout, 'M990,196 C980,160 960,140 940,136 M990,196 C1000,160 1020,140 1040,136', { stroke: '#E1F5FE', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' });

    // diver
    const dv = P('diver');
    const dvb = g(dv, { class: 'swimdrift' });
    const dg = g(dvb, { transform: 'translate(372,310) rotate(15)' });
    el('rect', { x: -26, y: -24, width: 40, height: 12, rx: 6, fill: '#FDD835' }, dg);
    path(dg, 'M-34,-6 L22,-6 L22,8 L-34,8 Z', { fill: '#263238' });
    c(dg, 32, 0, 11, '#FFCC80');
    el('rect', { x: 30, y: -8, width: 14, height: 9, rx: 3, fill: '#4FC3F7', stroke: '#263238', 'stroke-width': 2 }, dg);
    path(dg, 'M-34,0 L-60,-6 L-72,-14 M-34,4 L-60,10 L-72,4', { stroke: '#263238', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' });
    path(dg, 'M-72,-14 l-14,-6 M-72,4 l-14,2', { stroke: '#FF7043', 'stroke-width': 7, 'stroke-linecap': 'round', class: 'kick' });
    path(dg, 'M10,6 L30,20', { stroke: '#263238', 'stroke-width': 6, 'stroke-linecap': 'round' });
    for (const [x, y, d] of [[410, 280, 0], [420, 250, 0.6], [416, 220, 1.2]]) c(dv, x, y, 4, '#E1F5FE', { class: 'bubble', style: `animation-delay:${d}s`, opacity: 0.8 });

    // coral reef
    const rf = P('reef');
    path(rf, 'M300,440 C320,420 350,410 380,420 C420,400 470,404 500,420 C540,410 580,430 600,482 L330,482 Z', { fill: '#F48FB1' });
    for (const [x, col, h] of [[330, '#FF7043', 60], [370, '#FFCA28', 80], [420, '#AB47BC', 70], [470, '#26C6DA', 90], [520, '#FF5252', 60], [560, '#FFB74D', 50]]) {
      const cr = g(rf, { class: 'sway' });
      path(cr, `M${x},470 L${x},${470 - h} M${x},${470 - h * 0.5} L${x - 16},${470 - h * 0.8} M${x},${470 - h * 0.65} L${x + 16},${470 - h * 0.95}`, { stroke: col, 'stroke-width': 8, 'stroke-linecap': 'round' });
    }
    for (const [x, y] of [[400, 460], [500, 456]]) { c(rf, x, y, 14, '#FFAB91'); for (let i = 0; i < 6; i++) path(rf, `M${x},${y} l${Math.cos(i) * 18},${Math.sin(i) * 18 - 8}`, { stroke: '#FF8A65', 'stroke-width': 3, 'stroke-linecap': 'round', class: 'sway' }); }
    const clown = fish(rf, 452, 432, 0.9, '#FF6D00');
    path(clown, 'M-4,-8 L-4,8 M6,-7 L6,7', { stroke: '#FFFFFF', 'stroke-width': 3 });

    // fish school
    const fs = P('fish');
    const fsg = g(fs, { class: 'school' });
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) fish(fsg, 480 + i * 22 + (r % 2) * 10, 296 + r * 18, 0.55, r % 2 ? '#FFD54F' : '#4DD0E1');

    // octopus on the floor
    const oc = P('octopus');
    const og = g(oc, { class: 'bob' });
    ell(og, 612, 448, 24, 22, '#E57373');
    for (let i = 0; i < 8; i++) { const x = 594 + i * 5; path(og, `M${x},462 q${(i - 3.5) * 6},12 ${(i - 3.5) * 10},20 q4,2 6,-2`, { stroke: '#E57373', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }); }
    c(og, 604, 446, 4, '#FFFFFF'); c(og, 620, 446, 4, '#FFFFFF'); c(og, 605, 447, 2, '#212121'); c(og, 621, 447, 2, '#212121');
    for (const [x, y] of [[600, 434], [618, 432], [628, 440]]) c(og, x, y, 2.5, '#EF9A9A');

    // shark
    const sh = P('shark');
    const shg = g(sh, { class: 'patrol' });
    path(shg, 'M740,400 C770,372 850,364 910,380 L940,360 L938,392 L950,420 L920,402 C860,418 790,420 740,400 Z', { fill: '#78909C' });
    path(shg, 'M820,372 L840,340 L852,372 Z', { fill: '#78909C' });
    path(shg, 'M820,410 L834,434 L846,410 Z', { fill: '#607D8B' });
    path(shg, 'M748,404 C790,414 850,414 900,404', { stroke: '#ECEFF1', 'stroke-width': 4, fill: 'none' });
    c(shg, 768, 392, 3, '#212121');
    for (let i = 0; i < 4; i++) path(shg, `M${790 + i * 6},388 l-3,12`, { stroke: '#546E7A', 'stroke-width': 1.5 });

    // jellyfish
    const je = P('jellyfish');
    for (const [x, y, s, d] of [[960, 470, 1, 0], [1010, 520, 0.7, 1]]) {
      const j = g(je, { class: 'pulse', style: `animation-delay:${d}s` });
      path(j, `M${x - 24 * s},${y} C${x - 24 * s},${y - 34 * s} ${x + 24 * s},${y - 34 * s} ${x + 24 * s},${y} Q${x},${y - 6 * s} ${x - 24 * s},${y} Z`, { fill: '#CE93D8', opacity: 0.85 });
      for (let i = 0; i < 5; i++) path(j, `M${x - 16 * s + i * 8 * s},${y - 2} q6,16 0,30 q-6,14 0,28`, { stroke: '#E1BEE7', 'stroke-width': 2, fill: 'none', opacity: 0.8 });
    }

    // submarine
    const su = P('submarine');
    const sg = g(su, { class: 'swimdrift slow' });
    ell(sg, 1196, 520, 80, 24, '#FFCA28', { stroke: '#F57F17', 'stroke-width': 2 });
    el('rect', { x: 1170, y: 480, width: 40, height: 22, rx: 6, fill: '#FFCA28', stroke: '#F57F17', 'stroke-width': 2 }, sg);
    path(sg, 'M1190,480 L1190,450 L1206,450', { stroke: '#F57F17', 'stroke-width': 4, fill: 'none' });
    for (const x of [1160, 1196, 1232]) { c(sg, x, 520, 8, '#81D4FA', { stroke: '#F57F17', 'stroke-width': 2 }); }
    const pr = g(sg, { transform: 'translate(1282,520)' });
    const pp = g(pr, { class: 'propspin' }); path(pp, 'M0,-12 L4,0 L0,12 L-4,0 Z', { fill: '#8D6E63' });
    path(sg, 'M1116,520 l-10,-8 l0,16 Z', { fill: '#F57F17' });
    el('path', { d: 'M1110,520 L940,600', stroke: '#FFF9C4', 'stroke-width': 40, opacity: 0.12, 'stroke-linecap': 'round' }, sg);

    // giant squid
    const sq = P('squid');
    const sqg = g(sq, { class: 'swimdrift slow' });
    path(sqg, 'M1020,640 C1004,660 1002,700 1012,720 L1040,720 C1050,700 1046,660 1030,640 Z', { fill: '#C62828' });
    path(sqg, 'M1006,646 L1020,632 L1044,646 Z', { fill: '#C62828' });
    c(sqg, 1026, 708, 9, '#FFF8E1'); c(sqg, 1027, 709, 5, '#212121');
    for (let i = 0; i < 8; i++) path(sqg, `M${1014 + i * 3.4},720 q${(i - 3.5) * 4},30 ${(i - 3.5) * 6},56`, { stroke: '#D32F2F', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' });
    path(sqg, 'M1022,720 C1010,780 990,820 960,840 M1032,720 C1050,790 1070,820 1100,834', { stroke: '#E57373', 'stroke-width': 3, fill: 'none' });

    // anglerfish
    const an = P('angler');
    const ag = g(an, { class: 'bob' });
    ell(ag, 1268, 726, 30, 22, '#37474F');
    path(ag, 'M1294,720 L1316,704 L1316,744 Z', { fill: '#37474F' });
    path(ag, 'M1240,732 L1256,740 L1240,746', { fill: '#263238' });
    for (let i = 0; i < 5; i++) path(ag, `M${1242 + i * 4},726 l2,7 l2,-7`, { fill: '#ECEFF1' });
    c(ag, 1256, 714, 3, '#B2EBF2');
    path(ag, 'M1262,706 C1256,680 1236,676 1228,690', { stroke: '#546E7A', 'stroke-width': 2.5, fill: 'none' });
    c(ag, 1228, 692, 7, '#E0F7FA', { class: 'glow', filter: 'url(#oGlow)' });
    // other glowing deep sea specks
    for (let i = 0; i < 18; i++) c(world, 900 + (i * 89) % 560, 620 + (i * 53) % 220, 2, '#80DEEA', { class: 'glow', style: `animation-delay:${(i * 0.37).toFixed(2)}s` });

    // hydrothermal vents
    const ve = P('vent');
    for (const [x, h] of [[1120, 70], [1160, 100], [1200, 60]]) {
      path(ve, `M${x - 16},874 L${x - 8},${874 - h} L${x + 8},${874 - h} L${x + 16},874 Z`, { fill: '#5D4037' });
      for (let i = 0; i < 3; i++) c(ve, x, 874 - h - 10, 12 + i * 4, '#424242', { opacity: 0.7, class: 'billow', style: `animation-delay:${i * 0.8}s` });
    }
    for (const [x, d] of [[1080, 0], [1096, 0.3], [1230, 0.6], [1244, 0.2]]) {
      const tw = g(ve, { class: 'sway', style: `animation-delay:${d}s` });
      path(tw, `M${x},874 L${x},830`, { stroke: '#F5F5F5', 'stroke-width': 6 });
      ell(tw, x, 826, 5, 8, '#E53935');
    }
    for (const [x, y] of [[1140, 866], [1182, 868]]) { ell(ve, x, y, 8, 5, '#FFAB91'); path(ve, `M${x - 8},${y} l-6,-4 M${x + 8},${y} l6,-4`, { stroke: '#FFAB91', 'stroke-width': 2 }); }

    // trench
    const tr = P('trench');
    path(tr, 'M1320,874 C1340,880 1350,960 1386,980 C1420,960 1430,880 1460,874', { stroke: '#FF7043', 'stroke-width': 3, 'stroke-dasharray': '6 6', fill: 'none' });
    path(tr, 'M1386,880 L1386,960', { stroke: '#FFFFFF', 'stroke-width': 2, opacity: 0.7 });
    path(tr, 'M1378,948 L1386,964 L1394,948 Z', { fill: '#FFFFFF', opacity: 0.7 });
    txt(tr, 1386, 900, '11 km!', { 'text-anchor': 'middle', 'font-size': 14 });
    return {};
  }

  function defs(d) {
    const lg = (id, stops) => { const e = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, d); stops.forEach(([o, col]) => el('stop', { offset: o, 'stop-color': col }, e)); };
    lg('oSky', [[0.7, '#4FC3F7'], [1, '#B3E5FC']]);
    lg('oWater', [[0, '#29B6F6'], [0.13, '#0288D1'], [0.28, '#01579B'], [0.42, '#0D1B3E'], [1, '#050A1A']]);
    lg('oSand', [[0, '#F0D9A0'], [0.25, '#BCA27A'], [0.5, '#4E4A5A'], [1, '#2A2633']]);
    const f = el('filter', { id: 'oGlow', filterUnits: 'userSpaceOnUse', x: 1180, y: 640, width: 120, height: 120 }, d);
    el('feGaussianBlur', { stdDeviation: 4, result: 'b' }, f);
    const m = el('feMerge', {}, f); el('feMergeNode', { in: 'b' }, m); el('feMergeNode', { in: 'SourceGraphic' }, m);
  }

  registerThing({
    id: 'ocean', name: 'The Ocean', emoji: '🐋', color: '#29B6F6', color2: '#01579B',
    tagline: 'Dive to the deepest place on Earth!',
    bg: 'linear-gradient(#4FC3F7, #0D1B3E)',
    labels: { does: '🔎 How does it work?', who: '🧪 Try this!' },
    viewBox: { x: -40, y: -80, w: 1580, h: 1070 },
    phoneZoom: 1.6,
    noClouds: true,
    project: a => a,
    parts, defs, build
  });
})();
