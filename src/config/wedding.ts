/**
 * Wedding Invitation Configuration
 * Replace these values with your actual wedding details
 */

export const WEDDING_CONFIG = {
  // Groom & Bride names (displayed in 3D on landing)
  groomName: 'Saurabh Anand',
  brideName: 'Priya Mishra',

  // Wedding date for countdown - March 9, 2026
  weddingDate: '2026-03-09T18:00:00',

  // Venue details
  venue: {
    name: 'हमारे निवास स्थल (मिश्रा परिवार), ग्राम सरिसव (पोस्ट बेनीपट्टी), जिला मधुबनी – बिहार',
    address: '१२३ हेरिटेज रोड, जयपुर, राजस्थान',
    googleMapsUrl: 'https://maps.app.goo.gl/1dzcPQMprHMpZz8v9',
  },

  // Bride & Groom photos
  bridePhoto: '/images/bride.jpg',
  groomPhoto: '/images/groom.jpg',

  // Groom & Bride details for cards (Hindi) - Groom first as per card
  groom: {
    name: 'चि. सौरभ आनंद',
    parentNames: 'सुपुत्र श्री रजनीश शेखर झा एवं स्व. बंदना झा',
    details: 'निवासी- आज़ाद चौक सहरसा, पोस्ट- सहरसा, जिला- सहरसा, बिहार 852201',
  },
  bride: {
    name: 'आयु. प्रिया मिश्रा',
    parentNames: 'सुपुत्री श्री ललित मिश्रा एवं श्रीमती मुन्नी मिश्रा',
    details: 'निवासी- ग्राम-सरिसव, पोस्ट-बेनीपट्टी, जिला- मधुबनी, बिहार 847223',
  },

  // Wedding events - Haldi+Mehndi combined, Wedding with date & place
  events: [
    {
      name: 'हल्दी और मेहंदी',
      date: '8 मार्च 2026',
      time: '10:00 AM - 6:00 PM',
      description: 'हल्दी समारोह और मेहंदी उत्सव',
      place: '',
    },
    {
      name: 'विवाह समारोह',
      date: '9 मार्च 2026',
      time: '9:00 PM onwards',
      description: 'मुख्य विवाह समारोह',
      place: '',
    },
  ],

  // Background music - add your song URL
  musicUrl: '/audio/audio.mp3',

  // Blessing quote (Hindi)
  blessingQuote:
    'प्रेम, परंपरा और आस्था से सुसज्जित यह पावन मिलन,\nसंस्कारों की गरिमा में बंधा नवजीवन का मंगल प्रारंभ।',

  // RSVP
  rsvpFormUrl: 'https://forms.gle/your-rsvp-form-id',
  whatsappShareNumber: '917563951580',
} as const;
