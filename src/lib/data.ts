/* Site content. Edit text, prices and image names here — every page reads from this file.
   Images live in public/img/<name>.webp */
export const SITE = {
  brand: 'Explore',
  tagline: 'Mountain biking. Real trails.',
  email: 'hello@exploremountainbike.com',
  instagram: 'https://instagram.com',
  year: 2026,
};

export const IMG = (name: string) => `/img/${name}.webp`;

const ALT: Record<string, string> = {
  'hero-zermatt': 'Mountain biker on a rocky ridge above a lake and peaks',
  'hero-valley': 'Mountain biker on a forest singletrack',
  'hero-lucerne': 'Lucerne waterfront with mountains across the lake',
  'hero-lakes': 'Lake Thun and the Bernese Alps above Interlaken',
  't-matterhorn': 'Mountain bikers descending a high grassy singletrack',
  't-lauterbrunnen': 'Mountain bikers racing a wooded trail',
  't-lucerne': 'Road cyclist riding away along an open country road',
  't-interlaken': 'Road cyclists climbing a mountain pass',
  't-grindelwald': 'Gravel bike loaded for a multi-day ride',
  't-ticino': 'Winding dirt trail through green alpine hills',
  't-engadin': 'Bikepacking bike packed with bags',
  't-zurich': 'Road racers sprinting toward the finish',
  't-jungfrau': 'Mountain biker jumping on a high alpine trail',
  't-dolomites': 'Peloton riding beneath the Dolomite towers',
  'gal-matterhorn': 'Mountain biker riding straight toward the camera on a wet trail',
  'gal-lauterbrunnen': 'Mountain biker climbing a dirt trail in the Alps',
  'gal-lucerne': 'Road cyclists riding together in a tight group',
  'gal-interlaken': 'Cyclist descending a winding forest road',
  'gal-grindelwald': 'Bikepacking bike at sunset in the mountains',
  'gal-ticino': 'Bicycle parked on a forest path',
  'gal-engadin': 'Cyclist silhouette on a high mountain road',
  'gal-zurich': 'Rider with a mountain bike in front of an alpine peak',
  'gal-jungfrau': 'Downhill mountain biker in a steep forest',
  'gal-dolomites': 'Steep mountain bike trail through the trees',
  'd-zermatt': 'The Matterhorn rising into a blue sky',
  'd-lauterbrunnen': 'The Lauterbrunnen valley between cliff walls',
  'd-lucerne': 'Chapel Bridge and the lake in Lucerne',
  'd-interlaken': 'Lake Brienz between the mountains at Interlaken',
  'd-grindelwald': 'Rock face above the forest at Grindelwald',
  'd-ticino': 'River winding through a mountain forest',
  'd-moritz': 'Snow-covered peak under a clear night sky',
  'd-zurich': 'Lake Zurich with the Alps on the horizon',
  'd-jungfrau': 'Snow peak in alpenglow',
  'd-dolomites': 'Meadows and pale towers of the Alpe di Siusi',
  'a-mtb': 'Mountain biker on a steep alpine trail',
  'a-dh': 'Downhill rider in a bike park',
  'a-gravel': 'Gravel bike on a high dirt road',
  'a-road': 'Road cyclists on a mountain pass',
  'a-pack': 'Loaded bikepacking bike in the mountains',
  'a-cols': 'Road climb under alpine peaks',
  'a-trail': 'Forest singletrack through the trees',
  'a-holiday': 'A week of riding in the mountains',
  pc1: 'Mountain biker on a fast, wet trail',
  pc2: 'Cyclist on a twisting forest road',
  pc3: 'Mountain biker on an alpine dirt road',
  pc4: 'A quiet path through an alpine meadow',
  pc5: 'Downhill rider in the trees',
  j1: 'Narrow mountain bike trail in the forest',
  j2: 'Mountain biker in the air on a jump',
  j3: 'Two road cyclists riding side by side',
  j4: 'Mist in a tall mountain forest',
  j5: 'Fog over green ridges',
  j6: 'A road bike leaning against a brick wall',
  j7: 'Night sky above a mountain ridge',
  j8: 'Meadow path in late summer light',
  j9: 'Tent pitched at sunset in the hills',
  tr1: 'Alpine peaks above a valley',
  tr2: 'Sunlit forest path',
  tr3: 'Mountain lake and a timber hut',
  tr4: 'Snow peak at dusk',
  tr5: 'High meadow in the Dolomites',
  tr6: 'Green mountain valley',
  about1: 'Mountain biker riding through a summer forest',
  about2: 'Two riders crossing a rocky alpine ridge',
  about3: 'Cyclists climbing beneath tall peaks',
  footer: 'Rider with a mountain bike and a wall of alpine peaks',
  'dive-top': 'Mountain biker on a high alpine ridge',
  'dive-under': 'Riders descending a dusty alpine trail into the valley',
  lost: 'Fog over a green mountain ridge',
  'g-lukas': 'Two mountain bikers on a dirt trail',
  'g-anna': 'Three cyclists looking over a valley',
  'g-marco': 'Two road cyclists riding together',
  'g-maya': 'Mountain biker on a jump',
  'g-toni': 'Mountain bikers on a wooded trail',
  'g-rico': 'Downhill rider in the forest',
  'g-ingrid': 'Bikepacking bike in the mountains at sunset',
  'g-paolo': 'Flowing bike-park trails on a hillside',
  'g-emre': 'Road cyclists riding as a group',
  'g-ana': 'Road cyclist on a quiet country road',
};

