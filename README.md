# Portfolio Journey

A second portfolio for Vedant, built from scratch. The original site in `../Portfolio` is untouched.

The hero is you cycling through your career, in order: Campus, First client (MediTrack), Data Brix, Hackathons & builds, Monkstack, Voco. Each chapter has its own scenery and roadside sign (`chapters` in `src/content.ts`). The page sections follow the same order. Scrolling folds the scene into a small card in the sidebar. From then on the card shows the chapter you are reading, and the rider pedals only while you scroll, then coasts to a stop. Below the card, a small bicycle wheel rolls down a route of the chapters (`src/components/Route.tsx`).

## Commands
- `npm run dev`: dev server on http://localhost:3100
- `npm run build`: static export into `out/`
- `npm run deploy`: build, then publish `out/` to the `gh-pages` branch (live at https://vedanntttt.github.io within a minute or two)
- `npm run art`: redraw every scenery image in `public/world/` (pass a prefix to redraw some, e.g. `npm run art -- blr`)

## How the motion works
- **Art is baked, not drawn live.** `art/scenes.mjs` describes each place as shapes. `art/render.mjs` rasterises them with sharp, then hand-cuts the edges and adds crayon grain. Everything is periodic in x, so each layer tiles seamlessly. Each layer is rendered twice, painted and pencil, with identical geometry.
- **Depth is speed.** Each place has far, mid and near strips plus a shared road and clouds. Each strip is one CSS `translate3d` loop at a different speed (8, 13, 36, 85 and 175 drawing units a second). No canvas and no JS animation loop.
- **Pop-up place changes.** The old place sinks behind the road, near layer first, and the new one rises far layer first (`.rise` / `.sink` in `ride.css`). The sky cross-fades.
- **The rider.** `src/components/Cyclist.tsx` solves the legs from the pedal circle (two-bone IK) at build time and plays them back as CSS keyframes, so the feet stay on the pedals.
- **Braking.** `useThrottle` in `Ride.tsx` eases every `loop-*` animation's playbackRate to 0 or back to 1 over about a second, so pausing, docking and hovering ease to a stop instead of freezing.
- **Scroll morph.** One rAF per scroll writes a transform and a clip-path on the fixed stage and a transform on the headline. Below 960px, and under reduced motion, the scene just stays in the page.
- **Pencil and paint share one transform.** Fading the paint reveals the pencil in perfect register.

## Content rules
Content is in `src/content.ts`, copied from the original site's `data.ts`. The same rules apply: only facts from the source, no Voco or MediTrack links, no phone number, and keep the "prototype", "paused" and "not published" labels.

## Deploy
Hosted on **GitHub Pages** from the `gh-pages` branch of `vedanntttt/vedanntttt.github.io` (public). `main` holds the source. The older site at vedant-portfolio-ai.vercel.app is a separate project and is not affected.
To redeploy automatically on every push instead, add a Pages workflow. That needs the GitHub CLI's `workflow` scope (`gh auth refresh -s workflow`), then switch Pages to "GitHub Actions" in the repo settings.

