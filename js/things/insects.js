/* Peek Inside — Insects & minibeasts in the garden */
(function () {
  const { el, g } = ISO;

  const parts = [
    { id: 'body', emoji: '🔍', name: 'What Makes an Insect?', short: 'Head, thorax, abdomen', anchor: [864, 52],
      what: 'Look through the magnifying glass! Every insect has three body parts: a head, a thorax in the middle, and an abdomen at the back.',
      does: 'The head has the eyes, mouth and two feelers called antennae. All six legs, and the wings if it has any, are joined to the thorax. The abdomen holds the stomach.',
      fact: 'Insects have no bones inside. Instead, they wear a hard shell on the outside, like a suit of armour!',
      who: 'Find an insect picture in a book. Point to its head, thorax and abdomen, and count its legs.',
      hw: [['How do insects smell things?', 'With their antennae! The feelers on their heads can smell, touch and even feel the wind.']],
      tc: [['An insect has 6 legs. How many legs do 4 insects have?', '24 legs: 6 + 6 + 6 + 6 = 24.']] },
    { id: 'bee', emoji: '🐝', name: 'Honeybee', short: 'Busy flower visitor', anchor: [604, 328],
      what: 'Honeybees fly from flower to flower, sipping sweet nectar and collecting yellow pollen in little baskets on their back legs.',
      does: 'When a bee finds lots of flowers, she flies home and does a waggle dance to tell her sisters which way to fly and how far to go!',
      fact: 'A worker bee makes only about one twelfth of a teaspoon of honey in her whole life. A jar of honey is the work of hundreds of bees!',
      who: 'Plant some flowers in a pot or garden and count how many bees visit in 5 minutes.',
      hw: [['Why do bees buzz?', 'Their wings flap more than 200 times every second! The wings beat so fast that they make the air hum.']],
      tc: [['12 bees each make one twelfth of a teaspoon of honey. How much honey is that altogether?', 'One whole teaspoon! 12 twelfths make 1.']] },
    { id: 'hive', emoji: '🍯', name: 'Beehive', short: 'A home made of wax', anchor: [232, 304],
      what: 'This is a bees’ nest hanging in the tree. Inside, thousands of bees live together, with one queen bee.',
      does: 'Bees make wax from their own bodies and build it into honeycomb. Each little room is used to store honey or to look after baby bees.',
      fact: 'One hive can have more than 50,000 bees living in it, but only one queen. She can lay over a thousand eggs in a single day!',
      who: 'Draw a honeycomb pattern of hexagons. Can you fit them together with no gaps? Try it with circles: what happens?',
      hw: [['Why are honeycomb cells shaped like hexagons?', 'Hexagons fit together perfectly with no gaps, and they use the least wax to hold the most honey. Bees are clever builders!']],
      tc: [['A hexagon has 6 sides. How many sides do 5 honeycomb cells have, if you count each cell on its own?', '30 sides: 6 × 5 = 30.']] },
    { id: 'flower', emoji: '🌸', name: 'Flowers & Pollen', short: 'Why insects help plants', anchor: [552, 440],
      what: 'Flowers make sweet nectar and yellow dust called pollen. Their bright colours and smells call to insects: “Come here!”',
      does: 'When an insect drinks nectar, pollen sticks to its body. It carries the pollen to the next flower, which helps the plant make seeds and fruit.',
      fact: 'Many of the fruits we eat, like apples and strawberries, grow only because insects carried pollen from flower to flower!',
      who: 'Gently touch the middle of a flower with a cotton bud. Does yellow pollen stick to it, like it would to a bee?',
      hw: [['Why are flowers so colourful?', 'To be noticed! Insects spot bright colours from far away. Some flowers even have hidden patterns that only insects can see.']],
      tc: [['A flower has 5 petals. How many petals are there on 3 flowers?', '15 petals: 5 + 5 + 5 = 15.']] },
    { id: 'butterfly', emoji: '🦋', name: 'Butterfly', short: 'From egg to wings', anchor: [712, 300],
      what: 'Butterflies have big colourful wings covered in thousands of tiny scales, like the tiles on a roof.',
      does: 'A butterfly changes completely as it grows up. This amazing change is called metamorphosis:',
      steps: [['🥚', 'A tiny egg on a leaf'], ['🐛', 'A hungry caterpillar'], ['🫘', 'A chrysalis'], ['🦋', 'A butterfly!']],
      fact: 'Butterflies taste with their feet! When they land on a leaf, they can tell straight away if it is the right food plant for their eggs.',
      who: 'Fold a piece of paper in half, paint blobs on one side, then press it shut. Open it up for a perfectly matching butterfly!',
      hw: [['Why are butterfly wings the same on both sides?', 'Butterflies are symmetrical, just like you! The left wing is a mirror of the right one.']],
      tc: [['A butterfly has 4 wings. How many wings do 5 butterflies have?', '20 wings: 4 + 4 + 4 + 4 + 4 = 20.']] },
    { id: 'caterpillar', emoji: '🐛', name: 'Caterpillar', short: 'An eating machine', anchor: [1032, 402],
      what: 'A caterpillar is a baby butterfly. It hatches from a tiny egg and starts eating straight away, often its own eggshell first!',
      does: 'It munches leaves all day long and grows so fast that its skin gets too tight. Then it wriggles out of its old skin, with a new bigger one underneath.',
      fact: 'In just two weeks a caterpillar can grow thousands of times heavier than when it hatched!',
      who: 'Look under leaves in the garden for tiny holes. Something has been munching there. Can you find who?',
      hw: [['How many legs does a caterpillar have?', 'It has 6 real legs at the front, like every insect. The stumpy “legs” further back are called prolegs, and they help it hold on tight.']],
      tc: [['A caterpillar eats 3 leaves every day. How many leaves does it eat in a week?', '21 leaves: 3 × 7 = 21.']] },
    { id: 'chrysalis', emoji: '🫘', name: 'Chrysalis', short: 'The magic sleeping bag', anchor: [1094, 316],
      what: 'When a caterpillar is fully grown, it hangs upside down and makes a hard case around itself called a chrysalis.',
      does: 'Inside, the caterpillar’s body breaks down and is rebuilt into a butterfly, with wings, long legs and a curly tongue.',
      fact: 'When the butterfly first climbs out, its wings are soft and crumpled. It pumps them up and waits for them to dry before it can fly.',
      who: 'Use a calendar to count: if a chrysalis takes 2 weeks, on what date would a butterfly come out if it started today?',
      hw: [['Does the chrysalis eat anything?', 'No! It does not eat at all. It uses the energy saved up from all that munching as a caterpillar.']],
      tc: [['A caterpillar stage lasted 14 days and the chrysalis 10 days. How many days from hatching to butterfly?', '24 days: 14 + 10 = 24.']] },
    { id: 'ladybird', emoji: '🐞', name: 'Ladybird', short: 'The gardener’s friend', anchor: [468, 470],
      what: 'Ladybirds are small round beetles, often red with black spots.',
      does: 'Ladybirds and their babies eat tiny green bugs called aphids that suck the juice out of plants. Gardeners love them!',
      fact: 'The bright colours are a warning to birds: “I taste horrible, don’t eat me!” Ladybirds can even ooze a smelly yellow liquid from their knees.',
      who: 'Find a ladybird and let it walk on your finger. Count its spots, then gently let it go on a leaf.',
      hw: [['Do the spots tell you how old a ladybird is?', 'No! It is a popular story, but the number of spots tells you what kind of ladybird it is, not its age.']],
      tc: [['A ladybird has 7 spots: 3 on the left wing, 3 on the right and 1 in the middle. If another has 5 on each wing and none in the middle, how many spots?', '10 spots: 5 + 5 = 10.']] },
    { id: 'ant', emoji: '🐜', name: 'Ants', short: 'Tiny but super strong', anchor: [282, 498],
      what: 'Ants live together in big families called colonies. These worker ants are carrying food back home in a long line.',
      does: 'Ants leave an invisible smelly trail on the ground. Their sisters follow the smell to find the food too!',
      fact: 'An ant can carry things many times heavier than its own body. If you were that strong, you could lift a car!',
      who: 'Put a crumb of biscuit near an ant trail and watch. How long until the first ant finds it? How many come?',
      hw: [['Why do ants walk in a line?', 'Each ant follows the smell trail left by the ants in front, so they all end up walking along the same path!']],
      tc: [['10 ants walk in a line, and every second ant carries a leaf. How many leaves?', '5 leaves: half of 10 is 5.']] },
    { id: 'nest', emoji: '👑', name: 'Ant Nest & Queen', short: 'An underground city', anchor: [332, 724],
      what: 'Under the ground is the ants’ nest: a city of tunnels and rooms. The big ant in the middle is the queen.',
      does: 'The queen lays all the eggs. Worker ants feed her, look after the babies, dig tunnels and fetch food. Every ant has a job!',
      fact: 'A queen ant can live for more than 20 years, much longer than most insects!',
      who: 'Fill a clear jar with soil and sand in layers. Can you draw a plan of your own ant nest with rooms for food, eggs and the queen?',
      hw: [['Why do ants build their nests underground?', 'Underground it is safe from rain, wind and hungry animals, and it stays not too hot and not too cold.']],
      tc: [['The nest has 3 egg rooms, 2 food rooms and 1 room for the queen. How many rooms altogether?', '6 rooms: 3 + 2 + 1 = 6.']] },
    { id: 'dragonfly', emoji: '🪰', name: 'Dragonfly', short: 'Champion flyer', anchor: [1300, 400],
      what: 'Dragonflies zoom over ponds on two pairs of see-through wings. They can fly forwards, backwards, and even stop still in the air.',
      does: 'Baby dragonflies live underwater in the pond for months or even years. Then they climb up a plant stem, split their skin, and fly away.',
      fact: 'Long ago, before the dinosaurs, there were giant dragonfly-like insects with wings as wide as your arms spread out!',
      who: 'Visit a pond on a sunny day and watch the dragonflies. Can you see one stop still in the air?',
      hw: [['How can a dragonfly see all around it?', 'Its huge eyes are made of thousands of tiny eyes packed together, so it can see in almost every direction at once.']],
      tc: [['A dragonfly has 2 pairs of wings. How many wings is that? How many on 3 dragonflies?', '4 wings each, so 12 wings on 3 dragonflies.']] },
    { id: 'grasshopper', emoji: '🦗', name: 'Grasshopper', short: 'Super jumper', anchor: [650, 494],
      what: 'Grasshoppers live in the grass. Their long back legs are like springs!',
      does: 'They jump to escape danger, then fly away. To sing, they rub a back leg against a wing, like a bow on a violin.',
      fact: 'A grasshopper’s ears are on its tummy, not on its head!',
      who: 'Have a jumping contest! How far can you jump? Measure it with your feet, then compare with your height.',
      hw: [['Why do grasshoppers sing?', 'The males sing to call to the females. Each kind of grasshopper has its own song.']],
      tc: [['A grasshopper jumps 20 times its body length. If it is 5 centimetres long, how far can it jump?', '100 centimetres, that is 1 metre: 20 × 5 = 100.']] },
    { id: 'firefly', emoji: '✨', name: 'Fireflies', short: 'Beetles that glow', anchor: [1446, 286],
      what: 'Fireflies are little beetles that flash a light from the end of their tummy on warm evenings.',
      does: 'They flash patterns to talk to each other, like a secret code. Each kind of firefly has its own pattern of flashes.',
      fact: 'A firefly’s light is cold: it makes almost no heat at all, unlike a light bulb!',
      who: 'Use a torch to make a secret flash code with a friend. Two flashes could mean “come here”!',
      hw: [['How do fireflies make light?', 'Special chemicals mix together inside their bodies. When they meet air, they give off light!']],
      tc: [['One firefly flashes 3 times, waits, then flashes 3 times again. How many flashes after 4 rounds?', '12 flashes: 3 + 3 + 3 + 3 = 12.']] },
    { id: 'spider', emoji: '🕷️', name: 'Spider (not an insect!)', short: 'A clever puzzle', anchor: [430, 286],
      what: 'Spiders live in gardens too, but they are NOT insects! Count the legs: spiders have eight, insects have six.',
      does: 'Spiders spin silk from the back of their bodies to build webs. When an insect gets stuck, the wobbling web tells the spider dinner has arrived!',
      fact: 'Spider silk is incredibly strong for its size. Many spiders eat their old web and spin a fresh one every day!',
      who: 'On a misty or dewy morning, look for spider webs on hedges. The water drops make them sparkle!',
      hw: [['Why doesn’t the spider get stuck in its own web?', 'Not all of the web is sticky! The spider walks on the dry threads, and it has special feet that help it grip without getting stuck.']],
      tc: [['A spider has 8 legs and an ant has 6. How many legs do 1 spider and 1 ant have together?', '14 legs: 8 + 6 = 14.']] },
    { id: 'beetle', emoji: '🪲', name: 'Dung Beetle', short: 'Star navigator', anchor: [876, 500],
      what: 'This dung beetle is rolling a ball of animal poo, much bigger than itself!',
      does: 'It rolls the ball away to a safe place and buries it. The ball is food, and a cosy home for its babies.',
      fact: 'Some dung beetles use the light of the Milky Way at night to roll their balls in a straight line!',
      who: 'Roll a ball of play dough along the table in a straight line with your eyes closed. Is it hard without seeing?',
      hw: [['Why are there so many kinds of beetle?', 'Beetles live almost everywhere and eat almost anything! About one in every four kinds of animal on Earth is a beetle.']],
      tc: [['If 1 in every 4 kinds of animal is a beetle, how many beetle kinds would there be in a group of 20 kinds of animal?', '5 kinds: 20 ÷ 4 = 5, because 5 + 5 + 5 + 5 = 20.']] },
    { id: 'mantis', emoji: '🙏', name: 'Praying Mantis', short: 'A patient hunter', anchor: [958, 380],
      what: 'The praying mantis holds its front legs together as if it is praying. But it is really waiting to catch a meal!',
      does: 'It keeps very still, looking like a green leaf. When an insect comes close, its spiky front legs shoot out and grab it in a flash.',
      fact: 'A praying mantis can turn its head right round to look over its shoulder, and it is the only insect that can!',
      who: 'Play “mantis statues”: stand perfectly still like a mantis for as long as you can. Time it!',
      hw: [['Why is the mantis green?', 'Being green helps it hide among leaves. Insects do not see it until it is too late! This is called camouflage.']],
      tc: [['A mantis waited 3 minutes, then 5 minutes, then 4 minutes for insects. How long did it wait altogether?', '12 minutes: 3 + 5 + 4 = 12.']] },
    { id: 'stick', emoji: '🌿', name: 'Stick Insect', short: 'The hide-and-seek champion', anchor: [96, 214],
      what: 'Can you see it? There is an insect on the branch that looks exactly like a twig!',
      does: 'Stick insects keep very still in the day and sway gently like a twig in the wind, so birds walk right past. At night they come out to munch leaves.',
      fact: 'The longest insect ever found is a stick insect from China. It was about 64 centimetres long, as long as a child’s arm!',
      who: 'Play hide-and-seek outside, but you must blend in! Which clothes colours help you hide best?',
      hw: [['Why does a stick insect sway?', 'Twigs move in the wind. By swaying, the stick insect looks even more like a real twig!']],
      tc: [['A stick insect is 10 centimetres long. How long would 3 of them be, lying head to tail?', '30 centimetres: 10 + 10 + 10 = 30.']] },
    { id: 'worm', emoji: '🪱', name: 'Earthworm', short: 'Underground gardener', anchor: [1000, 724],
      what: 'Earthworms live in the soil. They have no legs, no eyes and no bones, so they are not insects either!',
      does: 'Worms eat soil and dead leaves, and leave rich soil behind. Their tunnels let air and water reach plant roots.',
      fact: 'Worms breathe through their skin! That is why they come up to the surface when heavy rain fills their tunnels.',
      who: 'Fill a jar with layers of soil and sand, add some worms and leaves, and cover the jar with dark paper. After a week, look: the layers will be all mixed up! Then put the worms back outside.',
      hw: [['How does a worm move without legs?', 'It squeezes its muscles to make its body long and thin, then short and fat. Tiny bristles grip the soil so it can pull itself along.']],
      tc: [['Count the legs: a worm, a spider and a beetle. How many legs altogether?', '14 legs: 0 + 8 + 6 = 14.']] }
  ];

  const path = (par, d, a) => el('path', Object.assign({ d }, a || {}), par);
  const c = (par, cx, cy, r, fill, a) => el('circle', Object.assign({ cx, cy, r, fill }, a || {}), par);
  const ell = (par, cx, cy, rx, ry, fill, a) => el('ellipse', Object.assign({ cx, cy, rx, ry, fill }, a || {}), par);
  const legs = (par, x, y, n, len, col, sw) => { for (let i = 0; i < n; i++) { const dx = (i - (n - 1) / 2) * 7; path(par, `M${x + dx},${y} l${-4 + dx * 0.3},${len} M${x + dx},${y} l${4 + dx * 0.3},${-len * 0.1}`, { stroke: col, 'stroke-width': sw || 2, fill: 'none', 'stroke-linecap': 'round' }); } };

  function ant(par, x, y, s, flip) {
    const a = g(par, { transform: `translate(${x},${y}) scale(${flip ? -s : s},${s})` });
    for (const lx of [-3, 2, 7]) path(a, `M${lx},0 l-6,8 M${lx},0 l6,8`, { stroke: '#3E2723', 'stroke-width': 1.6, fill: 'none' });
    ell(a, -10, 0, 7, 5, '#4E342E'); ell(a, 2, 0, 5, 3.5, '#4E342E'); ell(a, 12, -1, 5, 4.5, '#4E342E');
    path(a, 'M15,-4 q4,-8 9,-8 M14,-4 q2,-9 6,-11', { stroke: '#3E2723', 'stroke-width': 1.4, fill: 'none' });
    return a;
  }

  function build(world) {
    const P = id => g(world, id ? { 'data-part': id } : {});
    el('rect', { x: -400, y: -900, width: 2400, height: 1430, fill: 'url(#iSky)' }, world);
    // dusk corner for fireflies
    el('rect', { x: 1340, y: -900, width: 660, height: 1430, fill: 'url(#iDusk)' }, world);
    for (const [x, y] of [[1400, 60], [1470, 120], [1500, 30], [1430, 180]]) c(world, x, y, 2, '#FFF9C4', { class: 'twinkle' });

    // ground + soil
    el('rect', { x: -400, y: 520, width: 2400, height: 1400, fill: 'url(#iSoil)' }, world);
    path(world, 'M-400,520 L2000,520', { stroke: '#7CB342', 'stroke-width': 16 });
    for (let i = 0; i < 60; i++) { const x = -60 + i * 27; path(world, `M${x},522 q2,-18 -4,-30 M${x + 8},522 q-1,-14 5,-24`, { stroke: i % 2 ? '#558B2F' : '#689F38', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }); }
    for (let i = 0; i < 40; i++) c(world, (i * 97) % 1600 - 40, 600 + (i * 53) % 280, 4 + (i % 4), '#795548', { opacity: 0.5 });

    // pond
    const pond = g(world);
    ell(pond, 1330, 540, 190, 34, '#4FC3F7');
    ell(pond, 1330, 534, 170, 22, '#81D4FA', { class: 'ripple-i' });
    for (const x of [1170, 1185, 1480, 1495]) path(pond, `M${x},540 q4,-60 -6,-110`, { stroke: '#689F38', 'stroke-width': 4, fill: 'none' });
    ell(pond, 1176, 428, 4, 16, '#6D4C41'); ell(pond, 1490, 428, 4, 16, '#6D4C41');
    ell(pond, 1260, 540, 26, 8, '#66BB6A');

    // bushes on the right
    for (const [x, y, r] of [[1450, 470, 60], [1530, 450, 70], [1390, 490, 40]]) c(world, x, y, r, '#2E7D32');

    // tree
    const tr = g(world);
    path(tr, 'M190,525 C200,420 196,330 206,250 L246,250 C256,330 252,420 262,525 Z', { fill: '#795548' });
    path(tr, 'M210,270 C170,240 120,220 40,214', { stroke: '#795548', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' });
    for (const [x, y, r] of [[226, 160, 120], [120, 150, 80], [330, 170, 85], [230, 70, 80]]) c(tr, x, y, r, '#43A047');
    for (const [x, y, r] of [[180, 130, 40], [290, 120, 36], [110, 120, 30]]) c(tr, x, y, r, '#66BB6A', { opacity: 0.7 });

    // stick insect on the branch
    const st = P('stick');
    const sti = g(st, { class: 'sway' });
    path(sti, 'M60,212 L150,224', { stroke: '#8D6E63', 'stroke-width': 4, 'stroke-linecap': 'round' });
    for (const [x, d] of [[80, 1], [100, 1], [125, 1]]) path(sti, `M${x},${215 + (x - 60) / 8} l-10,14 M${x},${215 + (x - 60) / 8} l8,-10`, { stroke: '#8D6E63', 'stroke-width': 2, fill: 'none' });
    path(sti, 'M150,224 l16,-6 M150,224 l14,4', { stroke: '#8D6E63', 'stroke-width': 1.5 });

    // hive hanging from tree
    const hv = P('hive');
    path(hv, 'M232,250 L232,262', { stroke: '#6D4C41', 'stroke-width': 3 });
    for (const [y, rx] of [[272, 22], [292, 32], [312, 36], [332, 30], [348, 18]]) ell(hv, 232, y, rx, 12, '#FFB300', { stroke: '#E65100', 'stroke-width': 1.5 });
    ell(hv, 232, 326, 9, 7, '#4E342E');
    for (const [x, y, d] of [[210, 300, 0], [258, 320, 0.4], [240, 360, 0.8]]) {
      const b = g(hv, { class: 'buzz', style: `animation-delay:${d}s` });
      ell(b, x, y, 4, 3, '#FFC107'); path(b, `M${x - 1},${y - 3} l0,6 M${x + 2},${y - 3} l0,6`, { stroke: '#212121', 'stroke-width': 1 });
    }

    // spider web between tree and fence post
    const sp = P('spider');
    path(sp, 'M520,525 L520,250', { stroke: '#A1887F', 'stroke-width': 10 });
    const W = 430, H = 330;
    const web = g(sp, { class: 'webshine' });
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; path(web, `M${W},${H} L${W + Math.cos(a) * 78},${H + Math.sin(a) * 78}`, { stroke: '#ECEFF1', 'stroke-width': 1.2 }); }
    for (let r = 14; r <= 78; r += 13) { let d = ''; for (let i = 0; i <= 12; i++) { const a = i * Math.PI / 6; d += (i ? 'L' : 'M') + (W + Math.cos(a) * r).toFixed(1) + ',' + (H + Math.sin(a) * r).toFixed(1); } path(web, d, { stroke: '#ECEFF1', 'stroke-width': 1, fill: 'none' }); }
    path(sp, `M${W + 78},${H} L520,${H} M${W},${H - 78} L330,250`, { stroke: '#ECEFF1', 'stroke-width': 1.2 });
    const spd = g(sp, { class: 'dangle' });
    path(spd, `M${W},${H - 60} L${W},${H - 30}`, { stroke: '#ECEFF1', 'stroke-width': 1 });
    for (const s of [-1, 1]) for (const k of [0, 1, 2, 3]) path(spd, `M${W},${H - 22} q${s * 12},${-8 + k * 5} ${s * 16},${-2 + k * 6}`, { stroke: '#212121', 'stroke-width': 1.8, fill: 'none' });
    c(spd, W, H - 26, 5, '#37474F'); ell(spd, W, H - 16, 7, 9, '#263238');

    // flowers
    const fl = P('flower');
    for (const [x, y, col] of [[520, 430, '#EC407A'], [580, 450, '#FFCA28'], [620, 420, '#AB47BC'], [480, 455, '#FF7043']]) {
      path(fl, `M${x},${y} q-4,40 2,${525 - y}`, { stroke: '#558B2F', 'stroke-width': 4, fill: 'none' });
      ell(fl, x + 12, y + 40, 12, 5, '#7CB342', { transform: `rotate(-30 ${x + 12} ${y + 40})` });
      for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180; c(fl, x + Math.cos(a) * 11, y + Math.sin(a) * 11, 9, col); }
      c(fl, x, y, 7, '#FFEB3B', { stroke: '#F9A825' });
    }

    // ladybird on a leaf
    const lb = P('ladybird');
    ell(lb, 470, 478, 26, 11, '#7CB342', { transform: 'rotate(-15 470 478)' });
    const lbb = g(lb, { class: 'crawl' });
    c(lbb, 482, 466, 5, '#212121');
    ell(lbb, 468, 470, 13, 10, '#E53935');
    path(lbb, 'M468,460 L468,480', { stroke: '#212121', 'stroke-width': 1.5 });
    for (const [x, y] of [[462, 465], [474, 465], [460, 474], [476, 474], [468, 470]]) c(lbb, x, y, 2.4, '#212121');

    // bee flying between flowers
    const be = P('bee');
    path(be, 'M540,410 C520,340 580,300 610,330 C640,360 660,320 640,300', { stroke: '#FFFFFF', 'stroke-width': 2, 'stroke-dasharray': '3 6', fill: 'none', opacity: 0.8 });
    const bee = g(be, { transform: 'translate(612,330)' });
    const bw = g(bee, { class: 'flap' });
    ell(bw, -4, -10, 9, 6, '#E3F2FD', { opacity: 0.85, stroke: '#90CAF9' }); ell(bw, 6, -10, 9, 6, '#E3F2FD', { opacity: 0.85, stroke: '#90CAF9' });
    ell(bee, 0, 0, 16, 10, '#FFC107');
    path(bee, 'M-6,-9 L-6,9 M2,-10 L2,10 M10,-7 L10,7', { stroke: '#212121', 'stroke-width': 3 });
    c(bee, 16, -2, 6, '#212121');
    ell(bee, -6, 12, 4, 3, '#FFEB3B');

    // butterfly
    const bf = P('butterfly');
    const bfl = g(bf, { class: 'floaty' });
    const bft = g(bfl, { transform: 'translate(712,300)' });
    const wl = g(bft, { class: 'flutter' });
    for (const s of [-1, 1]) {
      path(wl, `M0,0 C${s * 20},-34 ${s * 50},-30 ${s * 44},-4 C${s * 40},6 ${s * 14},4 0,0 Z`, { fill: '#FF9800', stroke: '#4E342E', 'stroke-width': 2 });
      path(wl, `M0,2 C${s * 30},6 ${s * 36},30 ${s * 16},30 C${s * 6},30 0,16 0,2 Z`, { fill: '#FFB74D', stroke: '#4E342E', 'stroke-width': 2 });
      c(wl, s * 30, -14, 5, '#FFFFFF'); c(wl, s * 18, 18, 4, '#FFFFFF');
    }
    ell(bft, 0, 4, 3.5, 20, '#4E342E');
    path(bft, 'M0,-14 q-6,-14 -12,-16 M0,-14 q6,-14 12,-16', { stroke: '#4E342E', 'stroke-width': 1.5, fill: 'none' });

    // milkweed plant with caterpillar + chrysalis
    const mw = g(world);
    path(mw, 'M1060,525 C1056,440 1070,360 1064,290', { stroke: '#558B2F', 'stroke-width': 7, fill: 'none' });
    for (const [x, y, r, s] of [[1040, 420, -25, -1], [1088, 380, 25, 1], [1036, 330, -30, -1], [1090, 300, 30, 1]]) ell(mw, x, y, 28, 10, '#7CB342', { transform: `rotate(${r} ${x} ${y})` });
    const cp = P('caterpillar');
    const cpi = g(cp, { class: 'inch' });
    for (let i = 0; i < 7; i++) { const x = 1010 + i * 9, y = 404 - i * 1.2; c(cpi, x, y, 7, i % 2 ? '#FFFFFF' : '#212121'); c(cpi, x, y + 1, 7, 'none', { stroke: '#FDD835', 'stroke-width': 2 }); }
    c(cpi, 1074, 394, 7, '#FDD835'); c(cpi, 1076, 392, 1.6, '#212121');
    // chewed leaf
    c(mw, 1018, 418, 6, 'url(#iSky)');
    const ch = P('chrysalis');
    path(ch, 'M1094,292 L1094,300', { stroke: '#33691E', 'stroke-width': 2 });
    const chs = g(ch, { class: 'sway' });
    path(chs, 'M1094,300 C1080,304 1080,330 1094,342 C1108,330 1108,304 1094,300 Z', { fill: '#66BB6A', stroke: '#2E7D32' });
    path(chs, 'M1086,312 L1102,312', { stroke: '#FFD54F', 'stroke-width': 2 });
    for (const x of [1088, 1094, 1100]) c(chs, x, 316, 1.4, '#FFD54F');

    // praying mantis on tall grass
    const ma = P('mantis');
    path(ma, 'M968,525 C966,470 962,430 956,360', { stroke: '#689F38', 'stroke-width': 5, fill: 'none' });
    const mn = g(ma, { class: 'sway' });
    path(mn, 'M960,450 L952,400', { stroke: '#8BC34A', 'stroke-width': 9, 'stroke-linecap': 'round' });
    path(mn, 'M952,400 L946,372', { stroke: '#8BC34A', 'stroke-width': 5, 'stroke-linecap': 'round' });
    path(mn, 'M940,364 L952,364 L946,376 Z', { fill: '#9CCC65' });
    c(mn, 941, 366, 2.2, '#33691E'); c(mn, 951, 366, 2.2, '#33691E');
    path(mn, 'M950,390 l-14,6 l4,-14 M952,394 l-12,10 l6,-12', { stroke: '#7CB342', 'stroke-width': 3, fill: 'none', 'stroke-linejoin': 'round' });
    path(mn, 'M958,440 l-14,22 M960,446 l12,20 M956,428 l14,16', { stroke: '#7CB342', 'stroke-width': 2.2 });
    path(mn, 'M944,364 q-10,-16 -18,-18 M948,364 q6,-18 2,-24', { stroke: '#7CB342', 'stroke-width': 1.3, fill: 'none' });

    // grasshopper
    const gh = P('grasshopper');
    const ghb = g(gh, { class: 'hop' });
    ell(ghb, 650, 506, 22, 8, '#9CCC65');
    c(ghb, 672, 502, 7, '#9CCC65'); c(ghb, 675, 500, 1.8, '#33691E');
    path(ghb, 'M640,502 L626,484 L606,514', { stroke: '#7CB342', 'stroke-width': 4, fill: 'none', 'stroke-linejoin': 'round' });
    path(ghb, 'M656,510 l-4,10 M664,510 l4,10', { stroke: '#7CB342', 'stroke-width': 2 });
    path(ghb, 'M674,496 q6,-26 26,-30', { stroke: '#7CB342', 'stroke-width': 1.5, fill: 'none' });
    path(ghb, 'M636,500 C646,494 660,494 668,498', { stroke: '#558B2F', 'stroke-width': 3, fill: 'none' });

    // dung beetle with ball
    const db = P('beetle');
    const dbr = g(db, { class: 'rollball' });
    c(dbr, 846, 498, 20, '#6D4C41');
    path(dbr, 'M834,490 q6,6 0,14 M852,486 q-4,10 4,16', { stroke: '#4E342E', 'stroke-width': 2, fill: 'none' });
    ell(db, 880, 506, 15, 10, '#263238');
    c(db, 894, 508, 6, '#37474F');
    path(db, 'M874,512 l-6,8 M882,512 l2,9 M876,500 l-14,-8 M884,500 l-18,-16', { stroke: '#263238', 'stroke-width': 2.4, fill: 'none' });

    // ants on the surface trail and into the hole
    const an = P('ant');
    path(an, 'M330,522 q10,-8 20,0', { fill: '#5D4037' });
    ell(an, 340, 522, 10, 4, '#3E2723');
    const trail = 'M190,510 L340,514';
    for (let i = 0; i < 6; i++) {
      const a = g(an);
      const ab = ant(a, 0, 0, 1.1);
      el('animateMotion', { path: trail, dur: '6s', begin: `${-i}s`, repeatCount: 'indefinite' }, ab);
      if (i % 2 === 0) ell(ab, 14, -8, 5, 3, '#8BC34A');
    }

    // ant nest underground
    const ne = P('nest');
    const tun = 'M340,526 C344,580 300,610 320,660 C340,700 280,720 300,780 M320,660 C380,660 420,640 470,660 M300,780 C380,800 450,770 520,800 M310,700 C250,700 200,690 170,720';
    path(ne, tun, { stroke: '#4E342E', 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round' });
    for (const [x, y, rx, ry] of [[470, 662, 36, 18], [520, 800, 44, 22], [170, 724, 42, 20], [332, 730, 46, 22]]) ell(ne, x, y, rx, ry, '#3E2723');
    for (let i = 0; i < 6; i++) ell(ne, 500 + (i % 3) * 14, 794 + Math.floor(i / 3) * 10, 5, 3.5, '#FFF8E1');
    for (let i = 0; i < 5; i++) c(ne, 450 + i * 9, 664, 4, '#AED581');
    for (let i = 0; i < 5; i++) ell(ne, 150 + i * 10, 726, 4, 6, '#FFFDE7', { opacity: 0.9 });
    const q = g(ne, { transform: 'translate(332,730) scale(1.5)' });
    ell(q, -14, 0, 12, 7, '#6D4C41'); ell(q, 2, 0, 6, 4, '#6D4C41'); ell(q, 12, -1, 6, 5, '#6D4C41');
    path(q, 'M10,-10 l2,-4 l3,3 l3,-4 l2,5 Z', { fill: '#FFD54F' });
    for (const [x, y, f] of [[410, 652, 0], [262, 712, 1], [470, 790, 1]]) ant(ne, x, y, 1, f);

    // earthworm
    const wo = P('worm');
    path(wo, 'M880,700 C930,660 980,760 1040,720 C1090,690 1120,740 1160,730', { stroke: '#4E342E', 'stroke-width': 20, fill: 'none', 'stroke-linecap': 'round', opacity: 0.6 });
    const ww = g(wo, { class: 'wiggle' });
    path(ww, 'M940,712 C960,700 980,740 1000,728 C1020,716 1040,740 1060,724', { stroke: '#F48FB1', 'stroke-width': 11, fill: 'none', 'stroke-linecap': 'round' });
    path(ww, 'M984,722 l6,10', { stroke: '#EC407A', 'stroke-width': 7 });

    // dragonfly over the pond
    const df = P('dragonfly');
    const dfh = g(df, { class: 'hover' });
    const dft = g(dfh, { transform: 'translate(1300,420) scale(1.5)' });
    const dw = g(dft, { class: 'flap' });
    for (const [y, s] of [[-4, 1], [4, 1]]) for (const k of [-1, 1]) ell(dw, k * 26, y, 26, 6, '#E1F5FE', { opacity: 0.8, stroke: '#4FC3F7', transform: `rotate(${k * y * 2})` });
    path(dft, 'M0,-10 L0,52', { stroke: '#1565C0', 'stroke-width': 6, 'stroke-linecap': 'round' });
    c(dft, -4, -12, 5, '#26C6DA'); c(dft, 4, -12, 5, '#26C6DA');

    // fireflies
    const ff = P('firefly');
    for (const [x, y, d] of [[1420, 280, 0], [1470, 330, 0.7], [1400, 360, 1.4], [1500, 260, 2.1], [1450, 390, 0.4]]) {
      const f = g(ff, { class: 'floaty', style: `animation-delay:${d}s` });
      c(f, x, y, 9, '#FFF59D', { class: 'glow', style: `animation-delay:${d}s`, filter: 'url(#iGlow)' });
      ell(f, x - 5, y - 3, 5, 3, '#4E342E');
    }

    // magnifying glass showing insect body
    const mg = P('body');
    path(mg, 'M840,210 L900,270', { stroke: '#6D4C41', 'stroke-width': 16, 'stroke-linecap': 'round' });
    c(mg, 760, 128, 112, '#FFFFFF', { opacity: 0.9, stroke: '#90A4AE', 'stroke-width': 10 });
    c(mg, 760, 128, 112, 'none', { stroke: '#CFD8DC', 'stroke-width': 3 });
    const big = g(mg, { transform: 'translate(760,138)' });
    for (const lx of [-8, 0, 8]) path(big, `M${lx},4 l-26,${30 + lx} M${lx},4 l26,${30 - lx}`, { stroke: '#4E342E', 'stroke-width': 3, fill: 'none' });
    ell(big, -48, 6, 26, 18, '#8D6E63'); ell(big, 0, 4, 18, 12, '#795548'); ell(big, 42, 0, 18, 16, '#6D4C41');
    c(big, 50, -6, 4, '#212121');
    path(big, 'M50,-12 q14,-30 34,-32 M46,-14 q4,-30 20,-38', { stroke: '#4E342E', 'stroke-width': 2.5, fill: 'none' });
    const lab = (x, y, t, col) => { const tx = el('text', { x, y, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: col, 'font-family': 'system-ui, sans-serif' }, big); tx.textContent = t; };
    lab(-58, -26, 'abdomen', '#E65100'); lab(4, -32, 'thorax', '#1565C0'); lab(66, 30, 'head', '#2E7D32');
    return {};
  }

  function defs(d) {
    const lg = (id, stops, x2, y2) => { const e = el('linearGradient', { id, x1: 0, y1: 0, x2: x2 || 0, y2: y2 == null ? 1 : y2 }, d); stops.forEach(([o, col, op]) => el('stop', Object.assign({ offset: o, 'stop-color': col }, op != null ? { 'stop-opacity': op } : {}), e)); };
    lg('iSky', [[0, '#81D4FA'], [1, '#E1F5FE']]);
    lg('iDusk', [[0, '#1A237E', 0], [0.35, '#283593', 0.85], [1, '#5C6BC0', 0.6]], 1, 0);
    lg('iSoil', [[0, '#8D6E63'], [1, '#5D4037']]);
    const f = el('filter', { id: 'iGlow', filterUnits: 'userSpaceOnUse', x: 1300, y: 180, width: 300, height: 300 }, d);
    el('feGaussianBlur', { stdDeviation: 4, result: 'b' }, f);
    const m = el('feMerge', {}, f); el('feMergeNode', { in: 'b' }, m); el('feMergeNode', { in: 'SourceGraphic' }, m);
  }

  registerThing({
    id: 'insects', name: 'Insects', emoji: '🐞', color: '#8BC34A', color2: '#33691E',
    tagline: 'Tiny creatures, big surprises!',
    bg: 'linear-gradient(#81D4FA, #E1F5FE)',
    labels: { does: '🐜 How does it live?', who: '🧪 Try this!' },
    viewBox: { x: -40, y: -20, w: 1580, h: 900 },
    phoneZoom: 1.7,
    noClouds: true,
    project: a => a,
    parts, defs, build
  });
})();