export const imgAlt = (name: string) => ALT[name] || 'Cycling adventure in the mountains';

export const TRIPS = [
  { slug: 'matterhorn-mtb', name: 'Matterhorn MTB Circuit', dest: 'zermatt', place: 'Zermatt, Valais', activity: 'Mountain biking', days: 9, level: 'Hard', price: 4200, img: 't-matterhorn', gallery: 'gal-matterhorn', guide: 'lucia',
    blurb: 'Nine days by bike around the Matterhorn, linking high singletrack, quiet valleys and hut nights under the pyramid.' },
  { slug: 'lauterbrunnen-singletrack', name: 'Lauterbrunnen Singletrack', dest: 'lauterbrunnen', place: 'Lauterbrunnen, Bern', activity: 'MTB trails', days: 7, level: 'Moderate', price: 2800, img: 't-lauterbrunnen', gallery: 'gal-lauterbrunnen', guide: 'jonas',
    blurb: 'Forest trails above the waterfalls, cliff-edge villages and long descents back into the valley.' },
  { slug: 'lucerne-lakeside-loop', name: 'Lucerne Lakeside Loop', dest: 'lucerne', place: 'Lucerne, Switzerland', activity: 'Road cycling', days: 5, level: 'Easy', price: 1900, img: 't-lucerne', gallery: 'gal-lucerne', guide: 'salem',
    blurb: 'Smooth lakeside roads, a steamer when the legs want a rest, and one gentle col with the city behind you.' },
  { slug: 'interlaken-alpine-road', name: 'Interlaken Alpine Road', dest: 'interlaken', place: 'Interlaken, Bern', activity: 'Road cycling', days: 6, level: 'Moderate', price: 2100, img: 't-interlaken', gallery: 'gal-interlaken', guide: 'emre',
    blurb: 'Two lakes, a string of classic cols and quiet evenings between the rides.' },
  { slug: 'grindelwald-gravel', name: 'Grindelwald Gravel Loop', dest: 'grindelwald', place: 'Grindelwald, Bern', activity: 'Gravel cycling', days: 6, level: 'Moderate', price: 1900, img: 't-grindelwald', gallery: 'gal-grindelwald', guide: 'toni',
    blurb: 'Farm tracks under the Eiger, meadow paths and a long lunch with the north face in view.' },
  { slug: 'ticino-gravel', name: 'Ticino Gravel Gorges', dest: 'ticino', place: 'Ticino, Switzerland', activity: 'Gravel cycling', days: 5, level: 'Moderate', price: 1650, img: 't-ticino', gallery: 'gal-ticino', guide: 'nejc',
    blurb: 'Roman stone bridges, warm granite and gravel that drops into clear green gorges.' },
  { slug: 'engadin-bikepacking', name: 'Engadin Bikepacking', dest: 'st-moritz', place: 'St. Moritz, Graubünden', activity: 'Bikepacking', days: 8, level: 'Hard', price: 3600, img: 't-engadin', gallery: 'gal-engadin', guide: 'ingrid',
    blurb: 'A loaded-bike traverse of the high Engadin, with hut beds and one night under the stars.' },
  { slug: 'zurich-alpine-road', name: 'Zurich to the Alps', dest: 'zurich', place: 'Zurich to the Alps', activity: 'Road cycling', days: 6, level: 'Easy', price: 2400, img: 't-zurich', gallery: 'gal-zurich', guide: 'ana',
    blurb: 'An easy roll out of the city and into the first real mountains, with a train when the weather turns.' },
  { slug: 'jungfrau-downhill', name: 'Jungfrau Downhill', dest: 'jungfrau', place: 'Jungfrau, Bern', activity: 'Downhill MTB', days: 7, level: 'Hard', price: 2900, img: 't-jungfrau', gallery: 'gal-jungfrau', guide: 'paolo',
    blurb: 'Uplifts, bike-park lines and one big natural descent, with a guide who knows which trail is running.' },
  { slug: 'dolomites-sella', name: 'Sella Ronda by Bike', dest: 'dolomites', place: 'Dolomites, Italy', activity: 'Mountain biking', days: 6, level: 'Moderate', price: 2400, img: 't-dolomites', gallery: 'gal-dolomites', guide: 'maya',
    blurb: 'Four passes around the Sella massif, rifugio dinners and trails that hang over the pale towers.' },
];

