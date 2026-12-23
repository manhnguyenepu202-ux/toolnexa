// KenzonReview posting queue (FB + IG). Fields: date (JST), path, image (public JPEG), blurb, hashtags.
// Only dates NOT already scheduled in Meta Business Suite go here (28/12, 30/12, 1/1, 3/1, 5/1, 7/1 are there).
const IMG = 'https://kenzonreview.com/kz/img/';
module.exports = [
  { date: '2026-12-29', path: '/womens-long-winter-coats/', image: IMG + 'womens-long-winter-coats-cover.jpg', blurb: 'Long winter coats for women, compared.', hashtags: '#wintercoat #womensfashion #winterstyle' },
  { date: '2026-12-31', path: '/best-moisturizers-for-dry-winter-skin/', image: IMG + 'winter-moisturizers-cover.jpg', blurb: 'Dry winter skin? Moisturizers to compare.', hashtags: '#dryskin #moisturizer #skincare' },
  { date: '2027-01-02', path: '/best-winter-gloves/', image: IMG + 'best-winter-gloves-cover.jpg', blurb: 'Warm hands, good style: winter gloves compared.', hashtags: '#wintergloves #winteraccessories #style' },
  { date: '2027-01-04', path: '/best-womens-straight-leg-jeans/', image: IMG + 'womens-straight-jeans-cover.jpg', blurb: 'Straight-leg jeans for women: how the picks differ.', hashtags: '#straightlegjeans #denim #womensfashion' },
  { date: '2027-01-06', path: '/capucinne-colored-sapphire-engagement-rings/', image: 'https://toolkenzon.com/img/kz/sapphire-rings.jpg', blurb: 'Thinking beyond diamonds? Colored sapphire engagement rings.', hashtags: '#sapphirering #engagementring #proposal' }
];
