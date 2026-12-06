# Multi-Image Slider Website

A responsive, multi-section website featuring a navigation bar, hero banner, content sections, call-to-action area, and footer—anchored by a **multi-image slider (multi-card carousel)** that displays 3–4 cards side-by-side on desktop (2 on tablet, 1 on mobile) with smooth transitions, arrow buttons, pagination dots, mobile swipe support, keyboard navigation, and hover-pausing auto-play.

## AI Builder Prompt

Build a complete, responsive, multi-section website with rich page content—not an image-only gallery. Include a top navigation bar, a hero banner, multiple content sections with headings and body text, a true multi-image slider (multi-card carousel), a call-to-action section, and a footer.

For the multi-image slider component:
- Display multiple slides side-by-side at once: 3 to 4 cards per view on desktop, 2 cards on tablet, and 1 card on mobile, adapting smoothly across screen sizes.
- Use smooth horizontal sliding transitions with clean easing when advancing by 1 card or 1 group of visible cards.
- Include previous and next arrow buttons, clickable pagination dots/indicators, touch/swipe gesture support on mobile, keyboard left/right arrow navigation, and auto-play that pauses on hover or focus.
- Give each slide card a consistent-aspect-ratio image (with object-cover so photos never stretch), paired with a title, short description, category tag or price, and an action link/button.
- Store all slide items in an easy-to-edit array/config with working placeholder high-resolution images and descriptive alt text.
- Ensure strong contrast, visible focus rings, and proper aria-labels throughout the site.

## Structure & Setup

- `index.html` — Page layout and sections
- `styles.css` — Responsive layout, card styling, and slider transitions
- `script.js` — Multi-card carousel logic, swipe gestures, and auto-play
- `slides-data.js` — Editable array of slide images, titles, descriptions, tags, and links

Open `index.html` in a browser or local server and edit `slides-data.js` to swap images, text, or card count per breakpoint.