export const DESTS = [
  { slug: 'zermatt', name: 'Zermatt', country: 'Valais', season: 'Jun to Sep', img: 'd-zermatt', hero: 'ZERMATT',
    blurb: 'Car-free village, high singletrack and the Matterhorn at the end of almost every climb.',
    about: 'Zermatt sits at the end of the valley with no cars and the Matterhorn in the frame wherever you look. Days start on quiet lanes, climb onto high singletrack and finish back in a village that still feels like a place to sleep, not a traffic jam. We plan around weather and snowline so the hardest riding is the kind you chose, not the kind the mountain forced.',
    facts: [
      ['Terrain', 'High alpine singletrack, hut links and steep valley climbs'],
      ['Best for', 'Strong MTB riders who want big days and thin air'],
      ['Pace', 'Hard riding with hut nights and long descents'],
    ] },
  { slug: 'lauterbrunnen', name: 'Lauterbrunnen', country: 'Bern', season: 'May to Oct', img: 'd-lauterbrunnen', hero: 'LAUTERBRUNNEN',
    blurb: 'A deep valley of waterfalls, forest trails and cliff paths you ride rather than walk.',
    about: 'Lauterbrunnen is a narrow green trench lined with waterfalls. Trails leave the valley floor, cut through forest and hang along cliff edges before dropping back toward the village. It is steep, wet when the weather turns and quiet once you leave the main road. We ride the lines that stay fun when day hikers fill the floor below.',
    facts: [
      ['Terrain', 'Forest singletrack, cliff paths and waterfall valleys'],
      ['Best for', 'Trail riders who like technical descents with views'],
      ['Pace', 'Moderate days with room to push when the trail opens'],
    ] },
  { slug: 'lucerne', name: 'Lucerne', country: 'Switzerland', season: 'Apr to Oct', img: 'd-lucerne', hero: 'LUCERNE',
    blurb: 'A lake you can ride around, smooth roads and an easy place to start a first alpine week.',
    about: 'Lucerne is the soft landing into alpine riding. Smooth lakeside roads, a steamer when the legs want a rest and one gentle col with the city behind you. Hotels, cafes and bike shops sit close together, so the week feels simple: ride in the morning, swim or sit by the water in the afternoon, sleep well and go again. Ideal if it is your first time on Swiss roads.',
    facts: [
      ['Terrain', 'Lakeside roads, short cols and quiet country lanes'],
      ['Best for', 'First alpine week, easy road cycling, mixed groups'],
      ['Pace', 'Easy to moderate with steamer and cafe stops'],
    ] },
  { slug: 'interlaken', name: 'Interlaken', country: 'Bern', season: 'May to Sep', img: 'd-interlaken', hero: 'INTERLAKEN',
    blurb: 'Two lakes and a fan of cols. Road, gravel and trail all leave from the same town.',
    about: 'Interlaken sits between Lake Thun and Lake Brienz with roads and tracks leaving in every direction. One day you climb a classic col, the next you roll gravel under the peaks or take a trail that finishes at the water. It is a base that lets a group mix road, gravel and harder riding without packing up every night.',
    facts: [
      ['Terrain', 'Cols, lake loops and mixed gravel under the Oberland'],
      ['Best for', 'Road and gravel riders who want variety from one base'],
      ['Pace', 'Moderate days shaped around weather and light'],
    ] },
  { slug: 'grindelwald', name: 'Grindelwald', country: 'Bern', season: 'Jun to Sep', img: 'd-grindelwald', hero: 'GRINDELWALD',
    blurb: 'The Eiger above the meadows, gravel lanes between farms and descents that finish at a bakery.',
    about: 'Grindelwald puts the Eiger north face over the meadows. Gravel lanes link farms, the climbs are honest and the descents often finish at a bakery rather than a parking lot. Days feel open and alpine without being only about summit suffering. We pick tracks by the cloud on the face and how the gravel is draining.',
    facts: [
      ['Terrain', 'Farm gravel, meadow tracks and Eiger-side climbs'],
      ['Best for', 'Gravel riders who want big views without race pace'],
      ['Pace', 'Moderate loops with long lunch stops'],
    ] },
  { slug: 'ticino', name: 'Ticino', country: 'Switzerland', season: 'Apr to Oct', img: 'd-ticino', hero: 'TICINO',
    blurb: 'Warm stone, clear rivers and gravel roads that feel a long way south of the high Alps.',
    about: 'Ticino feels warmer and greener than the high Alps. Roman stone bridges, granite gorges and gravel that drops toward clear rivers. Lunch still happens after two, and the riding sits between adventure and holiday. We use the valleys that stay quiet when the lakeside towns fill up.',
    facts: [
      ['Terrain', 'Gravel gorges, stone bridges and warm valley roads'],
      ['Best for', 'Gravel and adventure riders who like heat and water'],
      ['Pace', 'Moderate days with river and cafe stops'],
    ] },
  { slug: 'st-moritz', name: 'St. Moritz', country: 'Graubünden', season: 'Jun to Sep', img: 'd-moritz', hero: 'ST MORITZ',
    blurb: 'High lakes, the Bernina and long bikepacking days once you leave the promenade.',
    about: 'St. Moritz is the start, not the whole story. Once you leave the promenade the Engadin opens into high lakes, the Bernina and long days with a loaded bike. Hut beds, one night under the stars and routes that ask for fitness more than fashion. We keep groups small so the traverse stays flexible when weather moves in.',
    facts: [
      ['Terrain', 'High Engadin lakes, Bernina links and hut-to-hut tracks'],
      ['Best for', 'Bikepacking and strong riders who want distance'],
      ['Pace', 'Hard loaded days with hut nights'],
    ] },
  { slug: 'zurich', name: 'Zurich', country: 'Switzerland', season: 'Apr to Oct', img: 'd-zurich', hero: 'ZURICH',
    blurb: 'The simplest place to begin. Lakeside paths first, then a train toward the real climbs.',
    about: 'Zurich is the easy gate. Start on lakeside paths, settle into the bikes and the group, then roll or take a train toward the first real mountains. It suits people flying in, families mixing fitness levels and anyone who wants alpine riding without landing straight on a hard col. When the weather turns, the train is part of the plan, not a failure.',
    facts: [
      ['Terrain', 'Lakeside paths into the first alpine climbs'],
      ['Best for', 'Easy road weeks, first-timers and mixed groups'],
      ['Pace', 'Easy days with train backup if needed'],
    ] },
  { slug: 'jungfrau', name: 'Jungfrau', country: 'Bern', season: 'Jul to Sep', img: 'd-jungfrau', hero: 'JUNGFRAU',
    blurb: 'Big vert, lift-assisted descents and trails that start where the railway stops.',
    about: 'Jungfrau riding is about height. Uplifts and the railway put you where the trails begin, then the day is descents, bike-park lines and one big natural run when conditions are right. Guides watch which trail is running and which lift makes sense that morning. It is hard on the legs in a different way from long climbs: repeated high-speed focus.',
    facts: [
      ['Terrain', 'Lift-assisted downhill, bike-park and natural alpine lines'],
      ['Best for', 'Downhill and enduro riders who want big vert'],
      ['Pace', 'Hard descent days with uplift between runs'],
    ] },
  { slug: 'dolomites', name: 'Dolomites', country: 'Italy', season: 'Jun to Sep', img: 'd-dolomites', hero: 'DOLOMITES',
    blurb: 'Sella, Gardena and the pale towers. Road cols in the morning, trail when the light drops.',
    about: 'The Dolomites give you pale towers, four passes around the Sella and rifugio dinners that feel earned. Mornings often take the classic road cols while they are still quiet; afternoons can drop onto trail when the light softens. It sits just over the border from our Swiss bases, so it fits as a week on its own or a second chapter after the Oberland.',
    facts: [
      ['Terrain', 'Sella Ronda cols, rifugio links and high trail'],
      ['Best for', 'MTB and road riders who want iconic Italian Alps'],
      ['Pace', 'Moderate to hard with early starts'],
    ] },
];

