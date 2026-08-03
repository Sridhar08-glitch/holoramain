# Holora Performance — Full UI/UX Redesign Plan

Goal: move from "nicely redesigned WordPress site" to a bespoke, award-site-caliber
experience — positioned as an all-sports, all-athletes performance and nutrition
platform (not just fitness/combat), with zero dead links and zero unfinished pages.

Brand colors (#600782 purple, #F4BE69 gold) and all real copy/facts stay unchanged
unless noted. Only real photography already pulled from the live site is used —
no stock images.

## Phase 1 — Visual & motion foundation (build now)
- Animated, living hero background (canvas/CSS-driven moving gradient + noise/grain,
  no heavy 3D dependency required) replacing the static blurred-blob hero.
- Site-wide smooth-scroll feel (buttery scroll easing) and a subtle custom cursor
  on desktop that reacts near clickable elements — signature "premium site" details.
- Scroll-linked image reveal transitions (clip-path wipes / duotone-to-color crossfade)
  applied to existing real photography across pages, replacing plain fade-ins.
- Dark mode: class-based theme system, toggle in the header, system-preference
  detection + persisted choice, full color-variable pass so every page works in
  both themes without breaking brand colors.
- Extend the Apple-style "bento grid + imagery" pattern from Home to Services & App,
  Longevity, Events, and B2B.

## Phase 2 — All-sports repositioning (content + structure)
- Reframe copy/navigation from combat-sports-leaning to a full spectrum: combat
  sports, team sports, athletics/track, swimming & aquatics, strength &
  conditioning, endurance, nutrition & recovery, longevity/wellness, youth &
  family — built from real photos already on hand, arranged/cropped/duotoned
  creatively so every category has a strong visual even without a dedicated photo.
- Add a genuinely functional discipline/trainer finder (client-side search +
  filter — by sport, goal, format) replacing the static filter pills, so the
  "search" is a real interaction, not decoration (Airbnb-style hero interaction).
- Full redesign of every previously-placeholder page — Login, Register, Trainer
  Login/Register, Account, Logout, Password Reset, Members, Checkout, Support —
  as complete, polished static screens (real form states, empty/error states,
  confirmation states) with no backend wiring.
- Full link/CTA audit: every button and link across all 27+ routes must lead to a
  real, populated page — no placeholders, no dead anchors.

## Phase 3 — Polish pass
- Consistency pass across both themes, all breakpoints, and reduced-motion mode.
- Final production build verification.

Execution: Phase 1 and 2 are large — being built now via automated implementation
passes. I'll confirm here as each phase completes.
