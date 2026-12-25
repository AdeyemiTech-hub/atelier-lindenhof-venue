# Atelier Lindenhof: event venue website concept

**One evening, told by scrolling.** A website concept for an event venue (weddings, birthdays, company dinners). The page tells the story of one evening at the venue, scene by scene. After that, guests can check free dates, build a package and secure the date with a deposit.

![Screens](docs/screens.jpg)

Showcase video: [docs/showcase.mp4](docs/showcase.mp4)

## What it does

- **Scroll story:** seven full-screen scenes from 18:00 to 23:30 (arriving, reception, dinner, finger food, desserts, first dance, farewell). As you scroll, the photos crossfade with a slow push-in, so the same hall changes like a time-lapse of the night.
- **Evening clock:** a glass panel on desktop that fills as you scroll, and a time bar along the bottom on phones. Tap any time to jump to that scene.
- **Live availability calendar:** free, evening only and booked days, with a 10% weekday discount.
- **Package builder:** three packages, a guest counter with a seat-by-seat view, and extras (dessert buffet, bar flat rate, flowers and candles, DJ).
- **Instant quote:** every line updates as you change something, with the total and a 20% deposit.
- **Reservation sheet:** name and email, then a confirmation. In this demo nothing is sent or charged.

## Stack

Vite, React 19, TypeScript, Motion (scroll-linked animation), lucide-react and Instrument Serif/Sans. The build is one self-contained `index.html` (vite-plugin-singlefile), so it can be dropped straight onto Netlify.

```bash
npm install
npm run dev      # local dev server
npm run build    # dist/index.html
```

Availability is generated per date in `src/data/booking.ts` so the demo looks the same on every visit. In production it would come from the venue's booking backend, with the deposit handled by a payment link (Stripe, PayPal).

## Notes

Atelier Lindenhof is a fictional venue. Photos were generated with Meta AI for this concept; prices are examples.

Built by **Aetherbyte** (Adegoke Ayomide Adeyemi), full-stack developer. Want this for your venue? theaetherbyte@gmail.com