export const GUIDES = [
  { id: 'lucia', name: 'Lukas Meier', role: 'MTB guide', dest: 'zermatt', years: 14, img: 'g-lukas', bio: 'Born in Zermatt. Has ridden the Matterhorn loop in every kind of weather and still checks the sky before the forecast.' },
  { id: 'jonas', name: 'Anna Brunner', role: 'Trail guide', dest: 'lauterbrunnen', years: 9, img: 'g-anna', bio: 'Grew up under the Staubbach falls. Knows which singletrack stays quiet when the valley fills with day riders.' },
  { id: 'salem', name: 'Marco Rossi', role: 'Road guide', dest: 'lucerne', years: 18, img: 'g-marco', bio: 'Rides the lake roads at dawn so the group meets the light, not the traffic.' },
  { id: 'maya', name: 'Maya Keller', role: 'MTB guide', dest: 'dolomites', years: 11, img: 'g-maya', bio: 'Splits the year between the Bernese Oberland and the Dolomites. Starts early so the Sella is still empty.' },
  { id: 'toni', name: 'Toni Gerber', role: 'Gravel guide', dest: 'grindelwald', years: 8, img: 'g-toni', bio: 'Farmer turned guide. Picks the track by the Eiger cloud and how the gravel is draining.' },
  { id: 'nejc', name: 'Rico Bernasconi', role: 'Gravel guide', dest: 'ticino', years: 12, img: 'g-rico', bio: 'Knows every stone bridge in the valleys and the cafe that still serves lunch after two.' },
  { id: 'ingrid', name: 'Ingrid Caduff', role: 'Bikepacking guide', dest: 'st-moritz', years: 10, img: 'g-ingrid', bio: 'Packs light, rides long and finds the sheltered hut when the Engadin wind gets up.' },
  { id: 'paolo', name: 'Paolo Zurfluh', role: 'Downhill guide', dest: 'jungfrau', years: 16, img: 'g-paolo', bio: 'Certified mountain guide. Knows which bike-park line is running and which one should wait for tomorrow.' },
  { id: 'emre', name: 'Emre Steiner', role: 'Road guide', dest: 'interlaken', years: 15, img: 'g-emre', bio: 'Has climbed the local cols more times than he counts, and still points out the lake at the top.' },
  { id: 'ana', name: 'Ana Widmer', role: 'Road guide', dest: 'zurich', years: 11, img: 'g-ana', bio: 'Designs the easy days out of the city so the first mountain still feels like a gift.' },
];

