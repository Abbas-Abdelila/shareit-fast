---
name: frontend-design
description: Designs, implements, and reviews React interfaces built with Tailwind CSS and shadcn/ui using hospitable precision. Use for frontend design, page layout, interaction polish, responsive behavior, and accessibility work.
metadata:
  source: https://github.com/tekkr-gmbh/tekkr-project-planner/blob/main/docs/frontend-design-skill.md
---

# Frontend Design: Hospitable Precision

Produce interfaces that feel considerate to use, visually crisp, and mechanically simple without
making every product look the same.

The ethos combines:

- **Human clarity:** understand the user's situation and make the next step feel natural.
- **Visual precision:** use whitespace, typography, surfaces, and feedback deliberately.
- **Mechanical simplicity:** build the smallest direct mechanism that completely solves the need.

These are strong defaults, not universal laws. Product context, accessibility, and observed user
behavior can overturn them.

## The Standard

A good interface should feel:

- **Obvious:** the user can tell where they are, what matters, and what to do next.
- **Calm:** space and hierarchy focus attention instead of competing for it.
- **Crisp:** edges, type, alignment, and states are optically intentional.
- **Responsive:** it preserves the task at every viewport instead of shrinking the desktop.
- **Trustworthy:** labels describe real effects, states are visible, and actions give honest feedback.
- **Economical:** every layer, component, token, animation, and line of copy earns its place.

Do not confuse minimalism with emptiness. The goal is fewer competing ideas, not fewer pixels.

## Design Principles

### Begin With The Human Moment

Before touching layout, answer:

- What has the user just done?
- What are they trying to accomplish now?
- What might make them hesitate or feel lost?
- What is the one thing this screen should make easier?

Use those answers to determine hierarchy, copy, defaults, and feedback. Do not explain the entire
product at once.

### Use Whitespace As Structure

- Keep space inside a group smaller than space between groups.
- Give the primary action or content enough space to dominate naturally.
- Use a small, repeatable spacing rhythm.
- Prefer whitespace and typography before dividers, tinted boxes, or nested cards.
- Increase density only when comparison or scanning benefits from it.

Equal gaps imply equal relationships. Make the information model visible before the user reads.

### Make One Signal Mean One Thing

Color, icons, shape, elevation, motion, and cursor changes communicate.

- Do not use the primary-action accent casually for decoration.
- Do not assign familiar icons conflicting meanings.
- Avoid showing one fact through a badge, icon, tint, and label unless accessibility benefits.
- Use motion to explain change or continuity, not merely to feel alive.
- Combine text, icon, shape, and color when state must remain accessible without color vision.

### Let Visual Weight Follow Function

- Primary content usually needs no container.
- Static grouping may use a quiet hairline boundary.
- Floating or transient UI may use restrained elevation.
- One primary action should be unmistakable; nearby actions should not compete.
- Destructive actions should be clear without making the screen feel dangerous.
- Put repeated global actions once at the level they affect.

Do not add weight to make a weak hierarchy look designed. Fix the hierarchy.

### Prefer The Smallest Complete Mechanism

- Prefer a flat list until scale requires hierarchy.
- Prefer one clear state transition over multiple similar modes.
- Prefer native semantics and browser behavior.
- Share components for repeated meaning, not merely similar markup.
- Do not add controls, copy, or animation to compensate for an unclear flow.

Loading, empty, error, disabled, focus, and success states are required parts of the mechanism.

### Make The Next Action Obvious

- Give one action primary visual weight when the workflow has a clear next step.
- Keep useful secondary actions visible but quieter.
- Separate passive state from the control that mutates it.
- Label actions by their actual effect.
- Preserve user input and context through asynchronous transitions.

### Earn Trust Through Details

- Align mixed elements optically, not just mathematically.
- Reserve space for changing content so states do not shift layout.
- Keep controls stable on hover; change color, edge, or shadow instead of scale or position.
- Write plain, specific copy naming the real object, consequence, or error.
- Preserve keyboard, touch, and assistive-technology behavior.
- Never make an unavailable control appear to work.

Polish is the removal of small reasons to distrust the product.

### Adapt The Structure, Not Just The Size

- Recompose layouts when relationships change; do not endlessly compress them.
- Turn simultaneous desktop panes into exclusive mobile views when necessary.
- Keep touch targets usable even when glyphs are small.
- Hide secondary material only when it becomes harmful.
- Never expose competing navigation overlays on small screens.
- Test intermediate widths, not only phone and wide desktop.

