// BuildNReview posting queue (FB + IG). Fields: date (JST), path (review page), image (public JPEG URL),
// blurb, amazon (affiliate link), hashtags (max 5 for Instagram).
const shop = (p) => `https://cdn.shopify.com/s/files/1/${p}&width=1440&format=pjpg`;
module.exports = [
  { date: '2026-12-10', path: '/en/review/flashforge-adventurer-5m-pro/', amazon: 'https://link.amazon/B02fbLMXm',
    image: shop('0591/8641/3646/files/11_3ee371fb-12ea-4b12-a08c-8e284f02dd1d.png?v=1778235037'),
    blurb: "Want an enclosed printer without going multicolor? The Flashforge Adventurer 5M Pro adds a full enclosure, air filter and camera to the 5M. Reviewers cited on our page like its speed and print quality; slicer profiles and the 280°C hotend are the limits.",
    hashtags: '#ad #3dprinting #flashforge #adventurer5mpro #3dprinter' },
  { date: '2026-12-12', path: '/en/review/anycubic-kobra-x-combo/', amazon: 'https://link.amazon/B0damxH1k',
    image: shop('0983/5354/5535/files/KX_ACE_2_Pro_e64d4d64-6ca8-44f2-baf3-e1871aa1abaf.jpg?v=1788275145'),
    blurb: "The Anycubic Kobra X is a compact bed-slinger with four-material printing built in, and the Combo adds an ACE 2 Pro for seven colors. FauxHammer found early prints consistently very good. The RFID workflow is clumsy and the Combo takes more setup.",
    hashtags: '#ad #3dprinting #anycubic #kobrax #multicolor3dprinting' },
  { date: '2026-12-14', path: '/en/review/bambu-lab-p2s/', amazon: 'https://link.amazon/B02AkDki2',
    image: 'https://store.bblcdn.com/s6/default/563f9bc5c51f4821b7317a13a0854ad3/P2S-compressed.jpg',
    blurb: "The Bambu Lab P2S adds a color touchscreen, tool-free nozzle swaps, a 1080p camera and a stronger extruder over the P1S. Tom's Hardware gave it an Editor's Choice. It still wastes filament on color changes and has no active chamber heater.",
    hashtags: '#ad #3dprinting #bambulab #bambulabp2s #3dprinter' },
  { date: '2026-12-16', path: '/en/review/anycubic-kobra-s1-max/', amazon: 'https://link.amazon/B0jjWTlfN',
    image: shop('0983/5354/5535/files/S1M_3ff45c1a-59a6-4188-9ac8-8755658a6a06.jpg?v=1778564653'),
    blurb: "Need big prints? On paper the Anycubic Kobra S1 Max offers a 350 mm cube, a 65°C heated chamber and a 350°C hotend. Coverage so far is mostly spec-based and long-term owner reports are limited, so treat our page as a preview.",
    hashtags: '#ad #3dprinting #anycubic #kobras1max #3dprinter' },
  { date: '2026-12-18', path: '/en/review/bambu-lab-a1/', amazon: 'https://link.amazon/B0hnbdHc9',
    image: 'https://store.bblcdn.com/s6/default/7e6a1a99e1cf422e8028e4794fafdc44/A1-compressed.jpg',
    blurb: "Shopping for a first printer? The Bambu Lab A1 brings the A1 mini's automatic calibration and quick-swap nozzle to a 256 mm bed. Tom's Hardware found it noticeably quieter than most speed printers. The trade-offs: an open frame and a bulky AMS Lite.",
    hashtags: '#ad #3dprinting #bambulab #bambulaba1 #beginner3dprinting' },
  { date: '2026-12-20', path: '/en/review/creality-sparkx-i7-combo/', amazon: 'https://link.amazon/B02LyMTVj',
    image: 'https://buildnreview.com/pins/creality-sparkx-i7-combo-photo.jpg',
    blurb: "Curious about budget multicolor printing? The Creality SPARKX i7 Combo pairs a compact open-frame printer with the CFS Lite filament system, a 260 x 260 x 255 mm build volume and an AI camera, according to its listing. The open frame suits PLA and PETG better than warp-prone filaments. Our page is a spec-based preview.",
    hashtags: '#ad #3dprinting #creality #sparkxi7 #multicolor3dprinting' }
];