export const ACTIVITIES = [
  { name: 'Mountain biking', line: 'High trails, natural descents and days built around one good line.', thrill: 4, trips: 3, img: 'a-mtb' },
  { name: 'Downhill', line: 'Uplifts, bike-park flow and a guide on the steep sections.', thrill: 5, trips: 1, img: 'a-dh' },
  { name: 'Gravel riding', line: 'Farm tracks, old passes and the quiet roads between villages.', thrill: 3, trips: 2, img: 'a-gravel' },
  { name: 'Road cycling', line: 'Classic cols, smooth tarmac and a cafe where the climb ends.', thrill: 3, trips: 3, img: 'a-road' },
  { name: 'Bikepacking', line: 'A loaded bike, a hut bed and the odd night outside.', thrill: 4, trips: 1, img: 'a-pack' },
  { name: 'Alpine cols', line: 'Long climbs, wide views and the descent you talk about later.', thrill: 4, trips: 4, img: 'a-cols' },
  { name: 'Forest trails', line: 'Rooty singletrack, cool shade and a map that stays in the trees.', thrill: 3, trips: 2, img: 'a-trail' },
  { name: 'Cycling holidays', line: 'A full week of riding, with the logistics already done.', thrill: 2, trips: 10, img: 'a-holiday' },
];

