---
name: add-app-icon
description: Add an app link to Vera's home screen with its own hand-drawn SVG icon, or redraw an existing icon. Use whenever asked to add a link, app, or shortcut to vera.deltadelta.dev, or to change an icon's picture. Every new icon must be drawn by a sub-agent so it is unique.
---

# Add an app link with a hand-drawn icon

## Why this matters

Vera cannot read sentences. The picture on each icon is how she finds an app.
So each icon must show ONE clear object she can name at a glance, and no two
icons may look alike. Three shops that share one 🛍️ emoji are hard for her to tell apart.

## The style ("wobbly-line scrapbook")

The look comes from the logo in Vera's Spelling Bee (`veras-spelling-bee/public/logo.svg`)
and the arrow paddles in `public/arrows/`. Read one of them before you draw.

- Shapes look drawn by hand with a marker: outlines wobble, are a little uneven,
  and never use perfect circles or straight lines.
- Thick dark charcoal outline: `#3f3f47` to `#4a4a52`, stroke about 4–5 in a 100 viewBox.
- Flat, bright, warm fill colours. Optional loose hatch strokes or one highlight scribble.
- An `feTurbulence` + `feDisplacementMap` "scrawl" filter (displacement scale about 2–4)
  for the wobble. Keep it small, or the object becomes hard to recognise.
- No text, no letters (numbers only if the object itself is numbers), no background
  rectangle: the file is the object only, with a transparent background.
  The page draws the coloured tile, the outline and the shadow (`.icon-bg` in `app/globals.css`).
- `viewBox="0 0 100 100"`, object fills about 80% of it. Under about 8 KB.
- Give every `id` a prefix unique to that file (for example `bee-`), because the SVGs
  may share a page.

## Always use a sub-agent for each icon

Draw each icon with its own sub-agent (the Agent tool, `model: "sonnet"`).
Do not draw it yourself, and do not copy or tweak an existing icon file.

- It makes each icon unique: a fresh drawing each time, never a copy.
- It keeps the drawing loop (draw, render, look, fix) out of the main agent's context.
- For several icons, start one sub-agent per icon in parallel.

Give each sub-agent:

1. The output path: `public/icons/<name-lowercase>.svg`.
2. The object to draw, and why (what the app is for).
3. The style rules above (or tell it to read this file).
4. The tile colour it will sit on (the app's `color`), so the drawing contrasts with it.
5. The other icons on the same screen, so its drawing looks different from them.
6. An order to render the SVG with Playwright (`require('playwright')`,
   `chromium.launch()`), look at the PNG, and fix it until it reads clearly.

## Add the app

1. Add one entry to the right screen in `app/apps.ts`:
   `name` (one simple word), `icon` (`/icons/<name>.svg`), `emoji` (fallback only),
   `url`, `color`.
2. When the sub-agent finishes, look at its render yourself.
3. Run `npm run lint` and `npm run build`.
4. Screenshot the home screen on iPad (1024×768) and phone, and send it to the user.

## Check

"Can Vera find this app with one hand, without reading?" If the picture is not
clear at a glance, or it looks like another icon, have it redrawn.
