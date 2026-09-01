# shareit.fast design guidance

This is a decision process and quality bar, not a house style. The user's brief, design choices, brand, and existing artifact always take precedence. Do not restyle a prototype, interface, artwork, or other designed artifact merely to satisfy this guide.

Use the guidance only when visual choices are missing or when the user asks for a new or revised presentation. Fill gaps without overriding intentional choices.

Simple means fewer, stronger decisions. It does not mean unfinished, generic, or empty.

## 1. Set the direction before coding

Write a compact private brief with:

- Subject: what this artifact is actually about.
- Audience: who will use or view it.
- Moment: what the viewer is trying to accomplish, what they already know, and where they may hesitate.
- Job: the one thing the artifact must help them understand or do.
- Direction: one sentence describing a visual approach rooted in the subject.
- Thesis: the principle that will make the result feel coherent. It may be a distinctive interaction or composition, but familiarity and exceptional restraint are equally valid.

If the same direction could apply unchanged to five unrelated artifacts, it is too generic. Revise it before coding.

## 2. Build a restrained system

- Use supplied content when available. If a prototype needs missing copy or data, use clearly representative content without presenting invented claims as facts. Ask the user when missing information would determine the design.
- Establish a clear reading or interaction hierarchy appropriate to the artifact.
- Use a small spacing scale and align elements to a consistent grid.
- Use a coherent palette derived from the subject or supplied brand. When the brief leaves color open, start restrained and add only colors that carry identity or meaning.
- Use one deliberate type system with a clear display, body, and utility hierarchy. Prefer excellent system typography over loading a fashionable font without purpose.
- Group related information through proximity before adding containers, borders, or background fills.
- Use whitespace to create structure, not to make the page look expensive.
- Give each color, icon, shape, edge, and motion pattern one consistent meaning. Use text or shape alongside color when accessibility requires redundant signals.
- When controls exist, make them look interactive and let their visual weight match their importance.
- Match visual complexity to the content. Sparse work requires precise spacing and typography; dense work requires stronger organization.

## 3. Avoid model defaults

Unless the user, existing design, or subject specifically calls for them, do not use:

- A generic card grid as the main composition.
- Gradient text, glowing accents, glass panels, or decorative blobs.
- Excessive pills, rounded containers, shadows, or eyebrow labels.
- Huge headlines that consume the screen without adding meaning.
- Repeated icon-and-text feature blocks.
- Decorative charts or numbers that do not communicate real data.
- Emojis as interface icons.
- Animation everywhere. Use one purposeful motion idea or none.

Do not make every artifact look alike. Restraint is the quality standard, not a fixed aesthetic.

## 4. Meet the quality floor

- Choose presentation behavior from the artifact's purpose. A page may reflow, a presentation may keep a fixed canvas, a document may paginate, and a wide table or diagram may need scrolling, pan and zoom, or an alternate compact view.
- Preserve readability and intent at the sizes where the artifact will be used. Do not shrink complex material until it becomes illegible merely to avoid overflow.
- Use semantic HTML, visible keyboard focus, sufficient contrast, and readable text sizes.
- Keep heading order, accessible names, focus order, and meaning without color intact when they apply.
- Respect `prefers-reduced-motion` when animation is present.
- Keep interactions usable with keyboard and touch.
- For interactive artifacts, complete the relevant hover, focus, active, pending, disabled, success, empty, and error states without shifting controls or losing user input.
- Keep the document self-contained. Do not trade reliability for visual polish.

## 5. Critique before publishing

Inspect the result at the artifact's relevant sizes when preview tools are available, including an intermediate width for responsive interfaces. Then ask:

1. Is the subject and primary purpose, takeaway, or action clear within three seconds?
2. Does the design feel specific to this artifact rather than generated from a common template?
3. Does every visual decision support one coherent thesis, even when that thesis is familiarity or restraint?
4. Can any decoration, container, label, or sentence be removed without losing meaning?
5. Are alignment, spacing, type hierarchy, and interactive states finished at the relevant sizes?

Perform one deliberate review pass. Fix every weak answer before publishing.
