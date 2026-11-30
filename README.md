# Wanderlust Explorer

Wanderlust Explorer is a responsive travel-experience discovery app built with Next.js App Router, React and TypeScript. Browse curated experiences, combine search/category/destination filters, open an experience detail page, save favorites, and view a traveler profile.

## Routes

- `/` — landing page with featured experiences.
- `/experiences` — searchable, filterable experience catalog. Search is case-insensitive and treats input literally; category and destination filters can be combined and are reflected in the URL query string.
- `/experiences/[id]` — detail page for an experience; unknown IDs return 404.
- `/favorites` — saved experiences.
- `/profile` — traveler profile.

## Data and state

The `Experience` interface and sample catalog are in `src/data/experiences.ts`. Search and filters are coordinated by the `useExperienceFilters` custom hook and URL search parameters. Favorites use React context/state in `AppShell`; no Redux or Zustand is used.

## Development and validation

Requires Node.js and npm. Install dependencies with `npm install`, then run `npm run dev`. Available checks are `npm run lint`, `npx tsc --noEmit`, and `npm run build`.

## Design references

- [GetYourGuide — Barcelona](https://www.getyourguide.com/barcelona-l45/) — cards with title, rating and price for comparison.
- [Atlas Obscura — Barcelona](https://www.atlasobscura.com/things-to-do/barcelona-spain/) — distinctive experiences presented with location and a short description.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Design References

- [GetYourGuide — Barcelona](https://www.getyourguide.com/barcelona-l45/) — tarjetas con título, valoración y precio fáciles de comparar.
- [Atlas Obscura — Barcelona](https://www.atlasobscura.com/things-to-do/barcelona-spain/) — experiencias singulares presentadas con ubicación y una descripción breve.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
