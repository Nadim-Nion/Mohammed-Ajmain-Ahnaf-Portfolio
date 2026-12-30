# Mohammed Ajmain Ahnaf

A student portfolio covering science education and community service in Bangladesh.

## Features

- Responsive Home, Education, Community and Gallery sections with active navigation
- Persistent light and dark themes, keyboard controls and reduced motion support
- Seven community events with photo albums and a silent video slideshow, lazy loading and an accessible gallery dialog
- No tracking scripts, remote social widgets or private documents

## Technologies

React and TypeScript with Vite, Tailwind CSS, Lucide, GSAP and Framer Motion. Manrope and Instrument Serif are bundled locally.

## Installation

Use Node 24 and pnpm 11.25.0. Open a terminal in the folder containing package.json.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

If your global version differs, substitute `npx --yes pnpm@11.25.0` for pnpm. Open the address Vite prints.

## Production

Run `pnpm build` to check TypeScript and build the site. Run `pnpm preview` to review it locally. Publish the contents of dist at the root of your static host. On Netlify set the build command to pnpm build and publish directory to dist.

## Content and image credits

Edit navigation, education, captions and the social link in src/data.ts. Section copy lives in src/components. The logo lives in public and local images in src/assets.

[আলোড়ন](https://www.facebook.com/61563527477390/) provided the public description and five images through its March 7, 2026 post about the March 5 iftar distribution. Captions describe the images. Confirm permission to republish the photos before deployment. The portrait comes from the supplied material. Keep all private records outside the repository.

## Contributing

1. Create a branch for one change. Use arrow components in src/components and shared types in src/types.ts.
2. Optimize new assets, remove metadata, check permissions and write descriptive alt text.
3. Run pnpm build and pnpm preview. Check both themes, mobile navigation, keyboard focus, Escape, arrow keys, reduced motion and layouts from 320 to 3840 px.
4. Open a pull request with a summary, test results and screenshots for layout changes. Exclude node_modules, dist and .env.

## Portfolio events

Edit src/events.ts for event summaries and image order. The additional 35 Facebook grid images are 206 px square. The descriptions use the supplied activity list. Locations and the TSC attribution come from the portfolio owner’s brief. Confirm event assignments before publication. The five Ramadan photographs remain in src/data.ts. The silent MP4 is an original slideshow assembled from stills. Replace src/assets/community.mp4 and update the label in Gallery.tsx if authorized footage is available.

## Original event footage

The two Watch video buttons on the tree planting and flood relief cards open native video players. Source files and posters live in src/assets/videos. Update clip metadata in src/events.ts. MP4 playback starts only after a visitor clicks. Both clips retain their original audio. The separate silent slideshow is a recap of all seven events.
