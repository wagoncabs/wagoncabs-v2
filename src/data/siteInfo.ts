const phoneInternational = '+94718052184';

/** Business details used across the site. Change them here and every section updates. */
export const siteInfo = {
  businessName: 'WagonCabs',
  tagline: 'Rent a car and cab service, Anuradhapura',

  /** The live address of the site. Used for canonical links, the sitemap and structured data. */
  siteUrl: 'https://wagoncabs.lk',
  /** Path to a 1200x630 image in /public for link previews, e.g. '/social-preview.jpg'. Empty means none. */
  socialPreviewImagePath: '',

  phoneDisplay: '+94 71 805 2184',
  phoneInternational,
  phoneDialLink: `tel:${phoneInternational}`,
  /** Country code plus number, digits only. This is the format wa.me expects. */
  whatsappNumber: '94718052184',
  email: 'wagoncabs.info@gmail.com',

  addressLines: ['Suranga Sewana, Shramadana Mawatha,', 'Ganikulama, Anuradhapura'],
  /** The same address split into the parts search engines expect. */
  postalAddress: {
    streetAddress: 'Suranga Sewana, Shramadana Mawatha, Ganikulama',
    city: 'Anuradhapura',
    postalCode: '50000',
    countryCode: 'LK',
  },
  // TODO: replace with the real opening hours.
  openingHours: '[OPENING HOURS]',

  googleRating: { score: 4.4, reviewCount: 68 },

  googleMapsLink:
    'https://www.google.com/maps/search/?api=1&query=Wagon+Cabs+Ganikulama+Anuradhapura',
  // TODO: paste the "Embed a map" src URL from Google Maps. While empty, a placeholder shows.
  googleMapsEmbedUrl: '',

  designerCredit: 'Design and development by Lahiru A. Rajakaruna',
};