### Trust The Rendered Result

- Inspect real, long, empty, and error content.
- Check default, hover, focus-visible, active, disabled, loading, and destructive states.
- Verify mobile, tablet, laptop, and wide desktop layouts.
- Test keyboard, pointer, touch-oriented interactions, zoom, and reduced motion.
- Diagnose the actual failing property before tuning values.
- Remove one unnecessary thing after the design works.

## Visual Primitives

### Space And Rhythm

Use three scales: tight element spacing, moderate group spacing, and generous section spacing. Use
proximity before chrome. If headings and space already separate sections, a divider is redundant.

### Typography

Use a restrained hierarchy: page title, section heading, body/control text, and supporting metadata.
Differentiate first through size, weight, and contrast. Avoid one-off sizes between tiers.

### Surface And Edge Physics

- **Canvas:** no edge and no shadow.
- **Static grouping:** solid hairline and no shadow.
- **Floating surface:** translucent ring and restrained shadow.

Do not put a solid border beside a blurred shadow when it creates a muddy double edge. Do not turn
every section into a card; elevation is meaningful only when most content is not elevated.

### Color And Actions

- Neutrals carry structure, one accent family carries primary emphasis, and semantic colors carry status.
- Remove a static tint before endlessly lightening it.
- Use one dominant primary action and quieter secondary actions.
- Keep sibling control geometry consistent unless size communicates real hierarchy.

### Feedback And Motion

Every interactive element needs stable hover, focus-visible, active, pending, disabled, and error
feedback. Use native links, buttons, and inputs first. Motion should explain origin, continuity, or
acknowledgement. Prefer short opacity, color, shadow, or constrained-position transitions. Respect
reduced motion.

### Copy And Accessibility

Write like a capable person helping another person: short, direct, specific, honest, and based on
the user's goal. Use semantic landmarks and heading order. Provide accessible names, visible focus,
logical keyboard order, usable touch targets, associated errors, and meaning that survives without
color or motion.

### React, Tailwind, And shadcn/ui

- Derive visual state from canonical application state instead of mirrored state and effects.
- Style semantic DOM state through data, aria, disabled, and focus-visible selectors.
- Extend variants or tokens for shared meaning; use local classes for unique contexts.
- Keep Tailwind classes statically discoverable.
- Merge consumer classes through the project's established cn path.
- Avoid wrappers, effects, handlers, and abstractions without behavioral meaning.

The component library supplies mechanics, not the product's visual thesis.

## Working Method

1. Read existing tokens, typography, components, routes, and sibling screens before styling.
2. Define three product qualities, audience expectations, and one or two distinctive visual devices.
3. State the information and action hierarchy in plain language.
4. Build a quiet semantic version using typography and spacing before decoration.
5. Apply the visual thesis only where it reinforces hierarchy and affordance.
6. Render representative content at mobile, intermediate, laptop, and wide sizes.
7. Run a subtraction pass on every visible element.
8. Audit sibling instances when a shared pattern changes.

## Anti-Patterns

Reject these defaults without a concrete product reason:

- Cards around every section.
- Decorative icons beside self-explanatory headings.
- Multiple filled actions competing together.
- Static tints used instead of hierarchy.
- Solid borders fighting elevation shadows.
- Large hero copy repeating the CTA.
- Rotating placeholders and ornamental motion.
- Hover movement or scaling.
- Essential actions hidden until hover.
- Desktop layouts squeezed onto mobile.
- Deep abstractions before repetition and meaning are proven.
- One-off tokens used to patch a weak system.
- Generic errors, vague labels, and task-flow marketing language.
- Designing only the ideal populated state.

Avoid generic premium styling: gratuitous gradients, glass effects, oversized radii, glowing
accents, floating pills, and excessive shadows.

## Completion Check

Verify that:

- The screen has one clear purpose and next action.
- Spacing exposes grouping without unnecessary chrome.
- Typography uses a small coherent scale.
- Every color, icon, edge, and elevation has one explainable job.
- The interaction model is the smallest complete one.
- Empty, long, loading, error, disabled, and success states work.
- Hover, focus-visible, active, and pending states are stable and clear.
- Keyboard order, names, labels, errors, zoom, and reflow are sound.
- Mobile and intermediate layouts preserve the task.
- The browser has been inspected with representative content.
- A final subtraction pass found nothing else safe to remove.

The outcome should feel generous, precise, and inevitable while remaining understandable in one pass.
