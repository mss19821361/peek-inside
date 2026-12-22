/* Peek Inside — Machines & Inventions: a yard and workshop */
(function () {
  const { el, g } = ISO;

  const parts = [
    { id: 'lever', emoji: '⚖️', name: 'Lever (Seesaw)', short: 'Lifting with a plank', anchor: [520, 610],
      what: 'A seesaw is a lever: a long bar resting on a pivot, a point it can tip on.',
      does: 'Push down on one end and the other end goes up. The further from the pivot you push, the easier it is to lift something heavy!',
      fact: 'Archimedes, a Greek thinker, said: “Give me a lever long enough and a place to stand, and I will move the world!”',
      who: 'On a seesaw with a grown-up, try sitting further back while they sit near the middle. Can you balance them?',
      hw: [['How can a small child balance a big grown-up on a seesaw?', 'The grown-up sits close to the middle and the child sits right at the end. Distance from the pivot makes up for weight!']],
      tc: [['Dad weighs 3 times as much as you. You sit 3 metres from the middle. Where should Dad sit to balance?', '1 metre from the middle: 3 times the weight at one third of the distance.']] },
    { id: 'pulley', emoji: '🪣', name: 'Pulley', short: 'Pull down to lift up', anchor: [400, 520],
      what: 'This well has a pulley: a wheel with a rope running over it.',
      does: 'Pulling down on the rope lifts the bucket up. It is easier to pull down than to lift, because you can use your own weight!',
      fact: 'With two or more pulleys working together, you can lift something heavy with much less pull, but you have to pull more rope.',
      who: 'Hang a string over a door handle with a toy tied on one end. Pull the other end to lift it. That is a simple pulley!',
      hw: [['Where else are pulleys used?', 'On flagpoles, cranes, lifts, sailing boats and window blinds. Look for a wheel with a rope or cable!']],
      tc: [['With 2 pulleys working together, you pull 2 metres of rope to lift the bucket 1 metre. How much rope to lift it 5 metres?', '10 metres: 2 × 5 = 10.']] },
    { id: 'wheel', emoji: '🛞', name: 'Wheel & Axle', short: 'An ancient invention', anchor: [804, 618],
      what: 'This wheelbarrow uses a wheel and axle: a wheel fixed to a rod that it spins around.',
      does: 'Rolling is much easier than dragging! The wheel carries most of the weight, and you just push.',
      fact: 'The wheel was invented about 5,500 years ago. It was used for making pots before anyone thought of putting it on a cart!',
      who: 'Drag a heavy box across the floor, then put it on a skateboard or toy truck and push. Which is easier?',
      hw: [['Why are wheels round?', 'A round wheel is the same distance from the axle all the way round, so it rolls smoothly without bumping up and down.']],
      tc: [['A cart has 4 wheels and a wheelbarrow has 1. How many wheels on 2 carts and 3 wheelbarrows?', '11 wheels: 4 + 4 + 1 + 1 + 1 = 11.']] },
    { id: 'ramp', emoji: '📐', name: 'Ramp', short: 'The inclined plane', anchor: [636, 592],
      what: 'A ramp is a slope that helps move heavy things up. Scientists call it an inclined plane.',
      does: 'Instead of lifting a box straight up, you push it gently up the slope. It takes less force, but you travel further.',
      fact: 'The ancient Egyptians probably used giant ramps to drag huge stone blocks up when building the pyramids!',
      who: 'Roll a toy car down a book ramp. Make the ramp steeper. Does the car go further?',
      hw: [['Why are wheelchair ramps long and gentle?', 'A gentle slope needs less push. A long ramp makes it easy to roll up, even if it takes a bit longer.']],
      tc: [['A ramp is 6 metres long and rises 1 metre. How long would a ramp be that rises 2 metres with the same slope?', '12 metres: twice as high means twice as long.']] },
    { id: 'wedge', emoji: '🪓', name: 'Wedge', short: 'Splitting things apart', anchor: [920, 630],
      what: 'The axe blade is a wedge: a thick piece that gets thinner to a sharp edge.',
      does: 'When you push a wedge into something, it turns the push sideways and forces the two halves apart.',
      fact: 'A zip is full of tiny wedges! The slider uses them to push the teeth together and to split them apart.',
      who: 'Look closely at a zip as you open and close it. Can you see how the slider pushes the teeth?',
      hw: [['What other wedges do you use every day?', 'Knives, forks, scissors, a doorstop, and even your front teeth are wedges!']],
      tc: [['An axe splits a log into 2 pieces. Then each piece is split again. How many pieces now?', '4 pieces: each of the 2 pieces becomes 2.']] },
    { id: 'screw', emoji: '🌀', name: 'Archimedes’ Screw', short: 'Lifting water by turning', anchor: [216, 640],
      what: 'This tilted tube has a screw shape inside. When it turns, it lifts water up from the river!',
      does: 'A screw is a ramp wrapped round and round a pole. As it turns, each scoop of water slides up the spiral ramp to the top.',
      fact: 'This machine was invented more than 2,000 years ago, and it is still used today to move water and grain!',
      who: 'Look at a screw or a bottle lid closely. Can you see the ramp winding round? Count how many turns it takes to close a jar.',
      hw: [['Why are screws better than nails for holding wood?', 'The spiral ramp grips the wood all the way round, so it cannot easily be pulled straight out.']],
      tc: [['Each turn of the screw lifts 2 cups of water. How many turns for 10 cups?', '5 turns: 2 × 5 = 10.']] },
    { id: 'waterwheel', emoji: '🎡', name: 'Water Wheel', short: 'River power', anchor: [90, 560],
      what: 'The flowing river pushes the paddles of this big wheel and makes it turn.',
      does: 'The turning wheel spins gears inside the mill, which turn heavy millstones to grind wheat into flour for bread.',
      fact: 'People have used water wheels for about 2,000 years! Today, water turbines use the same idea to make electricity.',
      who: 'Hold a toy pinwheel or a plastic wheel under a running tap. Watch the water spin it!',
      hw: [['Why are mills built next to rivers?', 'The river gives free power all day and night, as long as the water keeps flowing.']],
      tc: [['A water wheel has 12 paddles. Half of them are in the water. How many paddles are in the water?', '6 paddles: half of 12 is 6.']] },
    { id: 'windmill', emoji: '🌬️', name: 'Windmill', short: 'Wind power', anchor: [300, 300],
      what: 'A windmill has big sails that the wind pushes round.',
      does: 'Like the water wheel, the turning sails spin gears to grind grain or pump water. The top can turn to face the wind.',
      fact: 'In the Netherlands, windmills pumped water out of the land for hundreds of years, so people could live and farm where the sea used to be!',
      who: 'Make a paper windmill and stand by an open window or a fan. Turn it to face different ways. When does it spin fastest?',
      hw: [['How is a windmill like a modern wind turbine?', 'Both catch the wind with blades that turn. A windmill turns millstones, while a wind turbine turns a generator to make electricity.']],
      tc: [['A windmill has 4 sails. How many sails do 6 windmills have?', '24 sails: 4 × 6 = 24.']] },
    { id: 'crane', emoji: '🏗️', name: 'Crane', short: 'Levers and pulleys together', anchor: [990, 400],
      what: 'A crane lifts heavy loads high into the air to build houses and skyscrapers.',
      does: 'It combines simple machines: the long arm is a lever, and the cable runs over pulleys to the hook. Heavy blocks on the back stop it tipping over.',
      fact: 'The heavy blocks at the back are called a counterweight. Without them, the crane would topple forward when lifting!',
      who: 'Build a crane from building bricks or a cardboard tube and string. Can you lift a toy? What helps it not fall over?',
      hw: [['How do cranes get so tall?', 'Many tower cranes build themselves! They lift new pieces of tower and slide them in underneath, growing taller bit by bit.']],
      tc: [['A crane lifts 3 crates at a time. How many lifts for 12 crates?', '4 lifts: 3 × 4 = 12.']] },
    { id: 'bicycle', emoji: '🚲', name: 'Bicycle', short: 'Gears and a chain', anchor: [1046, 618],
      what: 'A bicycle uses wheels, levers (the pedals), gears and a chain together.',
      does: 'Your pedals turn a big gear at the front. The chain carries the turning to a small gear on the back wheel, so the wheel spins faster than your feet!',
      fact: 'The first bicycle, about 200 years ago, had no pedals at all! Riders pushed along with their feet.',
      who: 'Turn a bike upside down (with a grown-up). Turn the pedals once slowly and count how many times the back wheel goes round.',
      hw: [['Why is it easier to pedal uphill in a low gear?', 'A low gear makes each pedal turn move the wheel less, so you push more gently, though you go slower.']],
      tc: [['The front gear has 30 teeth and the back gear has 10. How many times does the back wheel turn for one pedal turn?', '3 times: 30 ÷ 10 = 3.']] },
    { id: 'gears', emoji: '⚙️', name: 'Gears', short: 'Toothed wheels', anchor: [1220, 430],
      what: 'Gears are wheels with teeth that fit together. When one turns, it turns the next one.',
      does: 'A big gear turning a small gear makes the small one spin faster. A small gear turning a big one makes it slower but stronger. Gears next to each other spin opposite ways!',
      fact: 'There are gears in clocks, cars, bicycles, washing machines, and even on the legs of one little hopping bug, which has tiny gears to keep its back legs in time!',
      who: 'Find a toy with gears, or an old egg whisk with a handle. Turn it slowly and watch which way each gear spins.',
      hw: [['Why do gears have teeth?', 'Teeth lock together so the gears cannot slip, even when the load is heavy.']],
      tc: [['A big gear with 20 teeth turns a small gear with 5 teeth. How many times does the small gear spin when the big one turns once?', '4 times: 20 ÷ 5 = 4.']] },
    { id: 'spring', emoji: '🧸', name: 'Spring', short: 'Storing energy', anchor: [1320, 470],
      what: 'This jack-in-the-box has a coiled spring hidden inside.',
      does: 'When you squash a spring, it stores energy. Let it go, and it jumps back to its shape, releasing the energy with a BOING!',
      fact: 'Springs are hiding in pens, trampolines, mattresses, car wheels, staplers and old wind-up clocks!',
      who: 'Click a pen many times and listen. Take it apart with a grown-up and find the spring!',
      hw: [['Why does a spring go back to its shape?', 'The metal is bendy but strong. When it is pushed or pulled, it wants to spring back to how it was.']],
      tc: [['A spring is 10 centimetres long. Squashed, it is 4 centimetres. How much shorter is it squashed?', '6 centimetres: 10 − 4 = 6.']] },
    { id: 'printer', emoji: '🖨️', name: '3D Printer', short: 'Building in layers', anchor: [1420, 456],
      what: 'This machine is a 3D printer. It can make real objects you can hold, not just pictures on paper!',
      does: 'A hot nozzle squeezes out thin melted plastic, one layer at a time, building the shape up from the bottom like a stack of very thin pancakes.',
      fact: 'Some giant 3D printers have printed whole houses out of concrete!',
      who: 'Build a tower by stacking thin layers of play dough snakes, round and round. That is how a 3D printer builds!',
      hw: [['How does the printer know what to make?', 'Someone designs the shape on a computer first. The computer slices it into hundreds of layers and tells the printer where to move.']],
      tc: [['A printer makes 1 layer every minute. The toy needs 45 layers. How long will it take?', '45 minutes!']] },
    { id: 'steam', emoji: '🚂', name: 'Steam Engine', short: 'The machine that changed the world', anchor: [1526, 470],
      what: 'This little model is a steam engine. It burns fuel to boil water into steam.',
      does: 'The steam pushes a piston back and forth, and a rod turns that pushing into turning. Steam engines powered factories, trains and ships.',
      fact: 'About 250 years ago, James Watt made the steam engine much better. Soon machines were doing work that took many people before!',
      who: 'Watch the lid of a pan of boiling water with a grown-up. Does it rattle? That is steam pushing, just like in an engine!',
      hw: [['Why don’t we use steam engines much any more?', 'They are big, slow to start and make lots of smoke. Electric motors and petrol engines took over. But power stations still use steam to spin turbines!']],
      tc: [['A piston goes back and forth 2 times every second. How many times in 30 seconds?', '60 times: 2 × 30 = 60.']] },
    { id: 'clock', emoji: '🕰️', name: 'Pendulum Clock', short: 'Keeping steady time', anchor: [1190, 604],
      what: 'This tall clock has a pendulum: a weight on a rod that swings back and forth.',
      does: 'Each swing takes exactly the same time. Gears count the swings and move the hands round the clock face.',
      fact: 'A pendulum about 1 metre long takes 1 second for each swing, tick… tock… tick… tock!',
      who: 'Tie a small toy to a string and let it swing. Count how many swings in 10 seconds. Now make the string shorter. Faster or slower?',
      hw: [['Who invented the pendulum clock?', 'Christiaan Huygens, in 1656. Before that, clocks could be wrong by many minutes a day!']],
      tc: [['A clock ticks once every second. How many ticks in 2 minutes?', '120 ticks: 60 + 60 = 120.']] },
    { id: 'press', emoji: '📖', name: 'Printing Press', short: 'Books for everyone', anchor: [1296, 626],
      what: 'This is an old printing press, invented by Johannes Gutenberg almost 600 years ago.',
      does: 'Metal letters were arranged into words, covered with ink, then a big screw pressed paper hard onto them. One page could be printed again and again!',
      fact: 'Before the printing press, every book had to be copied out by hand, which could take months. Soon books became cheap enough for many people to read!',
      who: 'Carve a letter into half a potato (with a grown-up), dip it in paint and print it. Remember: the letter must be carved backwards!',
      hw: [['Why must the letters be backwards?', 'The letters are flipped when pressed onto paper, like a mirror. So a backwards letter prints the right way round!']],
      tc: [['A press prints 4 pages every minute. How many pages in 10 minutes?', '40 pages: 4 × 10 = 40.']] },
    { id: 'robot', emoji: '🦾', name: 'Robot Arm', short: 'A tireless helper', anchor: [1538, 610],
      what: 'This robot arm can lift, turn, weld and paint, over and over again without getting tired.',
      does: 'A computer tells motors in each joint how far to turn. Robot arms build cars in factories, pack boxes and even help doctors.',
      fact: 'The word “robot” comes from a play written over 100 years ago. It comes from a Czech word that means hard work!',
      who: 'Play “robot”: one person gives exact instructions (“turn left, take 2 steps”) and the other must follow them exactly!',
      hw: [['Can robots think for themselves?', 'Most robots just follow instructions very exactly. People write the programs that tell them what to do.']],
      tc: [['A robot puts 6 bottle caps on every minute. How many in 5 minutes?', '30 caps: 6 × 5 = 30.']] },
    { id: 'inventor', emoji: '💡', name: 'Inventor', short: 'Ideas that change the world', anchor: [1410, 600],
      what: 'This young inventor is drawing a new idea. Every machine in this picture started as somebody’s idea!',
      does: 'Inventors notice a problem, imagine a solution, build a model, test it, and improve it again and again.',
      fact: 'Some inventions were happy accidents! The microwave oven was invented when a scientist noticed a chocolate bar melting in his pocket next to a machine.',
      who: 'Think of a problem at home, like a sock that always gets lost. Draw an invention to fix it, and label its parts!',
      hw: [['Do inventors get it right the first time?', 'Hardly ever! Most inventions fail many times before they work. Each mistake teaches the inventor something.']],
      tc: [['An inventor builds a model, tests it, fixes it, and repeats. If each try takes 2 days and it works on the 4th try, how many days?', '8 days: 2 × 4 = 8.']] }
  ];

  const path = (par, d, a) => el('path', Object.assign({ d }, a || {}), par);
  const c = (par, cx, cy, r, fill, a) => el('circle', Object.assign({ cx, cy, r, fill }, a || {}), par);
  const ell = (par, cx, cy, rx, ry, fill, a) => el('ellipse', Object.assign({ cx, cy, rx, ry, fill }, a || {}), par);
  const rect = (par, x, y, w, h, fill, a) => el('rect', Object.assign({ x, y, width: w, height: h, fill }, a || {}), par);
  const GROUND = 720;
  function gear(par, x, y, r, teeth, col, cls) {
    const o = g(par, { transform: `translate(${x},${y})` });
    const s = g(o, cls ? { class: cls } : {});
    for (let i = 0; i < teeth; i++) rect(s, -r * 0.14, -r - 6, r * 0.28, 10, col, { transform: `rotate(${i * 360 / teeth})` });
    c(s, 0, 0, r, col); c(s, 0, 0, r * 0.35, '#FFF8E1');
    for (let i = 0; i < 4; i++) rect(s, -2, -r * 0.8, 4, r * 0.45, '#FFF8E1', { transform: `rotate(${i * 90})`, opacity: 0.6 });
    return o;
  }
  function person(par, x, y, shirt, s) {
    const p = g(par, { transform: `translate(${x},${y}) scale(${s || 1})` });
    path(p, 'M-6,0 L-4,-26 M6,0 L4,-26', { stroke: '#37474F', 'stroke-width': 7, 'stroke-linecap': 'round' });
    rect(p, -12, -54, 24, 30, shirt, { rx: 8 });
    c(p, 0, -64, 10, '#FFCC80');
    return p;
  }

  function build(world) {
    const P = id => g(world, id ? { 'data-part': id } : {});
    rect(world, -400, -900, 2400, 1700, 'url(#mSky)');
    c(world, 640, 110, 36, '#FFE082');
    path(world, 'M120,560 C200,420 340,380 460,520 L460,720 L120,720 Z', { fill: '#9CCC65' });
    rect(world, -400, GROUND, 2400, 1200, 'url(#mGround)');
    path(world, `M-400,${GROUND} L2000,${GROUND}`, { stroke: '#7CB342', 'stroke-width': 10 });

    // river
    const riv = g(world);
    path(riv, `M-400,${GROUND - 6} L200,${GROUND - 6} L210,${GROUND + 60} L-400,${GROUND + 60} Z`, { fill: '#29B6F6' });
    path(riv, `M-300,${GROUND + 10} l60,0 M-140,${GROUND + 26} l70,0 M60,${GROUND + 14} l60,0`, { stroke: '#B3E5FC', 'stroke-width': 3, 'stroke-dasharray': '14 12', class: 'stream' });

    // water wheel + mill
    const ww = P('waterwheel');
    rect(ww, -30, 540, 70, 180, '#BCAAA4', { stroke: '#8D6E63', 'stroke-width': 3 });
    path(ww, 'M-40,540 L5,500 L50,540 Z', { fill: '#8D6E63' });
    rect(ww, -10, 600, 22, 30, '#5D4037');
    const wh = g(ww, { transform: 'translate(90,660)' });
    const whs = g(wh, { class: 'wheelspin' });
    c(whs, 0, 0, 58, 'none', { stroke: '#6D4C41', 'stroke-width': 8 });
    for (let i = 0; i < 12; i++) { rect(whs, -3, -58, 6, 58, '#8D6E63', { transform: `rotate(${i * 30})` }); rect(whs, -10, -72, 20, 16, '#A1887F', { transform: `rotate(${i * 30})` }); }
    c(wh, 0, 0, 10, '#5D4037');

    // Archimedes screw
    const sc = P('screw');
    const sg = g(sc, { transform: 'translate(150,726) rotate(-35)' });
    rect(sg, 0, -16, 150, 32, '#B3E5FC', { opacity: 0.55, stroke: '#78909C', 'stroke-width': 3, rx: 6 });
    const hel = g(sg, { class: 'screwturn' });
    for (let x = 0; x < 150; x += 16) path(hel, `M${x},-14 Q${x + 8},0 ${x + 16},14`, { stroke: '#8D6E63', 'stroke-width': 4, fill: 'none' });
    for (let x = 10; x < 140; x += 32) ell(sg, x, 8, 6, 3, '#29B6F6', { class: 'waterup', style: `animation-delay:${x / 60}s` });
    path(sg, 'M150,0 L172,0', { stroke: '#5D4037', 'stroke-width': 6 });
    path(sc, 'M276,640 L300,644 L300,700 L270,700 Z', { fill: '#8D6E63' });
    path(sc, 'M276,644 q10,10 6,28', { stroke: '#29B6F6', 'stroke-width': 4, fill: 'none', class: 'stream' });

    // windmill on the hill
    const wm = P('windmill');
    path(wm, 'M276,520 L284,330 L316,330 L324,520 Z', { fill: '#ECEFF1', stroke: '#B0BEC5', 'stroke-width': 3 });
    path(wm, 'M276,334 L300,300 L324,334 Z', { fill: '#8D6E63' });
    rect(wm, 292, 480, 16, 40, '#8D6E63');
    const sails = g(wm, { transform: 'translate(300,316)' });
    const ss = g(sails, { class: 'sailspin' });
    for (let i = 0; i < 4; i++) { const sl = g(ss, { transform: `rotate(${i * 90})` }); rect(sl, -3, -100, 6, 100, '#8D6E63'); rect(sl, 3, -96, 20, 72, '#FFF8E1', { stroke: '#BCAAA4', 'stroke-width': 1.5 }); for (let y = -90; y < -24; y += 12) path(sl, `M3,${y} l20,0`, { stroke: '#BCAAA4', 'stroke-width': 1 }); }
    c(sails, 0, 0, 8, '#5D4037');

    // well with pulley
    const pu = P('pulley');
    ell(pu, 400, 690, 40, 12, '#8D6E63');
    rect(pu, 360, 650, 80, 40, '#A1887F', { stroke: '#6D4C41', 'stroke-width': 2 });
    for (const x of [372, 392, 412, 430]) path(pu, `M${x},652 l0,36`, { stroke: '#8D6E63', 'stroke-width': 1.5 });
    path(pu, 'M366,650 L366,540 M434,650 L434,540 M356,540 L444,540', { stroke: '#6D4C41', 'stroke-width': 6 });
    path(pu, 'M350,544 L400,512 L450,544 Z', { fill: '#C62828' });
    const pw = g(pu, { transform: 'translate(400,556)' });
    const pws = g(pw, { class: 'wheelspin' });
    c(pws, 0, 0, 12, '#90A4AE', { stroke: '#607D8B', 'stroke-width': 3 }); path(pws, 'M-10,0 L10,0 M0,-10 L0,10', { stroke: '#607D8B', 'stroke-width': 2 });
    const bk = g(pu, { class: 'bucket' });
    path(bk, 'M388,556 L388,620', { stroke: '#8D6E63', 'stroke-width': 2 });
    path(bk, 'M378,620 L398,620 L395,640 L381,640 Z', { fill: '#78909C' });
    path(pu, 'M412,556 L412,640 L426,660', { stroke: '#8D6E63', 'stroke-width': 2, fill: 'none' });

    // seesaw lever
    const lv = P('lever');
    path(lv, `M500,${GROUND} L520,680 L540,${GROUND} Z`, { fill: '#E53935' });
    const plank = g(lv, { class: 'seesaw' });
    rect(plank, 440, 674, 160, 10, '#FFB300', { rx: 4 });
    person(plank, 458, 674, '#1E88E5', 0.8);
    person(plank, 584, 674, '#AB47BC', 0.7);

    // ramp with box
    const rp = P('ramp');
    path(rp, `M600,${GROUND} L716,${GROUND} L716,640 Z`, { fill: '#BCAAA4', stroke: '#8D6E63', 'stroke-width': 3 });
    const bx = g(rp, { class: 'rampbox' });
    rect(bx, 0, -22, 26, 22, '#D7A86E', { stroke: '#8D6E63', 'stroke-width': 2, transform: 'translate(640,694) rotate(-34.6)' });
    rect(rp, 716, 600, 40, 120, '#90A4AE');

    // wheelbarrow
    const wb = P('wheel'); wb.setAttribute('transform', 'translate(40,0)');
    path(wb, 'M740,670 L800,670 L790,694 L746,694 Z', { fill: '#43A047' });
    path(wb, 'M800,680 L830,690 M790,694 L796,716', { stroke: '#5D4037', 'stroke-width': 4 });
    const wbw = g(wb, { transform: 'translate(752,704)' });
    const wbs = g(wbw, { class: 'wheelspin' });
    c(wbs, 0, 0, 14, '#263238'); path(wbs, 'M-10,0 L10,0 M0,-10 L0,10', { stroke: '#B0BEC5', 'stroke-width': 2 });
    for (const [x, y] of [[756, 664], [772, 662], [788, 666]]) c(wb, x, y, 7, '#8D6E63');

    // wedge: axe in a log
    const wd = P('wedge'); wd.setAttribute('transform', 'translate(64,0)');
    ell(wd, 856, 700, 30, 10, '#A1887F');
    rect(wd, 826, 680, 60, 20, '#8D6E63');
    ell(wd, 856, 680, 30, 10, '#D7B98E', { stroke: '#8D6E63', 'stroke-width': 2 });
    for (let r = 4; r < 24; r += 6) ell(wd, 856, 680, r, r / 3, 'none', { stroke: '#BCAAA4', 'stroke-width': 1 });
    path(wd, 'M856,676 L868,620', { stroke: '#6D4C41', 'stroke-width': 6, 'stroke-linecap': 'round' });
    path(wd, 'M848,684 L856,666 L872,672 L862,690 Z', { fill: '#B0BEC5', stroke: '#78909C' });
    path(wd, 'M856,672 L850,690', { stroke: '#5D4037', 'stroke-width': 1.5 });

    // bicycle
    const bi = P('bicycle'); bi.setAttribute('transform', 'translate(84,0)');
    const bike = g(bi, { transform: `translate(962,${GROUND - 26})` });
    for (const x of [-36, 36]) { const w = g(bike, { transform: `translate(${x},0)` }); c(w, 0, 0, 24, 'none', { stroke: '#263238', 'stroke-width': 4 }); const sp = g(w, { class: 'wheelspin' }); for (let a = 0; a < 6; a++) path(sp, 'M0,-22 L0,22', { stroke: '#90A4AE', 'stroke-width': 1.5, transform: `rotate(${a * 30})` }); }
    path(bike, 'M-36,0 L-6,-30 L24,-30 L36,0 M-6,-30 L0,0 L24,-30 M-10,-40 L-2,-40 M-4,-40 L-6,-30 M24,-30 L28,-46 L38,-48', { stroke: '#1E88E5', 'stroke-width': 4, fill: 'none', 'stroke-linejoin': 'round' });
    const crank = g(bike, { transform: 'translate(0,0)' });
    const cs = g(crank, { class: 'wheelspin' });
    c(cs, 0, 0, 9, '#FFB300', { stroke: '#F57F17', 'stroke-width': 2 });
    path(cs, 'M0,0 L0,14', { stroke: '#455A64', 'stroke-width': 3 });
    path(bike, 'M0,-9 L-36,-5 M0,9 L-36,5', { stroke: '#455A64', 'stroke-width': 1.5, 'stroke-dasharray': '2 2' });
    c(bike, -36, 0, 5, '#FFB300');

    const W2 = g(world, { transform: 'translate(90,0)' });
    const P2 = id => g(W2, { 'data-part': id });
    // crane
    const cr = P2('crane');
    path(cr, `M1010,${GROUND} L1010,240 M1040,${GROUND} L1040,240`, { stroke: '#FDD835', 'stroke-width': 6 });
    for (let y = GROUND; y > 260; y -= 30) path(cr, `M1010,${y} L1040,${y - 30} M1040,${y} L1010,${y - 30}`, { stroke: '#FBC02D', 'stroke-width': 2.5 });
    path(cr, 'M850,250 L1120,250 M850,250 L1025,210 L1120,250', { stroke: '#FDD835', 'stroke-width': 6, fill: 'none' });
    rect(cr, 1080, 252, 40, 34, '#78909C');
    rect(cr, 1004, 220, 42, 30, '#FFF59D', { stroke: '#F9A825', 'stroke-width': 2 });
    const hook = g(cr, { class: 'hookmove' });
    path(hook, 'M900,250 L900,380', { stroke: '#455A64', 'stroke-width': 2 });
    c(hook, 900, 252, 6, '#455A64');
    path(hook, 'M900,380 q-8,10 0,16 q6,0 6,-6', { stroke: '#455A64', 'stroke-width': 3, fill: 'none' });
    path(hook, 'M900,390 L876,404 M900,390 L924,404', { stroke: '#455A64', 'stroke-width': 1.5 });
    rect(hook, 870, 404, 60, 40, '#FF7043', { stroke: '#BF360C', 'stroke-width': 2 });
    path(hook, 'M870,404 L930,444 M930,404 L870,444', { stroke: '#BF360C', 'stroke-width': 1.5 });

    // workshop
    const ws = g(W2);
    path(ws, 'M1050,380 L1290,280 L1530,380 Z', { fill: '#8D6E63' });
    rect(ws, 1060, 380, 460, GROUND - 380, '#FFF3E0', { stroke: '#6D4C41', 'stroke-width': 8 });
    path(ws, 'M1064,550 L1516,550', { stroke: '#6D4C41', 'stroke-width': 10 });
    rect(ws, 1064, 384, 452, 162, '#FFF8E1');
    rect(ws, 1170, 516, 340, 10, '#A1887F');
    for (const x of [1180, 1500]) rect(ws, x, 526, 6, 22, '#8D6E63');
    rect(ws, 1064, 704, 452, 12, '#A1887F');

    // gears on the wall
    const ge = P2('gears');
    gear(ge, 1120, 470, 30, 12, '#FFB300', 'gearcw');
    gear(ge, 1170, 430, 16, 7, '#26A69A', 'gearccw');
    const hd = g(ge, { class: 'crank' });
    path(hd, 'M1120,470 L1100,500', { stroke: '#6D4C41', 'stroke-width': 4 });

    // spring jack-in-the-box
    const sp = P2('spring');
    rect(sp, 1210, 488, 40, 28, '#E53935', { stroke: '#B71C1C', 'stroke-width': 2 });
    path(sp, 'M1210,488 L1196,470', { stroke: '#B71C1C', 'stroke-width': 3 });
    const jack = g(sp, { class: 'boing' });
    path(jack, 'M1230,488 l-8,-5 l16,-5 l-16,-5 l16,-5 l-8,-5', { stroke: '#78909C', 'stroke-width': 2.5, fill: 'none' });
    c(jack, 1230, 452, 10, '#FFCC80');
    path(jack, 'M1220,446 L1230,430 L1240,446 Z', { fill: '#1E88E5' }); c(jack, 1230, 430, 3, '#FDD835');
    c(jack, 1226, 452, 1.6, '#212121'); c(jack, 1234, 452, 1.6, '#212121');

    // 3D printer
    const pr = P2('printer');
    rect(pr, 1290, 446, 76, 70, 'none', { stroke: '#455A64', 'stroke-width': 4 });
    rect(pr, 1296, 508, 64, 6, '#90A4AE');
    const head = g(pr, { class: 'printhead' });
    path(head, 'M1290,460 L1366,460', { stroke: '#78909C', 'stroke-width': 3 });
    rect(head, 1318, 456, 16, 14, '#FF7043');
    path(head, 'M1326,470 L1326,476', { stroke: '#FF7043', 'stroke-width': 2 });
    for (let i = 0; i < 6; i++) rect(pr, 1312 + i * 1.5, 502 - i * 5, 30 - i * 3, 5, i % 2 ? '#4FC3F7' : '#29B6F6');

    // steam engine model
    const st = P2('steam');
    rect(st, 1390, 484, 50, 28, '#8D6E63', { rx: 4 });
    rect(st, 1400, 470, 30, 18, '#B87333', { rx: 8 });
    rect(st, 1424, 452, 8, 20, '#455A64');
    for (const [y, d] of [[440, 0], [420, 0.7]]) c(st, 1428, y, 7, '#ECEFF1', { class: 'billow', style: `animation-delay:${d}s` });
    const fwh = g(st, { transform: 'translate(1462,494)' });
    const fws = g(fwh, { class: 'wheelspin' });
    c(fws, 0, 0, 16, 'none', { stroke: '#455A64', 'stroke-width': 4 });
    path(fws, 'M-14,0 L14,0 M0,-14 L0,14', { stroke: '#455A64', 'stroke-width': 2 });
    const pst = g(st, { class: 'piston' });
    path(pst, 'M1440,494 L1458,494', { stroke: '#90A4AE', 'stroke-width': 4 });

    // pendulum clock
    const cl = P2('clock');
    rect(cl, 1080, 564, 44, 140, '#6D4C41', { rx: 6 });
    c(cl, 1102, 590, 17, '#FFF8E1', { stroke: '#B8860B', 'stroke-width': 3 });
    path(cl, 'M1102,590 L1102,578 M1102,590 L1110,594', { stroke: '#212121', 'stroke-width': 2 });
    rect(cl, 1088, 612, 28, 84, '#3E2723');
    const pend = g(cl, { class: 'pendulum' });
    path(pend, 'M1102,614 L1102,676', { stroke: '#FFD54F', 'stroke-width': 2 });
    c(pend, 1102, 680, 8, '#FFD54F');

    // printing press
    const ps = P2('press');
    path(ps, 'M1170,704 L1170,610 M1240,704 L1240,610 M1160,610 L1250,610', { stroke: '#5D4037', 'stroke-width': 8 });
    for (let y = 616; y < 646; y += 6) path(ps, `M1196,${y} l18,4`, { stroke: '#90A4AE', 'stroke-width': 3 });
    const ham = g(ps, { class: 'pressdown' });
    rect(ham, 1182, 646, 46, 10, '#795548');
    rect(ps, 1176, 676, 58, 8, '#8D6E63');
    rect(ps, 1186, 668, 38, 8, '#FFFFFF', { stroke: '#BDBDBD' });
    for (let i = 0; i < 4; i++) path(ps, `M1190,${670 + i * 1.5} l28,0`, { stroke: '#212121', 'stroke-width': 0.8 });
    path(ps, 'M1236,620 L1270,600', { stroke: '#6D4C41', 'stroke-width': 5, 'stroke-linecap': 'round' });

    // inventor kid at desk
    const inv = P2('inventor');
    rect(inv, 1290, 660, 80, 8, '#A1887F');
    for (const x of [1296, 1362]) rect(inv, x, 668, 6, 36, '#8D6E63');
    rect(inv, 1306, 650, 40, 10, '#FFFFFF', { transform: 'rotate(-6 1326 655)' });
    path(inv, 'M1312,654 l10,-2 l6,4 l10,-4', { stroke: '#1E88E5', 'stroke-width': 1.5, fill: 'none' });
    const kid = person(inv, 1286, 704, '#FF7043', 0.9);
    path(kid, 'M10,-46 L30,-52', { stroke: '#FFCC80', 'stroke-width': 5, 'stroke-linecap': 'round', class: 'scribble' });
    path(kid, 'M-11,-70 Q0,-84 11,-70 Z', { fill: '#5D4037' });
    const idea = g(inv, { class: 'ideapop' });
    c(idea, 1300, 594, 12, '#FFEB3B', { stroke: '#F9A825', 'stroke-width': 2 });
    rect(idea, 1295, 604, 10, 7, '#90A4AE');
    for (const a of [-60, -20, 20, 60]) path(idea, 'M0,-18 L0,-26', { stroke: '#FDD835', 'stroke-width': 3, 'stroke-linecap': 'round', transform: `translate(1300,594) rotate(${a})` });

    // robot arm
    const ro = P2('robot');
    rect(ro, 1420, 690, 50, 14, '#455A64', { rx: 3 });
    const arm = g(ro, { class: 'robotarm' });
    path(arm, 'M1445,690 L1430,640 L1470,612', { stroke: '#FF9800', 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    c(arm, 1430, 640, 8, '#455A64'); c(arm, 1445, 690, 8, '#455A64');
    path(arm, 'M1470,612 l12,-8 M1470,612 l14,4', { stroke: '#455A64', 'stroke-width': 4, 'stroke-linecap': 'round' });
    rect(ro, 1480, 660, 30, 30, '#D7A86E', { stroke: '#8D6E63', 'stroke-width': 2 });
    return {};
  }

  function defs(d) {
    const lg = (id, stops) => { const e = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, d); stops.forEach(([o, col]) => el('stop', { offset: o, 'stop-color': col }, e)); };
    lg('mSky', [[0.5, '#81D4FA'], [1, '#E1F5FE']]);
    lg('mGround', [[0, '#A1887F'], [1, '#6D4C41']]);
  }

  registerThing({
    id: 'machines', name: 'Machines & Inventions', emoji: '⚙️', color: '#FF7043', color2: '#BF360C',
    tagline: 'Levers, gears and clever ideas!',
    bg: 'linear-gradient(#81D4FA, #E1F5FE)',
    labels: { does: '⚙️ How does it work?', who: '🧪 Try this!' },
    viewBox: { x: -60, y: 180, w: 1690, h: 600 },
    phoneZoom: 2.2,
    noClouds: true,
    project: a => a,
    parts, defs, build
  });
})();
