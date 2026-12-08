# adityavhlvy design system

The shell and tokens shared by the portfolio and the tools. One source for the
header, footer, logo, nav, and colour system.

## What is inside

- `Header` and `Footer`, the same components every app renders.
- `LogoMark`, `MarkLoader`, `StaticMark`.
- `ChannelList`.
- `NAV`, the default navigation list.
- `useTheme`, `setTheme`, `themeInitScript`.
- `buttonClass`, `fieldClass`, `chipClass`, `wrap`.
- `tokens.css`, the colours, type, `.display`, `.label`, `.label-caps`, and
  the mark keyframes.
- `tokens.json`, the same palette and fonts in machine-readable form, for
  design tools that cannot read CSS.

## Install

```bash
bun add "github:adityavhlvy/design-system#v1.4.0"
```

`dist/` and `tokens.json` are committed, so a git install needs no build step.
Pin an exact tag.
Tags are never moved.

## Setup

The components are styled with Tailwind v4 classes, so each app needs three
things.

1. Import the tokens and let Tailwind scan the package:

   ```css
   @import "tailwindcss";
   @import "@adityavhlvy/design-system/tokens.css";

   @source "../node_modules/@adityavhlvy/design-system/dist";
   ```

2. Load the fonts. The tokens use Archivo as a variable font with the `wdth`
   axis, IBM Plex Mono, and Caveat:

   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com" />
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
   <link
     rel="stylesheet"
     href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,100..125,300..800;1,100..125,300..800&family=IBM+Plex+Mono:wght@400;500&family=Caveat:wght@500&display=swap"
   />
   ```

   Caveat is only needed if the app uses `font-hand`.

3. Resolve the theme before first paint. Inline `themeInitScript` in `<head>`,
   or copy its output into `index.html`. It uses the same storage key as
   `setTheme`. Keep both `theme-color` meta tags. `useTheme` rewrites them to
   match the chosen theme.

## The link contract

The package does not depend on a router. Each app passes `renderLink`, which
decides whether a link is a client-side route or a plain anchor.

```tsx
import { Header } from "@adityavhlvy/design-system";

<Header
  activePath={pathname}
  onSearch={() => setCommandOpen(true)}
  renderLink={({ to, className, children, ...rest }) => (
    <Link to={to} className={className} {...rest}>
      {children}
    </Link>
  )}
/>
```

The tools render the same header with absolute anchors to the portfolio
origin. That keeps the shell identical without sharing a router.

`Header` also takes `brand`, `nav`, and `cta` (pass `null` to hide the primary
action). `Footer` takes `nav`, and `profile.colophon` for the small print after
the copyright line.
- `tokens.json`, the same palette and fonts in machine-readable form, for
design tools that cannot read CSS.

## Theme
`setTheme("light" | "dark" | "system")`. `"system"` clears the stored choice
and follows the OS, live. `useTheme()` returns `theme` (resolved),
`preference`, and `toggle`.

## Channels

`ChannelList` picks each icon from `kind`, or from the lowercased `name` when
`kind` is missing. Set `kind` if a label does not match one of `email`,
`phone`, `linkedin`, `github`, `gitlab`, `instagram`, `spotify`.

## Develop

```bash
bun install
bun run check
```

`check` runs the typecheck, the geometry tests, and the build, then fails if
`dist/` differs from what is committed. Run it before tagging.