export const POSTS = [
  { slug: 'the-rain-jacket-test-that-matters', title: 'The rain jacket test that matters', cat: 'Gear', date: 'October 5, 2026', img: 'j1',
    excerpt: 'Skip the lab numbers. Our guides rate a jacket by one wet descent into Lauterbrunnen.' },
  { slug: 'train-for-a-hard-trek-in-eight-weeks', title: 'Train for a hard ride in eight weeks', cat: 'Notes', date: 'October 19, 2026', img: 'j2',
    excerpt: 'The simple plan we send before a Hard trip. Hills, a weekly long ride and one rest day you must not skip.' },
  { slug: 'five-swims-worth-the-cold', title: 'Five lakes worth the stop', cat: 'Places', date: 'November 3, 2026', img: 'j3',
    excerpt: 'From Brienz to the Engadin. The swim spots our groups actually use after a climb.' },
  { slug: 'the-guide-who-reads-the-wind', title: 'The guide who reads the wind', cat: 'Stories', date: 'September 21, 2026', img: 'j4',
    excerpt: 'Lukas has led the Matterhorn loop for fourteen years. He still looks at the ridge before the forecast.' },
  { slug: 'what-we-pack-for-ten-days-on-the-trail', title: 'What we pack for eight days on the bike', cat: 'Gear', date: 'September 8, 2026', img: 'j5',
    excerpt: 'A light kit, one luxury and the three things we always leave at the hotel.' },
  { slug: 'mountain-huts-worth-the-climb', title: 'Huts worth the last climb', cat: 'Places', date: 'August 24, 2026', img: 'j6',
    excerpt: 'Hot soup, a bike cellar and the best sunrise seats in the Alps and the Dolomites.' },
  { slug: 'a-night-with-no-signal-above-zermatt', title: 'A night with no signal above Zermatt', cat: 'Stories', date: 'August 10, 2026', img: 'j7',
    excerpt: 'Tea on the hut stove, a sky full of stars and a quiet you forgot existed.' },
  { slug: 'walking-the-bernese-fog', title: 'Riding the Bernese fog', cat: 'Places', date: 'July 27, 2026', img: 'j8',
    excerpt: 'In the Oberland the weather changes every ten minutes. That is the whole point of the route.' },
  { slug: 'how-we-choose-a-guide', title: 'How we choose a guide', cat: 'Notes', date: 'July 13, 2026', img: 'j9',
    excerpt: 'Local, certified for the riding, and the first to turn the group around when it matters.' },
];

export const POST_BODY = [
  { p: 'Some of the best moments on our rides come in the minute after something hard. Here is what the guides talk about when the day is done.' },
  { h: 'Start slower than you think', p: 'The first day sets the tone. Ride at a pace where you can still talk, and let the mountain decide when to push.' },
  { h: 'Listen to the locals', p: 'The person who grew up on the route knows which pass is still closed and where the light lands at six. Ask them everything.' },
  { h: 'Leave room for nothing', p: 'One big ride a day, then the afternoon belongs to the lake, the village or a long lunch. Some of the best hours are the ones off the bike.' },
  { p: 'Bring a layer, a honest pair of shoes and no fixed plan for the weather. The rest tends to sort itself out.' },
];

export const REVIEWS = [
  { who: 'Hannah Weiss', city: 'Berlin', trip: 'Matterhorn MTB Circuit', img: 'gal-matterhorn', text: 'Nine days and I organised nothing. Lukas timed every climb to the light. The ridge above Zermatt is still my lock screen.' },
  { who: 'Tom Okafor', city: 'London', trip: 'Lauterbrunnen Singletrack', img: 'gal-lauterbrunnen', text: 'I came for the descents and stayed for the fog in the trees. Small group, warm chalets and a guide who knew every trail by name.' },
  { who: 'Mei Tanaka', city: 'Osaka', trip: 'Lucerne Lakeside Loop', img: 'gal-lucerne', text: 'Easy roads, a lake that kept changing colour and a group that never felt rushed. The best first alpine week I have had.' },
  { who: 'Lucas Moreau', city: 'Lyon', trip: 'Interlaken Alpine Road', img: 'gal-interlaken', text: 'The cols were harder than the photos and kinder than I feared. Emre kept the pace honest and the cafes well chosen.' },
  { who: 'Sofia Rossi', city: 'Milan', trip: 'Grindelwald Gravel Loop', img: 'gal-grindelwald', text: 'Gravel under the Eiger, with enough time to actually look at it. Toni made a big landscape feel simple.' },
  { who: 'Jonas Berg', city: 'Oslo', trip: 'Ticino Gravel Gorges', img: 'gal-ticino', text: 'Warm stone, cold rivers and quiet roads. Rico knew when to push and when to sit in the shade.' },
];

