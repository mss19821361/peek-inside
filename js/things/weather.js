/* Peek Inside — Weather & the water cycle */
(function () {
  const { el, g } = ISO;

  const parts = [
    { id: 'sun', emoji: '☀️', name: 'The Sun', short: 'The engine of all weather', anchor: [170, 112],
      what: 'The Sun warms our planet, but not evenly. Some places, like the sea and the land, warm up faster than others.',
      does: 'Warm air rises and cool air rushes in to take its place. That moving air is wind! The Sun also warms the sea, which starts the water cycle.',
      fact: 'All our weather happens in the lowest layer of air around the Earth, which is only about 10 to 15 kilometres thick!',
      who: 'Put one ice cube in the sunshine and one in the shade. Which melts first? Time them!',
      hw: [['Why is it colder in winter even though the Sun still shines?', 'In winter the Sun stays low in the sky, so its light hits the ground at a slant and spreads out thinly. The days are shorter too.']],
      tc: [['The temperature was 12 degrees in the morning and 19 degrees in the afternoon. How many degrees warmer did it get?', '7 degrees warmer: 19 − 12 = 7.']] },
    { id: 'evaporation', emoji: '🫧', name: 'Evaporation', short: 'Water rising into the sky', anchor: [250, 478],
      what: 'When the Sun warms the sea, some water turns into an invisible gas called water vapour and floats up into the air. Watch the drops rise!',
      does: 'This is the first step of the water cycle, the never-ending journey of water around our planet:',
      steps: [['☀️', 'Sun warms the sea'], ['🫧', 'Water rises as vapour'], ['☁️', 'Vapour cools into clouds'], ['🌧️', 'Rain and snow fall'], ['🏞️', 'Rivers flow downhill'], ['🌊', 'Back to the sea!']],
      fact: 'The same water has been going round and round for billions of years. The water in your glass might once have been drunk by a dinosaur!',
      who: 'Put the same amount of water in two saucers, one in the sun and one in the shade. Which one dries up first?',
      hw: [['Where does a puddle go when it dries up?', 'It does not disappear! The water evaporates into the air as invisible vapour, and one day it will fall again as rain.']],
      tc: [['The water cycle has 6 steps. If you are on step 4 (rain falling), how many steps until you are back at the sea?', '2 more steps: rivers, then the sea!']] },
    { id: 'clouds', emoji: '☁️', name: 'Clouds', short: 'Floating drops of water', anchor: [520, 248],
      what: 'Clouds are made of billions of tiny drops of water or bits of ice, so small and light that they float in the air.',
      does: 'As water vapour rises, it cools down high in the sky and turns back into tiny drops around specks of dust. Lots of drops together make a cloud.',
      fact: 'A big fluffy cloud can weigh as much as 100 elephants, but its drops are so spread out that it still floats!',
      who: 'Lie on the grass and watch the clouds. What shapes can you see? Watch how fast they move.',
      hw: [['Why are some clouds white and others dark grey?', 'Thin clouds let lots of sunlight through, so they look white. Thick clouds full of big drops block the light, so they look dark, and rain is often on the way!']],
      tc: [['On Monday you counted 3 clouds, on Tuesday 8, and on Wednesday 5. Which day was the cloudiest? How many clouds altogether?', 'Tuesday was the cloudiest. Altogether 16 clouds: 3 + 8 + 5 = 16.']] },
    { id: 'rain', emoji: '🌧️', name: 'Rain', short: 'Water falling from clouds', anchor: [1010, 330],
      what: 'Rain is water falling from the clouds. Here, the clouds have bumped into the mountain and have to rise and cool down.',
      does: 'Inside a cloud, tiny drops crash together and join up. When they get too big and heavy to float, they fall as rain.',
      fact: 'Raindrops are not shaped like teardrops! Small ones are round, and big ones are flat underneath, like the top of a burger bun.',
      who: 'Make a rain gauge: put a straight-sided jar outside with a ruler next to it. Measure the rain every day for a week!',
      hw: [['Why does it rain more on mountains?', 'Wind pushes the clouds up the mountain side. As they rise, they cool down, the drops grow bigger, and down comes the rain!']],
      tc: [['Your rain gauge caught 2 centimetres on Monday, 0 on Tuesday and 3 on Wednesday. How much rain in total?', '5 centimetres: 2 + 0 + 3 = 5.']] },
    { id: 'snow', emoji: '❄️', name: 'Snow', short: 'Frozen crystals', anchor: [1210, 238],
      what: 'High on the mountain it is so cold that the water in the clouds freezes into ice crystals, which fall as snowflakes.',
      does: 'The snow piles up on the mountain top. In spring it melts, and the water trickles down into the rivers.',
      fact: 'Every snowflake has six arms! And they grow in so many different ways that almost no two are exactly the same.',
      who: 'Catch snowflakes on a dark glove or cloth and look at them with a magnifying glass. Count their arms!',
      hw: [['Why is there snow on top of the mountain but not at the bottom?', 'The higher you go, the colder the air gets. The top of the mountain is cold enough for snow, while the bottom gets rain.']],
      tc: [['Each snowflake has 6 arms. How many arms do 3 snowflakes have?', '18 arms: 6 + 6 + 6 = 18.']] },
    { id: 'hail', emoji: '🧊', name: 'Hail', short: 'Balls of ice from storms', anchor: [1330, 330],
      what: 'Hail is balls of ice that fall from big thunderstorm clouds.',
      does: 'Strong winds inside the storm cloud toss ice up and down again and again. Each time, a new layer of ice freezes on, like the layers of an onion, until it is too heavy and falls.',
      fact: 'The biggest hailstone ever found fell in the USA in 2010. It was 20 centimetres across, as big as a volleyball!',
      who: 'With a grown-up, freeze a little water in a cup, then add a bit more water with a drop of food colouring and freeze again. Do it 3 times to make a layered “hailstone”!',
      hw: [['How can ice fall in summer?', 'Even in summer, it is freezing cold high up inside a big storm cloud. The hail forms up there, and falls before it can melt.']],
      tc: [['A hailstone gets 1 new layer each time it goes up and down. It went up and down 5 times. How many layers?', '5 layers, one for every trip!']] },
    { id: 'lightning', emoji: '⚡', name: 'Thunder & Lightning', short: 'A giant spark in the sky', anchor: [1390, 168],
      what: 'Lightning is a giant electric spark that jumps inside a storm cloud, between clouds, or down to the ground.',
      does: 'Lightning heats the air so suddenly that it bursts outwards with a huge BOOM. That sound is thunder!',
      fact: 'Lightning is about five times hotter than the surface of the Sun! And it can strike the same place twice: some tall buildings get hit many times every year.',
      who: 'Count the seconds between the flash and the thunder. Divide by 3 to find how many kilometres away the storm is. If it is close, stay indoors!',
      hw: [['Why do we see lightning before we hear thunder?', 'Light travels incredibly fast, almost instantly. Sound is much slower, so the thunder arrives a few seconds later.']],
      tc: [['You count 9 seconds between the flash and the boom. Using the “divide by 3” trick, how far away is the storm?', '3 kilometres: 9 ÷ 3 = 3, because 3 + 3 + 3 = 9.']] },
    { id: 'rainbow', emoji: '🌈', name: 'Rainbow', short: 'Sunlight split into colours', anchor: [760, 352],
      what: 'A rainbow appears when the Sun shines on raindrops while it is still raining somewhere else.',
      does: 'Sunlight looks white, but it is really made of all the colours mixed together. Raindrops bend the light and split it into its colours.',
      fact: 'From an aeroplane, you can sometimes see a rainbow as a complete circle!',
      who: 'With your back to the Sun, spray a fine mist from a garden hose. Can you make your own rainbow?',
      hw: [['Why do you only see a rainbow with the Sun behind you?', 'The raindrops bounce the coloured light back towards the Sun. So you have to stand between the Sun and the rain to see it.']],
      tc: [['Rainbow colours: red, orange, yellow, green, blue, indigo, violet. How many colours? Which is in the middle?', '7 colours, and green is in the middle, with 3 on each side!']] },
    { id: 'wind', emoji: '🌬️', name: 'Wind', short: 'Air on the move', anchor: [932, 470],
      what: 'Wind is air moving from one place to another. You cannot see it, but you can feel it and see what it moves.',
      does: 'Warm air rises and cooler air rushes in underneath. The wind turbines on the hill catch the wind with their long blades and turn it into electricity.',
      fact: 'The fastest wind gust ever measured was 408 kilometres per hour, on an island in Australia during a cyclone. That is faster than a racing car!',
      who: 'Make a pinwheel from a square of paper and a pencil with a pin. Watch how fast it spins in different winds!',
      hw: [['Why do wind turbines have such long blades?', 'Longer blades catch more wind, like bigger hands, so they can make more electricity.']],
      tc: [['Each wind turbine has 3 blades. How many blades do the 2 turbines in the picture have?', '6 blades: 3 + 3 = 6.']] },
    { id: 'river', emoji: '🏞️', name: 'River', short: 'Water flowing home', anchor: [760, 610],
      what: 'Rain and melted snow collect into streams that join together to make a river, flowing all the way back to the sea.',
      does: 'Water always flows downhill. Over thousands of years, rivers carve out valleys and carry sand and stones to the sea.',
      fact: 'The Amazon River in South America carries more water than any other river on Earth. It is so wide that in places you cannot see the other side!',
      who: 'Build a pile of sand outside and slowly pour water on top. Watch little rivers form and find their way down!',
      hw: [['Why do rivers bend and wiggle?', 'The water pushes harder on the outside of each bend, slowly wearing the bank away, so the bends grow bigger and loopier over time.']],
      tc: [['A river is joined by 3 streams on the left and 4 streams on the right. How many streams join it?', '7 streams: 3 + 4 = 7.']] },
    { id: 'sea', emoji: '🌊', name: 'The Sea', short: 'Where the water cycle starts', anchor: [200, 712],
      what: 'The seas and oceans cover most of our planet. They hold almost all of Earth’s water.',
      does: 'The sea soaks up heat from the Sun and gives it back slowly, so places near the sea are often milder. On sunny days, a cool sea breeze blows onto the beach.',
      fact: 'About 7 out of every 10 parts of the Earth’s surface are covered by ocean!',
      who: 'Put the same amount of water and sand in two cups in the sun. After an hour, feel which got warmer. The sand warms faster, like land!',
      hw: [['Why is the sea salty but rain is not?', 'When water evaporates, the salt stays behind in the sea. Only fresh water rises into the clouds.']],
      tc: [['If the Earth were split into 10 equal parts and 7 were ocean, how many parts would be land?', '3 parts: 10 − 7 = 3.']] },
    { id: 'fog', emoji: '🌫️', name: 'Fog', short: 'A cloud on the ground', anchor: [650, 590],
      what: 'Fog is a cloud that sits right down on the ground, so you can walk through it!',
      does: 'On cool, still nights, the air near the ground cools down and its water vapour turns into tiny floating drops. Fog often forms in valleys and near rivers.',
      fact: 'In some very dry places, people put up big nets to catch fog. The drops collect on the nets and drip down to give drinking water!',
      who: 'Breathe onto a cold window or mirror. The misty patch is like a tiny bit of fog!',
      hw: [['Why does fog disappear in the morning?', 'The Sun warms the air, and the tiny drops turn back into invisible water vapour.']],
      tc: [['Fog came at 5 o’clock in the morning and cleared at 9 o’clock. How many hours did it last?', '4 hours: 6, 7, 8, 9.']] },
    { id: 'tornado', emoji: '🌪️', name: 'Tornado', short: 'A spinning column of wind', anchor: [1452, 420],
      what: 'A tornado is a spinning column of air that reaches down from a thunderstorm cloud to the ground.',
      does: 'Its winds spin incredibly fast and can lift cars and damage houses. Scientists watch storms closely to warn people in time.',
      fact: 'The USA has more tornadoes than any other country, more than a thousand every year!',
      who: 'Make a tornado in a jar: fill a jar with water, add a drop of washing-up liquid, close it tightly and swirl it round and round. Watch the twister!',
      hw: [['What should you do if there is a tornado warning?', 'Go inside to the lowest room without windows, like a basement or an inside bathroom, and stay there until it is safe.']],
      tc: [['A tornado spins round 4 times every second. How many spins in 3 seconds?', '12 spins: 4 + 4 + 4 = 12.']] },
    { id: 'station', emoji: '🌡️', name: 'Weather Station', short: 'Measuring the weather', anchor: [560, 596],
      what: 'A weather station has instruments that measure the weather every day.',
      does: 'The white box keeps a thermometer in the shade to measure temperature. The jar collects rain, and the spinning cups measure how fast the wind blows.',
      fact: 'The hottest air temperature ever measured was 56.7 degrees in Death Valley, USA. The coldest was minus 89 degrees in Antarctica!',
      who: 'Make a wind vane: push a pin through a straw into a pencil eraser, and tape a paper arrow and tail onto the straw. Which way does the wind blow?',
      hw: [['Why is the thermometer kept in a white box?', 'If the Sun shone straight on it, it would heat up and show the wrong temperature. The white box keeps it in the shade but lets the air in.']],
      tc: [['The thermometer said 8 degrees on Monday and 3 degrees on Tuesday. How much colder was Tuesday?', '5 degrees colder: 8 − 3 = 5.']] },
    { id: 'balloon', emoji: '🎈', name: 'Weather Balloon', short: 'Measuring high up', anchor: [720, 178],
      what: 'A weather balloon carries a small box of instruments high up into the sky.',
      does: 'As it rises, it measures the temperature, the wetness of the air and the wind, and sends the numbers back by radio. Forecasters use them to work out tomorrow’s weather.',
      fact: 'Every day, at the same times, hundreds of weather balloons are launched all over the world. As they rise, they swell bigger and bigger until they pop!',
      who: 'Watch the weather forecast on TV with a grown-up, then check the next day: was the forecast right?',
      hw: [['Why does the balloon get bigger as it rises?', 'High up, the air is thinner and pushes less on the balloon from outside. So the gas inside spreads out, and the balloon swells until it bursts.']],
      tc: [['A weather balloon is launched twice every day. How many launches in one week?', '14 launches: 2 × 7 = 14.']] },
    { id: 'satellite', emoji: '🛰️', name: 'Weather Satellite', short: 'Watching clouds from space', anchor: [900, 40],
      what: 'Weather satellites fly far above the Earth and take pictures of the clouds all the time.',
      does: 'Forecasters use the pictures to watch storms grow and move, and to warn people before they arrive.',
      fact: 'Some weather satellites go around the Earth exactly as fast as it spins, so they stay above the same spot all the time!',
      who: 'Draw your own weather map with sun, cloud and rain symbols, then present the forecast to your family!',
      hw: [['How can a satellite see clouds at night?', 'It has special cameras that see warmth instead of light. Cold, high clouds show up clearly even in the dark.']],
      tc: [['A satellite takes a picture every 10 minutes. How many pictures in 1 hour?', '6 pictures: 10, 20, 30, 40, 50, 60.']] },
    { id: 'ground', emoji: '💧', name: 'Groundwater', short: 'Water hidden underground', anchor: [850, 790],
      what: 'Some rain soaks into the ground and trickles down until it fills the tiny gaps between rocks, sand and soil. This is groundwater.',
      does: 'Groundwater slowly flows underground towards rivers and the sea. People dig wells to bring it up for drinking and farming.',
      fact: 'There is much more fresh water hidden underground than in all the rivers and lakes in the world put together!',
      who: 'Fill a clear cup with small stones, then pour in water slowly. Watch the water hide in the gaps between the stones!',
      hw: [['Why do plants need deep roots in dry places?', 'When the top of the soil dries out, deep roots can still reach the water stored further down.']],
      tc: [['A cup holds 10 spoons of water. With stones in it, only 4 spoons fit. How many spoons of space did the stones take?', '6 spoons: 10 − 4 = 6.']] },
    { id: 'sky', emoji: '💙', name: 'Blue Sky', short: 'Why is the sky blue?', anchor: [420, 70],
      what: 'The sky is the air above us, a layer of gas around the whole Earth that we call the atmosphere.',
      does: 'When sunlight comes through the air, the blue part of the light bounces around the most, so blue light reaches our eyes from every part of the sky.',
      fact: 'On Mars, it is the other way round: the daytime sky looks reddish and the sunsets look blue!',
      who: 'In a dark room, shine a torch through a glass of water with a few drops of milk. From the side it looks a little blue, and from the end it looks orange, like a sunset!',
      hw: [['Why are sunsets red and orange?', 'At sunset the light travels through much more air. The blue light gets bounced away, and mostly red and orange light reaches us.']],
      tc: [['The Sun rose at 7 o’clock and set at 5 o’clock in the evening. How many hours of daylight was that?', '10 hours: from 7 to 12 is 5 hours, and from 12 to 5 is 5 more.']] }
  ];

  const path = (par, d, a) => el('path', Object.assign({ d }, a || {}), par);
  const c = (par, cx, cy, r, fill, a) => el('circle', Object.assign({ cx, cy, r, fill }, a || {}), par);
  const LAND = 'M420,632 L560,622 L800,616 C880,610 920,562 980,522 C1040,474 1100,334 1180,262 C1240,322 1300,422 1380,500 C1430,540 1480,560 1560,570 L1900,570 L1900,1900 L420,1900 Z';
  function cloud(par, x, y, s, fill, cls) {
    const gp = g(par, cls ? { class: cls } : {});
    for (const [dx, dy, r] of [[-38, 8, 26], [-12, -10, 34], [22, -4, 30], [46, 10, 22], [4, 14, 28]]) c(gp, x + dx * s, y + dy * s, r * s, fill);
    return gp;
  }

  function build(world) {
    const P = id => g(world, id ? { 'data-part': id } : {});
    const sk = P('sky');
    el('rect', { x: -300, y: -900, width: 2200, height: 1600, fill: 'url(#wSky)' }, sk);

    // satellite
    const sa = P('satellite');
    const sat = g(sa, { transform: 'translate(900,40) rotate(-8)' });
    el('rect', { x: -36, y: -7, width: 24, height: 14, fill: '#3949AB', stroke: '#C5CAE9' }, sat);
    el('rect', { x: 12, y: -7, width: 24, height: 14, fill: '#3949AB', stroke: '#C5CAE9' }, sat);
    el('rect', { x: -10, y: -10, width: 20, height: 20, rx: 3, fill: '#ECEFF1', stroke: '#90A4AE' }, sat);
    c(sat, 0, 14, 5, '#B0BEC5');
    path(sa, 'M900,58 L880,140 M900,58 L930,140', { stroke: '#FFF59D', 'stroke-width': 2, 'stroke-dasharray': '4 6', opacity: 0.6, class: 'beam' });

    // sun
    const su = P('sun');
    const rays = g(su, { transform: 'translate(170,112)' });
    const rr = g(rays, { class: 'raysspin' });
    for (let i = 0; i < 12; i++) el('rect', { x: -4, y: -98, width: 8, height: 26, rx: 4, fill: '#FFCA28', transform: `rotate(${i * 30})` }, rr);
    c(su, 170, 112, 62, 'url(#wSun)');
    c(su, 150, 100, 6, '#5D4037'); c(su, 190, 100, 6, '#5D4037');
    path(su, 'M146,124 Q170,144 194,124', { fill: 'none', stroke: '#5D4037', 'stroke-width': 5, 'stroke-linecap': 'round' });

    // rainbow (behind the land)
    const rb = P('rainbow');
    ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#3949AB', '#8E24AA'].forEach((col, i) => {
      const r = 290 - i * 11;
      path(rb, `M${760 - r},640 A${r},${r} 0 0 1 ${760 + r},640`, { fill: 'none', stroke: col, 'stroke-width': 11, opacity: 0.55 });
    });

    // weather balloon
    const ba = P('balloon');
    const bg = g(ba, { class: 'floaty' });
    path(bg, 'M720,212 L720,246', { stroke: '#90A4AE', 'stroke-width': 1.5 });
    el('ellipse', { cx: 720, cy: 190, rx: 22, ry: 26, fill: '#FAFAFA', stroke: '#CFD8DC', 'stroke-width': 2 }, bg);
    el('ellipse', { cx: 712, cy: 182, rx: 6, ry: 9, fill: '#FFFFFF' }, bg);
    el('rect', { x: 713, y: 246, width: 14, height: 12, fill: '#FF7043', rx: 2 }, bg);

    // clouds
    const cl = P('clouds');
    cloud(cl, 520, 250, 1.2, '#FFFFFF', 'drift');
    cloud(cl, 360, 330, 0.7, '#F5F7FA', 'drift slow');

    // evaporation from the sea
    const ev = P('evaporation');
    for (const [x, d] of [[110, 0], [190, 0.8], [270, 1.6], [350, 0.4]]) {
      path(ev, `M${x},620 q-12,-30 0,-60 q12,-30 0,-60 q-12,-30 0,-60`, { fill: 'none', stroke: '#E1F5FE', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '10 12', class: 'rise', style: `animation-delay:${d}s`, opacity: 0.8 });
      const drop = path(ev, 'M0,-6 q-5,8 0,10 q5,-2 0,-10 Z', { fill: '#81D4FA', opacity: 0 });
      el('animateMotion', { path: `M${x},620 L${x + 30},380`, dur: '4s', begin: `${d}s`, repeatCount: 'indefinite' }, drop);
      el('animate', { attributeName: 'opacity', values: '0;0.9;0', dur: '4s', begin: `${d}s`, repeatCount: 'indefinite' }, drop);
    }
    path(ev, 'M300,400 l10,-18 l10,18 M310,382 l0,30', { stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none', opacity: 0.7 });

    // sea
    const se = P('sea');
    el('rect', { x: -400, y: 640, width: 830, height: 1300, fill: 'url(#wSea)' }, se);
    const wv = g(se, { class: 'waveslide' });
    let wd = 'M-400,640'; for (let x = -200; x < 480; x += 40) wd += ' q10,-8 20,0 t20,0';
    path(wv, wd + ' L480,650 L-400,650 Z', { fill: '#4FA8DB' });
    path(se, 'M60,690 q10,-6 20,0 M140,740 q10,-6 20,0 M250,700 q10,-6 20,0', { stroke: '#B3E5FC', 'stroke-width': 2.5, fill: 'none', opacity: 0.7 });
    const boat = g(se, { class: 'bob' });
    path(boat, 'M250,628 L300,628 L292,642 L258,642 Z', { fill: '#E53935' });
    path(boat, 'M275,628 L275,592 L298,624 Z', { fill: '#FFFFFF' });

    // land + underground
    const land = g(world);
    path(land, LAND, { fill: 'url(#wGround)' });
    path(land, 'M420,632 L560,622 L800,616 C880,610 920,562 980,522 C1040,474 1100,334 1180,262 C1240,322 1300,422 1380,500 C1430,540 1480,560 1560,570', { fill: 'none', stroke: '#7CB342', 'stroke-width': 14, 'stroke-linejoin': 'round' });
    path(land, 'M420,660 L1560,600 M420,700 L1560,650', { stroke: '#8D6E63', 'stroke-width': 2, opacity: 0.4 });
    const gw = P('ground');
    path(gw, 'M430,760 C700,740 1000,730 1560,700 L1560,830 C1000,850 700,850 430,850 Z', { fill: 'url(#wGW)' });
    for (let i = 0; i < 36; i++) { const x = 450 + (i * 31) % 1080, y = 770 + (i * 17) % 60; c(gw, x, y, 5 + (i % 3), '#A1887F', { opacity: 0.8 }); }
    path(gw, 'M430,756 C700,736 1000,726 1560,696', { fill: 'none', stroke: '#4FC3F7', 'stroke-width': 2, 'stroke-dasharray': '6 6', class: 'stream' });
    for (const x of [600, 820, 1040]) path(gw, `M${x},640 L${x - 6},740`, { stroke: '#81D4FA', 'stroke-width': 3, 'stroke-dasharray': '4 8', class: 'drip-line', opacity: 0.8 });

    // snow cap
    const sn = P('snow');
    path(sn, 'M1180,262 C1200,282 1220,300 1246,330 L1226,322 L1214,338 L1198,318 L1182,336 L1166,316 L1150,330 L1128,322 C1146,300 1162,282 1180,262 Z', { fill: '#FFFFFF' });
    cloud(sn, 1215, 200, 0.75, '#ECEFF1', 'drift slow');
    for (let i = 0; i < 10; i++) {
      const f = g(sn, { class: 'snowfall', style: `animation-delay:${(i * 0.37).toFixed(2)}s` });
      const x = 1170 + (i * 13) % 90, y = 220 + (i * 7) % 20;
      path(f, `M${x - 5},${y} L${x + 5},${y} M${x},${y - 5} L${x},${y + 5} M${x - 4},${y - 4} L${x + 4},${y + 4} M${x - 4},${y + 4} L${x + 4},${y - 4}`, { stroke: '#FFFFFF', 'stroke-width': 1.8, 'stroke-linecap': 'round' });
    }

    // rain cloud + rain on the slope
    const ra = P('rain');
    const rcl = el('clipPath', { id: 'rainClip' }, ISO.defs());
    path(rcl, 'M930,270 L1090,270 L1100,380 L1010,500 L930,560 Z');
    const rain = g(ra, { 'clip-path': 'url(#rainClip)' });
    for (let i = 0; i < 26; i++) { const x = 940 + (i * 37) % 150, y = 280 + (i * 23) % 200; path(rain, `M${x},${y} l-5,16`, { stroke: '#4FC3F7', 'stroke-width': 3, 'stroke-linecap': 'round', class: 'rainfall', style: `animation-delay:${(i * 0.09).toFixed(2)}s` }); }
    cloud(ra, 1010, 262, 1.15, '#90A4AE');

    // river
    const ri = P('river');
    const RV = 'M1150,330 C1120,380 1080,430 1040,480 C1000,530 960,560 900,585 C840,605 760,612 700,616 C600,622 520,626 430,634';
    path(ri, RV, { fill: 'none', stroke: '#1E88E5', 'stroke-width': 13, 'stroke-linecap': 'round' });
    path(ri, RV, { fill: 'none', stroke: '#90CAF9', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '8 14', class: 'stream' });

    // wind turbines + wind lines
    const wi = P('wind');
    for (const [x, y, s] of [[905, 584, 1], [965, 536, 0.9]]) {
      path(wi, `M${x - 3 * s},${y} L${x - 1.5 * s},${y - 110 * s} L${x + 1.5 * s},${y - 110 * s} L${x + 3 * s},${y} Z`, { fill: '#ECEFF1', stroke: '#B0BEC5' });
      const hub = g(wi, { transform: `translate(${x},${y - 110 * s})` });
      const bl = g(hub, { class: 'propspin' });
      for (const a of [0, 120, 240]) path(bl, `M0,0 L-4,-${48 * s} Q0,-${54 * s} 4,-${48 * s} Z`, { fill: '#FAFAFA', stroke: '#B0BEC5', transform: `rotate(${a})` });
      c(hub, 0, 0, 4, '#90A4AE');
    }
    for (const [y, d] of [[420, 0], [450, 0.7], [395, 1.3]]) path(wi, `M640,${y} q40,-12 80,0 t80,0 t80,0`, { fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-dasharray': '30 200', class: 'gust', style: `animation-delay:${d}s`, opacity: 0.8 });

    // storm cloud, lightning, hail, tornado
    const ha = P('hail');
    for (let i = 0; i < 9; i++) c(ha, 1300 + (i * 17) % 70, 250, 5, '#E3F2FD', { stroke: '#90CAF9', 'stroke-width': 1.5, class: 'hailfall', style: `animation-delay:${(i * 0.21).toFixed(2)}s` });
    const to = P('tornado');
    const tw = g(to, { class: 'twist' });
    path(tw, 'M1420,224 C1440,280 1460,330 1450,380 C1444,420 1458,480 1456,556 L1462,556 C1466,480 1452,420 1460,380 C1474,330 1480,280 1500,224 Z', { fill: 'url(#wTornado)', opacity: 0.9 });
    for (let y = 250; y < 510; y += 32) el('ellipse', { cx: 1456 + Math.sin(y / 40) * 6, cy: y, rx: Math.max(6, 34 - (y - 250) / 9), ry: 4, fill: 'none', stroke: '#ECEFF1', 'stroke-width': 1.5, opacity: 0.6 }, tw);
    el('ellipse', { cx: 1459, cy: 560, rx: 24, ry: 6, fill: '#A1887F', opacity: 0.7, class: 'dust' }, to);
    const li = P('lightning');
    cloud(li, 1390, 168, 1.6, 'url(#wStorm)');
    path(li, 'M1380,215 L1362,262 L1378,262 L1352,330 L1394,250 L1378,250 L1394,215 Z', { fill: '#FFEB3B', class: 'zap', filter: 'url(#wGlow)' });

    // fog in the valley
    const fo = P('fog');
    for (const [x, y, w, d] of [[640, 600, 120, 0], [700, 590, 150, 1.5], [600, 608, 100, 3]]) el('ellipse', { cx: x, cy: y, rx: w / 2, ry: 9, fill: '#FFFFFF', opacity: 0.7, class: 'fogdrift', style: `animation-delay:${d}s` }, fo);

    // weather station
    const st = P('station');
    path(st, 'M540,622 L540,596 M566,622 L566,596', { stroke: '#90A4AE', 'stroke-width': 3 });
    el('rect', { x: 532, y: 572, width: 42, height: 26, fill: '#FFFFFF', stroke: '#B0BEC5', 'stroke-width': 1.5 }, st);
    for (let x = 536; x < 572; x += 6) path(st, `M${x},575 L${x},595`, { stroke: '#CFD8DC', 'stroke-width': 1.5 });
    path(st, 'M532,572 L553,562 L574,572 Z', { fill: '#ECEFF1', stroke: '#B0BEC5' });
    el('rect', { x: 586, y: 600, width: 10, height: 20, fill: '#B3E5FC', stroke: '#4FC3F7' }, st);
    path(st, 'M610,622 L610,560', { stroke: '#78909C', 'stroke-width': 2.5 });
    const cups = g(st, { transform: 'translate(610,558)' });
    const cs = g(cups, { class: 'cupspin' });
    for (const a of [0, 120, 240]) { path(cs, 'M0,0 L14,0', { stroke: '#78909C', 'stroke-width': 2, transform: `rotate(${a})` }); c(cs, 14 * Math.cos(a * Math.PI / 180), 14 * Math.sin(a * Math.PI / 180) * 0.4, 4, '#FF7043'); }
    return {};
  }

  function defs(d) {
    const lg = (id, stops, x2, y2) => { const e = el('linearGradient', { id, x1: 0, y1: 0, x2: x2 || 0, y2: y2 == null ? 1 : y2 }, d); stops.forEach(([o, col, op]) => el('stop', Object.assign({ offset: o, 'stop-color': col }, op != null ? { 'stop-opacity': op } : {}), e)); };
    lg('wSky', [[0, '#4FC3F7'], [0.6, '#B3E5FC'], [1, '#E1F5FE']]);
    lg('wSea', [[0, '#42A5F5'], [1, '#0D47A1']]);
    lg('wGround', [[0, '#8BC34A'], [0.08, '#A1887F'], [0.5, '#8D6E63'], [1, '#6D4C41']]);
    lg('wGW', [[0, '#4FC3F7', 0.55], [1, '#0288D1', 0.75]]);
    lg('wTornado', [[0, '#90A4AE'], [1, '#CFD8DC']], 1, 0);
    const rg = el('radialGradient', { id: 'wSun', cx: 0.4, cy: 0.35, r: 0.7 }, d);
    el('stop', { offset: 0, 'stop-color': '#FFF9C4' }, rg); el('stop', { offset: 1, 'stop-color': '#FFB300' }, rg);
    const sg = el('radialGradient', { id: 'wStorm', cx: 0.4, cy: 0.3, r: 0.8 }, d);
    el('stop', { offset: 0, 'stop-color': '#78909C' }, sg); el('stop', { offset: 1, 'stop-color': '#37474F' }, sg);
    const f = el('filter', { id: 'wGlow', filterUnits: 'userSpaceOnUse', x: 1200, y: 100, width: 400, height: 400 }, d);
    el('feGaussianBlur', { stdDeviation: 4, result: 'b' }, f);
    const m = el('feMerge', {}, f); el('feMergeNode', { in: 'b' }, m); el('feMergeNode', { in: 'SourceGraphic' }, m);
  }

  registerThing({
    id: 'weather', name: 'Weather', emoji: '🌦️', color: '#29B6F6', color2: '#0277BD',
    tagline: 'Sun, rain, wind and storms!',
    bg: 'linear-gradient(#4FC3F7, #E1F5FE)',
    labels: { does: '🌀 How does it work?', who: '🧪 Try this!' },
    viewBox: { x: -40, y: -40, w: 1580, h: 940 },
    phoneZoom: 1.6,
    noClouds: true,
    project: a => a,
    parts, defs, build
  });
})();
