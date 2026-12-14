/* Peek Inside — Electricity & Magnets: from the power station to your house */
(function () {
  const { el, g } = ISO;

  const parts = [
    { id: 'plant', emoji: '🏭', name: 'Power Station', short: 'Where electricity is made', anchor: [130, 470],
      what: 'A power station makes electricity for thousands of homes. Look inside: there is a big spinning machine called a generator.',
      does: 'Steam, wind or falling water spins a turbine, like a giant pinwheel. The turbine spins magnets inside coils of copper wire, and that makes electricity flow!',
      fact: 'Almost all the electricity in the world is made by spinning magnets and wires, an idea discovered by Michael Faraday almost 200 years ago!',
      who: 'Blow on a pinwheel. That is how steam or wind spins a turbine in a power station.',
      hw: [['Why do some power stations have huge chimneys?', 'Some burn coal or gas to boil water into steam, and the smoke goes up the chimney. Wind, water and sunshine make electricity without smoke!']],
      tc: [['A power station makes electricity for 1,000 houses. How many power stations for 3,000 houses?', '3 power stations: 1,000 + 1,000 + 1,000 = 3,000.']] },
    { id: 'pylons', emoji: '🗼', name: 'Pylons & Power Lines', short: 'Electricity’s motorway', anchor: [436, 488],
      what: 'Tall metal towers called pylons hold up thick wires that carry electricity across the countryside.',
      does: 'Electricity zooms along the wires from the power station to towns far away, faster than you can blink.',
      fact: 'Birds can sit on power lines safely because they only touch one wire. Electricity only flows if it can find a path, and the bird is not a path to anywhere!',
      who: 'Next time you are in a car or train, count the pylons you pass. How many in 5 minutes?',
      hw: [['Why are power lines so high up?', 'The electricity in them is very powerful and dangerous. Keeping the wires high keeps them far away from people, trees and trucks. Never fly a kite near them!']],
      tc: [['Pylons stand 300 metres apart. How far is it from the 1st pylon to the 4th?', '900 metres! There are 3 gaps between 4 pylons: 300 × 3 = 900.']] },
    { id: 'transformer', emoji: '🔌', name: 'Transformer', short: 'Making it safe for homes', anchor: [612, 446],
      what: 'This grey box on a pole is a transformer.',
      does: 'Electricity travels through power lines at a very high “push”, called voltage. The transformer turns the push down to a lower, safer level for houses.',
      fact: 'Sometimes you can hear a transformer humming! That is its metal parts gently buzzing as the electricity flows through.',
      who: 'Look for transformers on poles or in green metal boxes in your street. Can you find one? (Look, but never touch!)',
      hw: [['Why not send low voltage all the way?', 'Low voltage would waste lots of energy as heat in long wires. High voltage travels far with less waste, then gets turned down near your home.']],
      tc: [['A transformer feeds 8 houses on each side of the street. How many houses altogether?', '16 houses: 8 + 8 = 16.']] },
    { id: 'solar', emoji: '☀️', name: 'Solar Panels', short: 'Electricity from sunshine', anchor: [1000, 186],
      what: 'The dark panels on the roof are solar panels. They turn sunlight straight into electricity!',
      does: 'When sunlight hits the special material in the panels, it gives tiny particles called electrons a push, and they start flowing as electricity. No moving parts, no noise!',
      fact: 'Solar panels even work on cloudy days, just not as well. The space station is powered by huge solar panels too!',
      who: 'Find a solar-powered calculator or garden light. Cover the little panel with your hand: what happens?',
      hw: [['What happens to solar power at night?', 'The panels stop working in the dark. Some houses store extra electricity from the day in a big battery to use in the evening.']],
      tc: [['The roof has 2 rows of 5 solar panels. How many panels? If 3 are in the shade, how many are in the sun?', '10 panels, and 7 are in the sun: 10 − 3 = 7.']] },
    { id: 'meter', emoji: '🔢', name: 'Meter & Fuse Box', short: 'Counting and protecting', anchor: [1272, 586],
      what: 'Where electricity enters the house there is a meter, which counts how much electricity the family uses, and a fuse box full of switches.',
      does: 'If something goes wrong, like a broken wire, a switch in the fuse box clicks off by itself to stop the electricity and keep everyone safe.',
      fact: 'The numbers on the meter keep counting up all the time. The more lights and machines are on, the faster they go!',
      who: 'With a grown-up, look at your electricity meter. Write down the number, then look again tomorrow. How much did it go up?',
      hw: [['Why does the electricity sometimes go off when lots of things are on?', 'If too much electricity flows through one wire, it could get hot. The fuse box switches it off before that can happen.']],
      tc: [['The meter said 120 on Monday and 135 on Tuesday. How many units of electricity were used?', '15 units: 135 − 120 = 15.']] },
    { id: 'wires', emoji: '〰️', name: 'Wires', short: 'Paths for electricity', anchor: [946, 452],
      what: 'Hidden inside the walls, wires carry electricity to every light and socket in the house. The glowing dots show it flowing.',
      does: 'Each wire has copper metal inside, which lets electricity flow easily. Around it is plastic, which stops electricity, so it is safe to touch.',
      fact: 'Materials that let electricity through are called conductors. Materials that stop it, like plastic, rubber and wood, are called insulators.',
      who: 'Make a list of things in your kitchen. Guess: is each one a conductor (like metal) or an insulator (like plastic)?',
      hw: [['Why are wires made of copper?', 'Copper lets electricity flow very easily, it bends without breaking, and it does not rust.']],
      tc: [['A wire has 3 smaller wires inside, each a different colour. How many small wires in 4 cables?', '12 small wires: 3 × 4 = 12.']] },
    { id: 'switch', emoji: '🎚️', name: 'Light Switch', short: 'Opening and closing the circuit', anchor: [726, 392],
      what: 'Electricity only flows around a complete loop, called a circuit. A switch is a little gate in the loop.',
      does: 'Switch on, and the gate closes: the loop is complete and the light comes on. Switch off, and the gate opens: the electricity stops.',
      fact: 'When you flick the switch, the light comes on at once, even though the power station is far away!',
      who: 'With a grown-up, make a circuit with a battery, a small bulb and two wires. What happens if you take one wire off?',
      hw: [['Why does a bulb need two wires?', 'Electricity has to go out to the bulb and come back again, round the loop. One wire is the way there and the other is the way back.']],
      tc: [['You flick a light switch 3 times starting from OFF. Is the light on or off at the end?', 'ON! Off → on → off → on.']] },
    { id: 'bulb', emoji: '💡', name: 'Light Bulb', short: 'Turning electricity into light', anchor: [862, 322],
      what: 'This lamp has an LED bulb, a modern bulb that turns electricity into bright light.',
      does: 'Inside an LED, electricity makes special materials glow. Old bulbs had a very thin wire that got so hot it glowed white.',
      fact: 'LED bulbs use about five times less electricity than old bulbs, and they can last for more than 10 years!',
      who: 'Count all the light bulbs in your home. Which room has the most?',
      hw: [['Why do old bulbs get hot?', 'Most of the electricity in an old bulb becomes heat, not light. That is why LEDs are better: more light, less heat.']],
      tc: [['A house has 4 rooms with 3 bulbs each. How many bulbs?', '12 bulbs: 3 + 3 + 3 + 3 = 12.']] },
    { id: 'battery', emoji: '🔋', name: 'Battery', short: 'Electricity in a can', anchor: [1062, 432],
      what: 'This torch runs on batteries. A battery is a store of electricity you can carry around.',
      does: 'Inside a battery, chemicals react together and push electricity out of one end, round the circuit, and back into the other end.',
      fact: 'The first battery was made by Alessandro Volta more than 200 years ago, from a pile of metal discs and wet cardboard. The “volt” is named after him!',
      who: 'Look at a battery: find the “+” and “−” ends. Count the batteries in your TV remote. Do they all face the same way?',
      hw: [['Why do batteries run out?', 'The chemicals inside get used up as they make electricity. Rechargeable batteries can be filled up again by pushing electricity back in.']],
      tc: [['A torch needs 2 batteries and a remote needs 2. A toy needs 4. How many batteries altogether?', '8 batteries: 2 + 2 + 4 = 8.']] },
    { id: 'static', emoji: '🎈', name: 'Static Electricity', short: 'Hair-raising sparks!', anchor: [1180, 404],
      what: 'Rub a balloon on your hair and the hair stands up and sticks to it! This is static electricity.',
      does: 'Rubbing moves tiny bits of electric charge from your hair onto the balloon. Opposite charges pull towards each other, so the hair reaches for the balloon.',
      fact: 'The little zap you sometimes feel when you touch a door handle is static electricity, and lightning is the same kind of spark, only giant!',
      who: 'Rub a balloon on a woolly jumper, then hold it near small bits of paper. Watch them jump up to the balloon!',
      hw: [['Why do you get more static shocks in winter?', 'Dry air lets charge build up on you. In damp summer air, it leaks away before it can make a spark.']],
      tc: [['A balloon picks up 6 bits of paper each time. How many after 4 tries?', '24 bits: 6 × 4 = 24.']] },
    { id: 'magnet', emoji: '🧲', name: 'Magnets', short: 'Invisible pulling', anchor: [808, 604],
      what: 'The magnets on the fridge door stick because the door is made of steel.',
      does: 'Every magnet has a north end and a south end. A north and a south pull together, but two norths, or two souths, push each other away!',
      fact: 'Magnets only pull certain metals, like iron and steel. They do not stick to aluminium cans, wood or plastic.',
      who: 'Go on a magnet hunt! Test things around the house: spoons, keys, coins, foil, toys. Sort them into “sticks” and “doesn’t stick”.',
      hw: [['Can a magnet work through paper?', 'Yes! Magnetism passes through paper, plastic, water and even your hand. That is why fridge magnets can hold up drawings.']],
      tc: [['Magnet A sticks to 7 things in the kitchen. Magnet B sticks to 2 more. How many for magnet B?', '9 things: 7 + 2 = 9.']] },
    { id: 'compass', emoji: '🧭', name: 'Compass', short: 'The Earth is a magnet', anchor: [1082, 684],
      what: 'A compass has a tiny magnet needle that can spin freely.',
      does: 'The whole Earth is a giant magnet! The compass needle lines up with it, so one end always points north. Explorers and sailors used compasses to find their way.',
      fact: 'The Northern Lights happen because the Earth’s magnetism guides tiny particles from the Sun towards the North and South Poles, where they make the sky glow!',
      who: 'Stroke a sewing needle 30 times with a magnet in one direction, then float it on a small piece of cork in water. It turns into a compass!',
      hw: [['Why does a compass go wrong near a magnet?', 'The nearby magnet pulls the needle much more strongly than the faraway Earth, so the needle points to it instead.']],
      tc: [['A compass points north. If you turn right, you face east. Turn right again: which way do you face?', 'South! North → east → south → west, going round to the right.']] },
    { id: 'motor', emoji: '🌀', name: 'Electric Motor', short: 'Magnets that make things spin', anchor: [1180, 610],
      what: 'Inside this fan is an electric motor. Motors turn electricity into movement.',
      does: 'Electricity flowing through coils of wire turns them into magnets. They push and pull against other magnets, so the middle part spins round and round.',
      fact: 'Motors are everywhere: in fans, washing machines, hair dryers, toy cars, lifts, trains and even electric toothbrushes!',
      who: 'Go round your home and count everything that has a motor inside. Anything that spins, shakes or moves on its own probably has one!',
      hw: [['How is a motor like a generator?', 'They are the same idea backwards! A generator uses spinning to make electricity. A motor uses electricity to make spinning.']],
      tc: [['A fan has 3 blades and spins 10 times a second. How many times does a blade pass the top each second?', '30 times: 3 blades × 10 spins = 30.']] },
    { id: 'toaster', emoji: '🍞', name: 'Toaster', short: 'Electricity makes heat', anchor: [926, 636],
      what: 'The toaster turns electricity into heat to toast bread.',
      does: 'Inside are thin wires that are hard for electricity to squeeze through. As it pushes through, the wires get so hot they glow red!',
      fact: 'Kettles, ovens, hair dryers and electric heaters all work in the same way, with wires that get hot.',
      who: 'Watch the toaster with a grown-up (from a safe distance!). Can you see the wires glowing orange inside?',
      hw: [['Why should you never put a knife into a toaster?', 'The knife is metal, a conductor! Electricity could flow through it into you. Always unplug it and ask a grown-up.']],
      tc: [['A toaster makes 2 slices every 3 minutes. How long for 6 slices?', '9 minutes: 3 rounds of 3 minutes.']] },
    { id: 'socket', emoji: '⚡', name: 'Plug Socket', short: 'Electricity at the wall', anchor: [722, 690],
      what: 'Sockets in the wall are where machines plug in to get electricity.',
      does: 'The metal pins of the plug touch metal parts inside the socket, completing the circuit so electricity can flow into the cable.',
      fact: 'The electricity in a socket is strong enough to badly hurt you. That is why sockets have safety covers and plugs have plastic handles.',
      who: 'Make a safety poster: never poke anything into sockets, never touch switches with wet hands, and always ask a grown-up!',
      hw: [['Why must water and electricity never mix?', 'Water, especially with a little salt or dirt in it, lets electricity through. It could carry electricity into your body.']],
      tc: [['A room has 3 sockets with 2 holes for plugs in each. How many things can plug in?', '6 things: 2 + 2 + 2 = 6.']] },
    { id: 'electromagnet', emoji: '🔩', name: 'Electromagnet', short: 'A magnet you can switch off', anchor: [1420, 506],
      what: 'On the workbench, a nail wrapped in wire and joined to a battery has become a magnet! It is picking up paper clips.',
      does: 'When electricity flows through a coil of wire, it becomes a magnet. Switch off the electricity, and the magnet switches off too!',
      fact: 'Giant electromagnets on cranes lift whole cars in scrapyards, then drop them with the flick of a switch!',
      who: 'With a grown-up, wrap wire 20 times around a big iron nail and touch the ends to a battery. How many paper clips can it lift? Try 40 turns!',
      hw: [['How do you make an electromagnet stronger?', 'Wrap more coils of wire around it, or use more electricity. More turns, more pull!']],
      tc: [['With 10 coils the nail lifts 3 clips. With 20 coils it lifts 6. How many with 30 coils, if the pattern continues?', '9 clips: 3 more clips for every 10 more coils.']] },
    { id: 'car', emoji: '🚗', name: 'Electric Car', short: 'Plugged in to charge', anchor: [1420, 674],
      what: 'This car runs on electricity instead of petrol. It is plugged in to charge, like a giant phone!',
      does: 'A huge battery under the floor stores electricity. It powers electric motors that turn the wheels, quietly and without smoky fumes.',
      fact: 'Electric cars can turn their motors into generators when they slow down, putting a little electricity back into the battery!',
      who: 'Count the electric cars you see on your way to school. Look for a green number plate or a charging socket!',
      hw: [['Why are electric cars so quiet?', 'They have no engine burning fuel with lots of little explosions inside. A motor just hums.']],
      tc: [['The car battery is half full. Each hour of charging adds one quarter. How many hours until it is full?', '2 hours: one half is the same as two quarters.']] },
    { id: 'dynamo', emoji: '🚲', name: 'Bike Dynamo', short: 'Pedal power!', anchor: [534, 660],
      what: 'This bike has a dynamo: a tiny generator rubbing against the wheel. It powers the bike light.',
      does: 'When the wheel turns, it spins a magnet inside a coil of wire, and that makes electricity, just like in the power station, but tiny!',
      fact: 'The light only shines while you pedal. Stop, and the light goes out. Some gyms have exercise bikes that make electricity this way!',
      who: 'Find a wind-up torch, or a bike with a dynamo. The faster you wind or pedal, the brighter it shines!',
      hw: [['Why does pedalling feel harder with the light on?', 'You are using your own energy to make the electricity! Nothing is free: the energy has to come from somewhere.']],
      tc: [['Your wheel turns 4 times for every 1 turn of the pedals. How many wheel turns for 5 pedal turns?', '20 wheel turns: 4 × 5 = 20.']] }
  ];

  const path = (par, d, a) => el('path', Object.assign({ d }, a || {}), par);
  const c = (par, cx, cy, r, fill, a) => el('circle', Object.assign({ cx, cy, r, fill }, a || {}), par);
  const ell = (par, cx, cy, rx, ry, fill, a) => el('ellipse', Object.assign({ cx, cy, rx, ry, fill }, a || {}), par);
  const rect = (par, x, y, w, h, fill, a) => el('rect', Object.assign({ x, y, width: w, height: h, fill }, a || {}), par);
  const GROUND = 760;
  const flow = (par, d, w) => { path(par, d, { stroke: '#455A64', 'stroke-width': w || 4, fill: 'none' }); path(par, d, { stroke: '#FFEB3B', 'stroke-width': (w || 4) - 1, fill: 'none', 'stroke-dasharray': '2 14', 'stroke-linecap': 'round', class: 'zipflow' }); };

  function pylon(par, x, h) {
    const t = GROUND - h;
    path(par, `M${x - 28},${GROUND} L${x - 6},${t} L${x + 6},${t} L${x + 28},${GROUND} M${x - 22},${GROUND - 30} L${x + 18},${GROUND - 110} M${x + 22},${GROUND - 30} L${x - 18},${GROUND - 110} M${x - 16},${GROUND - 110} L${x + 12},${GROUND - 190} M${x + 16},${GROUND - 110} L${x - 12},${GROUND - 190}`, { stroke: '#90A4AE', 'stroke-width': 4, fill: 'none' });
    path(par, `M${x - 40},${t + 20} L${x + 40},${t + 20} M${x - 30},${t + 50} L${x + 30},${t + 50}`, { stroke: '#90A4AE', 'stroke-width': 5 });
    return t;
  }

  function build(world) {
    const P = id => g(world, id ? { 'data-part': id } : {});
    rect(world, -400, -900, 2400, 1660, 'url(#eSky)');
    c(world, 860, 40, 34, '#FFE082');
    rect(world, -400, GROUND, 2400, 1200, 'url(#eGround)');
    path(world, `M-400,${GROUND} L2000,${GROUND}`, { stroke: '#7CB342', 'stroke-width': 12 });

    // power station
    const pl = P('plant');
    path(pl, `M-30,${GROUND} L-30,520 L260,520 L260,${GROUND} Z`, { fill: '#B0BEC5', stroke: '#78909C', 'stroke-width': 3 });
    path(pl, 'M-30,520 L115,460 L260,520 Z', { fill: '#90A4AE' });
    path(pl, `M150,520 L160,340 L196,340 L206,520 Z`, { fill: '#CFD8DC', stroke: '#90A4AE', 'stroke-width': 2 });
    path(pl, 'M160,360 L196,360 M162,380 L194,380', { stroke: '#E53935', 'stroke-width': 6 });
    for (const [x, y, r, d] of [[178, 318, 20, 0], [196, 284, 26, 1], [214, 244, 32, 2]]) c(pl, x, y, r, '#ECEFF1', { opacity: 0.8, class: 'billow', style: `animation-delay:${d}s` });
    rect(pl, -10, 560, 250, 180, '#37474F', { rx: 8 });
    // turbine + generator cutaway
    const tb = g(pl, { transform: 'translate(50,650)' });
    const tbs = g(tb, { class: 'propspin' });
    for (let i = 0; i < 8; i++) path(tbs, 'M0,0 L-6,-40 L6,-40 Z', { fill: '#FFB74D', transform: `rotate(${i * 45})` });
    c(tb, 0, 0, 8, '#78909C');
    rect(pl, 60, 646, 50, 8, '#90A4AE');
    const gen = g(pl, { transform: 'translate(160,650)' });
    rect(gen, -50, -48, 100, 96, '#B87333', { rx: 10 });
    for (let i = -40; i <= 40; i += 8) path(gen, `M-50,${i} L50,${i}`, { stroke: '#8D5524', 'stroke-width': 3 });
    const mag = g(gen, { class: 'propspin' });
    rect(mag, -26, -10, 26, 20, '#E53935'); rect(mag, 0, -10, 26, 20, '#1E88E5');
    flow(pl, `M210,640 L250,640 L250,500 L300,500`, 6);

    // pylons + lines
    const py = P('pylons');
    const t1 = pylon(py, 360, 300), t2 = pylon(py, 500, 300);
    for (const dy of [20, 50]) {
      flow(py, `M250,${520 - (dy === 20 ? 20 : 0)} Q300,${t1 + dy + 20} 320,${t1 + dy}`, 3);
      flow(py, `M400,${t1 + dy} Q430,${t1 + dy + 30} 460,${t2 + dy}`, 3);
      flow(py, `M540,${t2 + dy} Q580,${t2 + dy + 40} 606,430`, 3);
    }
    for (const x of [430, 444]) { const b = g(py); ell(b, x, t1 + 32, 6, 5, '#5D4037'); c(b, x + 5, t1 + 28, 3.5, '#5D4037'); path(b, `M${x + 8},${t1 + 28} l4,1`, { stroke: '#FFA000', 'stroke-width': 2 }); }

    // transformer pole
    const tf = P('transformer');
    rect(tf, 606, 420, 10, GROUND - 420, '#8D6E63');
    rect(tf, 586, 440, 50, 54, '#90A4AE', { rx: 6, stroke: '#607D8B', 'stroke-width': 2 });
    for (let y = 450; y < 490; y += 8) path(tf, `M590,${y} l-6,0 M632,${y} l6,0`, { stroke: '#607D8B', 'stroke-width': 3 });
    const hum = g(tf, { class: 'glow' });
    path(hum, 'M646,450 q8,6 0,12 M656,446 q12,10 0,20', { stroke: '#FFEB3B', 'stroke-width': 2.5, fill: 'none' });
    flow(tf, 'M611,494 Q640,540 676,560', 3);

    // house
    const H = g(world);
    path(H, 'M640,300 L960,140 L1290,300 Z', { fill: '#C62828' });
    rect(H, 660, 300, 620, GROUND - 300, '#FFF8E1', { stroke: '#8D6E63', 'stroke-width': 8 });
    path(H, `M664,520 L1276,520`, { stroke: '#8D6E63', 'stroke-width': 10 });
    path(H, 'M970,304 L970,516 M1000,524 L1000,756', { stroke: '#D7CCC8', 'stroke-width': 6 });
    rect(H, 664, 304, 302, 212, '#E3F2FD'); rect(H, 974, 304, 302, 212, '#FFF3E0');
    rect(H, 664, 524, 332, 232, '#F1F8E9'); rect(H, 1004, 524, 272, 232, '#FCE4EC');
    rect(H, 664, 740, 612, 16, '#A1887F');
    rect(H, 974, 500, 302, 16, '#BCAAA4'); rect(H, 664, 500, 302, 16, '#BCAAA4');
    // chimney
    rect(H, 1140, 180, 40, 70, '#8D6E63');

    // solar panels
    const so = P('solar');
    for (let i = 0; i < 5; i++) for (let r = 0; r < 2; r++) {
      const x = 900 + i * 34 - r * 30, y = 196 + r * 30 - i * 0;
      path(so, `M${x},${y - i * 2} l30,-15 l26,13 l-30,15 Z`, { fill: '#1A237E', stroke: '#90CAF9', 'stroke-width': 1.5, class: 'shine', style: `animation-delay:${i * 0.2}s` });
    }
    flow(so, 'M960,240 L960,300', 3);

    // wires in walls
    const wi = P('wires');
    flow(wi, 'M676,560 L676,540 L960,540 L960,330 L740,330 L740,380', 3);
    flow(wi, 'M960,420 L1060,420', 3);
    flow(wi, 'M960,540 L960,620 L960,690', 3);
    flow(wi, 'M960,540 L1260,540 L1260,560', 3);
    flow(wi, 'M1260,612 L1260,700 L1300,700 L1300,740 L1350,740', 3);
    // cable cross-section close-up
    const cs = g(wi, { transform: 'translate(900,460)' });
    c(cs, 0, 0, 18, '#ECEFF1', { stroke: '#90A4AE', 'stroke-width': 2 });
    c(cs, -6, -4, 5, '#B87333'); c(cs, 6, -4, 5, '#B87333'); c(cs, 0, 6, 5, '#B87333');

    // light switch
    const sw = P('switch');
    rect(sw, 728, 374, 24, 36, '#FFFFFF', { rx: 4, stroke: '#90A4AE', 'stroke-width': 2 });
    rect(sw, 734, 382, 12, 12, '#90A4AE', { rx: 2 });

    // lamp + bulb (bedroom)
    const bu = P('bulb');
    path(bu, 'M862,500 L862,410', { stroke: '#8D6E63', 'stroke-width': 5 });
    ell(bu, 862, 500, 26, 6, '#8D6E63');
    path(bu, 'M832,404 L846,360 L878,360 L892,404 Z', { fill: '#FFCC80' });
    c(bu, 862, 404, 12, '#FFF59D', { class: 'glow-on' });
    path(bu, 'M862,404 L800,500 L924,500 Z', { fill: '#FFF59D', opacity: 0.25, class: 'glow-on' });
    // bed
    rect(world, 680, 456, 120, 44, '#64B5F6', { rx: 8 }); rect(world, 680, 446, 34, 20, '#FFFFFF', { rx: 6 });

    // battery torch on the shelf
    const ba = P('battery');
    rect(ba, 1010, 436, 120, 8, '#8D6E63');
    rect(ba, 1022, 410, 56, 22, '#FDD835', { rx: 6 });
    path(ba, 'M1078,404 L1094,398 L1094,442 L1078,436 Z', { fill: '#FFB300' });
    path(ba, 'M1094,404 L1130,392 L1130,446 L1094,436 Z', { fill: '#FFF59D', opacity: 0.6, class: 'glow-on' });
    rect(ba, 1030, 416, 18, 10, '#455A64', { rx: 2 }); rect(ba, 1050, 416, 18, 10, '#455A64', { rx: 2 });
    for (const x of [1036, 1056]) { const t = el('text', { x, y: 425, 'font-size': 9, fill: '#FFFFFF', 'font-weight': 800 }, ba); t.textContent = '+'; }

    // static balloon kid
    const st = P('static');
    const kid = g(st, { transform: 'translate(1200,500)' });
    path(kid, 'M-12,0 L-8,-40 M12,0 L8,-40', { stroke: '#1565C0', 'stroke-width': 8, 'stroke-linecap': 'round' });
    rect(kid, -16, -84, 32, 46, '#AB47BC', { rx: 10 });
    c(kid, 0, -98, 15, '#FFCC80');
    const hair = g(kid, { class: 'frizz' });
    for (let i = -4; i <= 4; i++) path(hair, `M${i * 3},-110 L${i * 7},-130`, { stroke: '#5D4037', 'stroke-width': 3, 'stroke-linecap': 'round' });
    c(kid, -5, -100, 2, '#212121'); c(kid, 5, -100, 2, '#212121');
    path(kid, 'M-5,-92 q5,5 10,0', { stroke: '#212121', 'stroke-width': 1.5, fill: 'none' });
    path(kid, 'M14,-74 L34,-110', { stroke: '#FFCC80', 'stroke-width': 6, 'stroke-linecap': 'round' });
    const bal = g(kid, { class: 'bob' });
    ell(bal, 30, -138, 18, 22, '#EF5350'); path(bal, 'M30,-116 l-3,6 l6,0 Z', { fill: '#C62828' });
    for (const [x, y] of [[-20, -140], [14, -150]]) path(kid, `M${x},${y} l4,-6 l-2,6 l4,-2`, { stroke: '#FFEB3B', 'stroke-width': 2, fill: 'none', class: 'zap' });

    // kitchen: fridge with magnets
    const mg = P('magnet');
    rect(mg, 770, 580, 80, 176, '#ECEFF1', { rx: 6, stroke: '#B0BEC5', 'stroke-width': 2 });
    path(mg, 'M770,640 L850,640', { stroke: '#B0BEC5', 'stroke-width': 2 });
    rect(mg, 836, 600, 6, 26, '#90A4AE'); rect(mg, 836, 656, 6, 30, '#90A4AE');
    const um = g(mg, { transform: 'translate(800,606)' });
    path(um, 'M-10,-8 L-10,6 A10,10 0 0,0 10,6 L10,-8 L4,-8 L4,6 A4,4 0 0,1 -4,6 L-4,-8 Z', { fill: '#E53935' });
    rect(um, -10, -12, 6, 5, '#ECEFF1'); rect(um, 4, -12, 6, 5, '#ECEFF1');
    rect(mg, 780, 652, 34, 26, '#FFFFFF', { stroke: '#FFCA28', 'stroke-width': 2 });
    path(mg, 'M786,672 L796,660 L804,668 L810,662', { stroke: '#43A047', 'stroke-width': 2, fill: 'none' });
    c(mg, 797, 650, 5, '#1E88E5');

    // toaster on counter
    const to = P('toaster');
    rect(world, 870, 670, 120, 86, '#A1887F'); rect(world, 866, 664, 128, 8, '#6D4C41');
    rect(to, 900, 622, 54, 42, '#B0BEC5', { rx: 10, stroke: '#78909C', 'stroke-width': 2 });
    const toast = g(to, { class: 'pop' });
    rect(toast, 910, 606, 14, 22, '#D7A86E', { rx: 3 }); rect(toast, 930, 606, 14, 22, '#D7A86E', { rx: 3 });
    for (const x of [912, 922, 932, 942]) path(to, `M${x},650 l0,8`, { stroke: '#FF5722', 'stroke-width': 2.5, class: 'glow' });

    // socket + plug
    const sk = P('socket');
    rect(sk, 704, 688, 36, 36, '#FFFFFF', { rx: 5, stroke: '#90A4AE', 'stroke-width': 2 });
    rect(sk, 714, 698, 4, 10, '#455A64'); rect(sk, 726, 698, 4, 10, '#455A64'); rect(sk, 719, 712, 6, 5, '#455A64');
    path(sk, 'M722,724 C722,744 760,740 780,746', { stroke: '#212121', 'stroke-width': 4, fill: 'none' });

    // living room: compass on a table
    const cp = P('compass');
    rect(world, 1040, 700, 90, 10, '#8D6E63'); path(world, 'M1050,710 L1050,756 M1120,710 L1120,756', { stroke: '#8D6E63', 'stroke-width': 6 });
    const cg = g(cp, { transform: 'translate(1082,684)' });
    c(cg, 0, 0, 16, '#FFF8E1', { stroke: '#B8860B', 'stroke-width': 4 });
    const ndl = g(cg, { class: 'needle' });
    path(ndl, 'M0,-12 L4,0 L-4,0 Z', { fill: '#E53935' }); path(ndl, 'M0,12 L4,0 L-4,0 Z', { fill: '#1E88E5' });
    const N = el('text', { x: 0, y: -18, 'font-size': 10, 'font-weight': 900, fill: '#B8860B', 'text-anchor': 'middle' }, cg); N.textContent = 'N';

    // fan with motor
    const mo = P('motor');
    path(mo, 'M1180,756 L1180,640', { stroke: '#78909C', 'stroke-width': 6 });
    ell(mo, 1180, 756, 28, 6, '#78909C');
    c(mo, 1180, 610, 44, '#ECEFF1', { opacity: 0.5, stroke: '#90A4AE', 'stroke-width': 3 });
    const fan = g(mo, { transform: 'translate(1180,610)' });
    const fb = g(fan, { class: 'fanspin' });
    for (const a of [0, 120, 240]) ell(fb, 0, -22, 10, 20, '#4FC3F7', { transform: `rotate(${a})` });
    c(fan, 0, 0, 9, '#455A64');
    for (const y of [590, 610, 630]) path(mo, `M1110,${y} q-14,4 -28,0`, { stroke: '#90CAF9', 'stroke-width': 2.5, fill: 'none', class: 'gust', 'stroke-dasharray': '20 60' });

    // meter + fuse box
    const me = P('meter');
    rect(me, 1236, 560, 46, 52, '#ECEFF1', { rx: 4, stroke: '#78909C', 'stroke-width': 2 });
    rect(me, 1242, 568, 34, 12, '#212121');
    const dig = el('text', { x: 1259, y: 578, 'font-size': 9, fill: '#76FF03', 'text-anchor': 'middle', 'font-family': 'monospace' }, me); dig.textContent = '01234';
    for (let i = 0; i < 4; i++) rect(me, 1242 + i * 9, 588, 6, 14, i === 2 ? '#E53935' : '#455A64', { rx: 1 });

    // garage
    const G = g(world);
    rect(G, 1290, 420, 220, GROUND - 420, '#ECEFF1', { stroke: '#8D6E63', 'stroke-width': 6 });
    path(G, 'M1280,420 L1400,370 L1520,420 Z', { fill: '#8D6E63' });
    rect(G, 1350, 540, 140, 8, '#8D6E63');

    // electromagnet on the bench
    const em = P('electromagnet');
    rect(em, 1360, 520, 24, 18, '#1565C0', { rx: 3 });
    path(em, 'M1384,526 C1400,520 1410,512 1420,500', { stroke: '#E53935', 'stroke-width': 2.5, fill: 'none' });
    rect(em, 1416, 476, 8, 56, '#78909C');
    for (let y = 482; y < 524; y += 5) ell(em, 1420, y, 8, 2.5, 'none', { stroke: '#B87333', 'stroke-width': 2.5 });
    path(em, 'M1360,530 C1350,540 1430,540 1428,516', { stroke: '#212121', 'stroke-width': 2, fill: 'none' });
    for (let i = 0; i < 3; i++) path(em, `M${1414 + i * 6},532 l0,6 a2,2 0 0,0 4,0 l0,-4`, { stroke: '#90A4AE', 'stroke-width': 2, fill: 'none' });

    // electric car + charger
    const ca = P('car');
    rect(ca, 1490, 600, 14, 60, '#43A047', { rx: 3 });
    flow(ca, 'M1497,640 C1480,660 1470,680 1486,700', 4);
    const car = g(ca);
    path(car, 'M1310,730 L1314,690 L1350,666 L1430,666 L1460,690 L1490,694 L1494,730 Z', { fill: '#29B6F6', stroke: '#0277BD', 'stroke-width': 2 });
    path(car, 'M1356,672 L1388,672 L1388,690 L1336,690 Z M1394,672 L1428,672 L1448,690 L1394,690 Z', { fill: '#E1F5FE' });
    for (const x of [1346, 1460]) { c(car, x, 732, 16, '#263238'); c(car, x, 732, 7, '#B0BEC5'); }
    rect(car, 1360, 712, 80, 10, '#43A047', { rx: 3 });
    for (let i = 0; i < 4; i++) rect(car, 1364 + i * 18, 714, 14, 6, '#C5E1A5', { class: 'charge', style: `animation-delay:${i * 0.4}s` });

    // bike with dynamo
    const dy = P('dynamo');
    const bk = g(dy, { transform: 'translate(530,730)' });
    for (const x of [-34, 34]) { const w = g(bk, { transform: `translate(${x},0)` }); c(w, 0, 0, 24, 'none', { stroke: '#263238', 'stroke-width': 4 }); const sp = g(w, { class: 'propspin' }); for (let a = 0; a < 6; a++) path(sp, 'M0,-22 L0,22', { stroke: '#90A4AE', 'stroke-width': 1.5, transform: `rotate(${a * 30})` }); }
    path(bk, 'M-34,0 L-6,-30 L22,-30 L34,0 M-6,-30 L0,0 L22,-30 M-10,-40 L-2,-40 M22,-30 L26,-46 L36,-48', { stroke: '#E53935', 'stroke-width': 4, fill: 'none', 'stroke-linejoin': 'round' });
    rect(bk, 22, -16, 8, 14, '#90A4AE', { rx: 2 });
    path(bk, 'M38,-44 L48,-44', { stroke: '#FDD835', 'stroke-width': 6 });
    path(bk, 'M50,-44 L96,-60 L96,-28 Z', { fill: '#FFF59D', opacity: 0.6, class: 'glow-on' });
    const rider = g(bk, { transform: 'translate(-6,-40)' });
    path(rider, 'M0,0 L10,-40 M10,-40 L28,-30', { stroke: '#FB8C00', 'stroke-width': 8, 'stroke-linecap': 'round' });
    path(rider, 'M0,0 L6,26', { stroke: '#1565C0', 'stroke-width': 6, 'stroke-linecap': 'round', class: 'pedal' });
    c(rider, 14, -52, 11, '#FFCC80');
    path(rider, 'M2,-56 Q14,-72 26,-56 Z', { fill: '#1E88E5' });
    return {};
  }

  function defs(d) {
    const lg = (id, stops) => { const e = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, d); stops.forEach(([o, col]) => el('stop', { offset: o, 'stop-color': col }, e)); };
    lg('eSky', [[0.4, '#81D4FA'], [1, '#E1F5FE']]);
    lg('eGround', [[0, '#8D6E63'], [1, '#5D4037']]);
  }

  registerThing({
    id: 'electricity', name: 'Electricity & Magnets', emoji: '⚡', color: '#FFCA28', color2: '#F57F17',
    tagline: 'From the power station to your light!',
    bg: 'linear-gradient(#81D4FA, #E1F5FE)',
    labels: { does: '⚙️ How does it work?', who: '🧪 Try this!' },
    viewBox: { x: -40, y: 110, w: 1580, h: 680 },
    phoneZoom: 2,
    noClouds: true,
    project: a => a,
    parts, defs, build
  });
})();