export const POSTCARDS = [
  { img: 'pc1', text: 'The last descent into Zermatt. My hands still remember it.', who: 'Inés, Madrid', rot: -6 },
  { img: 'pc2', text: 'Forest road above Lauterbrunnen. I stopped counting waterfalls.', who: 'Tomás, Lisbon', rot: 4 },
  { img: 'pc3', text: 'A high trail and nobody else on it. That was the whole day.', who: 'Aiko, Osaka', rot: -2 },
  { img: 'pc4', text: 'Meadow, peak, and a bike in the grass. Lunch lasted two hours.', who: 'Marcus, Berlin', rot: 5 },
  { img: 'pc5', text: 'One jump I should not have done, and a guide who laughed with me.', who: 'Priya, London', rot: -4 },
];

export const TRAIL = [
  { name: 'Zermatt', day: 1, alt: 1620, img: 'tr1' },
  { name: 'Sunnegga', day: 2, alt: 2288, img: 'tr2' },
  { name: 'Täschalp', day: 4, alt: 2214, img: 'tr3' },
  { name: 'Schwarzsee', day: 6, alt: 2583, img: 'tr4' },
  { name: 'Zmutt', day: 7, alt: 1936, img: 'tr5' },
  { name: 'Riffelberg', day: 9, alt: 2582, img: 'tr6' },
];

export const FAQ: [string, string][] = [
  ['How big are the groups?', 'Eight riders at most, plus your guide. Many departures run with five or six.'],
  ['How fit do I need to be?', 'Each trip is rated Easy, Moderate or Hard. If you ride a few hours at the weekend, Moderate is comfortable. Hard trips need some climbing fitness. We send a plan.'],
  ['What is included in the price?', 'Stays, local transfers, guides, support where the route needs it, and most meals. Flights, travel insurance and drinks are on you. Bike hire is optional and arranged before you arrive.'],
  ['How do I book a departure?', 'Hold a spot for free on any date, then confirm with a deposit within a week. A planner walks you through it.'],
  ['Can I change or cancel?', 'Free changes up to 60 days before departure. After that, we refund what our partners refund us.'],
  ['Do I need my own bike?', 'Bring your own if you love it. We can hire a well-serviced mountain, gravel or road bike in your size, with pedals sorted before day one.'],
  ['What should I pack?', 'We send a short, trip-specific list after booking. Helmets are not optional. Pack lighter than you think.'],
  ['Who are the guides?', 'Locals who ride the route all season, certified for the terrain and paid properly.'],
  ['Is it good for solo travellers?', 'About half our guests travel alone. Small groups make it easy to show up on your own.'],
  ['What happens if the weather turns?', 'Your guide changes the day. Every itinerary has a plan B, and sometimes plan B is a lower valley with a better view.'],
];

export const fmtPrice = (n: number) => '€' + n.toLocaleString('en-US');
export const byId = <T, K extends keyof T>(arr: T[], key: K, val: T[K]) => arr.find((x) => x[key] === val);
export const dest = (slug: string) => byId(DESTS, 'slug', slug);
export const guide = (id: string) => byId(GUIDES, 'id', id);
export const LINKS: [string, string][] = [
  ['/trips', 'Trips'],
  ['/experiences', 'Experiences'],
  ['/journal', 'Journal'],
  ['/about', 'About'],
];

/* Unsplash photographers used on this site — keep credit in the footer. */
export const PHOTO_CREDITS: { name: string; href: string }[] = [
  { name: 'Kay Liedl', href: 'https://unsplash.com/@kayliedl' },
  { name: 'Greg Rosenke', href: 'https://unsplash.com/@gregrosenke' },
  { name: 'John Gough', href: 'https://unsplash.com/@johnnyg' },
  { name: 'Nathanael Desmeules', href: 'https://unsplash.com/@ndesmeules' },
  { name: 'Dmitrii Vaccinium', href: 'https://unsplash.com/@vaccinium' },
  { name: 'Benjamin Hassel', href: 'https://unsplash.com/@benjaminhassel' },
];

export type Trip = (typeof TRIPS)[number];
export type Dest = (typeof DESTS)[number];
export type Guide = (typeof GUIDES)[number];
export type Activity = (typeof ACTIVITIES)[number];
export type Post = (typeof POSTS)[number];
export type Review = (typeof REVIEWS)[number];
export type Postcard = (typeof POSTCARDS)[number];
