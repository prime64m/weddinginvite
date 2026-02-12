# Royal Wedding Invitation Website

A high-end 3D animated wedding invitation with an elegant Indian wedding aesthetic. Built with Next.js, Three.js, GSAP, and Framer Motion.

![Wedding Invitation](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-green?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square)

## Features

- **3D Scene**: Floating mandap with gold particles and flower petals
- **Cinematic Flow**: Black fade-in → golden reveal → scroll-based storytelling
- **Sections**: Our Story, Wedding Events, Venue, Blessings, RSVP
- **Music**: Web Audio API with play/pause (starts on first click)
- **Countdown Timer**: To wedding date
- **Guest Personalization**: `/?name=GuestName` for personalized message
- **Mobile Optimized**: Reduced particles, touch support
- **Loading Screen**: Animated progress ring

## Quick Start

### Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy (no extra config needed)

Or use Vercel CLI:

```bash
npx vercel
```

---

## Customization Guide

All customizable values are in **`src/config/wedding.ts`**.

### Names
```typescript
brideName: 'Priya',
groomName: 'Rahul',
```

### Wedding Date (for countdown)
```typescript
weddingDate: '2025-12-15T18:00:00',
```

### Venue
```typescript
venue: {
  name: 'Grand Palace Resort',
  address: '123 Heritage Road, Jaipur, Rajasthan',
  googleMapsUrl: 'https://maps.google.com/?q=Grand+Palace+Resort+Jaipur',
},
```

### Events
Edit the `events` array with your ceremony schedule.

### Music
1. Add your MP3 file to `public/audio/wedding-song.mp3`
2. Or change `musicUrl` to an external CORS-enabled URL

### Bride & Groom Photos
Add images to `public/images/`:
- `bride.jpg`, `groom.jpg`

Update bride/groom details in `wedding.ts`:
```typescript
bride: {
  name: 'Priya',
  parentNames: 'Daughter of Mr. & Mrs. Sharma',
  details: '...',
},
groom: { ... },
```

### Blessing Quote
```typescript
blessingQuote: '"Your quote here" — Author',
```

### RSVP & WhatsApp
```typescript
rsvpFormUrl: 'https://forms.gle/your-rsvp-form-id',
whatsappShareNumber: '919876543210',
```

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| 3D | Three.js, @react-three/fiber, @react-three/drei |
| Animation | GSAP, Framer Motion |
| Styling | Tailwind CSS |
| Audio | Web Audio API |

---

## Project Structure

```
src/
├── app/              # Next.js App Router
├── components/
│   ├── scene/        # 3D components (mandap, particles, lighting)
│   ├── sections/     # Page sections (Story, Events, Venue, etc.)
│   ├── landing/      # Entry overlay
│   ├── loading/      # Loading screen
│   └── audio/        # Music player
├── config/           # wedding.ts - all customization
└── hooks/            # useIsMobile, useGuestName
```

---

## Custom Fonts (Optional)

To use Amiri (calligraphy) and Cormorant Garamond, add to `src/app/globals.css` at the top:

```css
@import url('https://fonts.googleapis.com/css2?family=Amiri&family=Cormorant+Garamond&display=swap');
```

Then update `tailwind.config.ts` fontFamily to use `'Amiri'` and `'Cormorant Garamond'`.

## Performance Tips

- Particle count auto-reduces on mobile
- 3D canvas uses `dpr={[1, 2]}` for retina
- Images use WebP/AVIF via Next.js
- Graceful fallback if WebGL fails

---

## License

MIT
