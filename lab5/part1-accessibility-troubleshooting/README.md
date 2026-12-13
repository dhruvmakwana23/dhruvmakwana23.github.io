# Assignment 5 – Part 1: Accessibility Troubleshooting

**Name:** Dhruv Makwana
**Course:** INFT1206 – Web Development Fundamentals
**Date:** 13 December 2026

Starter files: MDN Learning Area, [Accessibility troubleshooting](https://developer.mozilla.org/en-US/docs/Learn/Accessibility/Accessibility_troubleshooting) assessment (`index.html`, `style.css`, `main.js`, `media/`).

## 1. Color

I tested the original colors with the WebAIM Color Contrast Checker (WCAG 2 AA needs at least 4.5:1 for normal text).

| Element | Before | Ratio | Result | After | Ratio | Result |
|---|---|---|---|---|---|---|
| Body text | #2a2a2a on green #008000 | 2.79:1 | Fail | #2a2a2a on white #ffffff | 14.35:1 | Pass AA/AAA |
| Nav links | #000000 on green #008000 | 4.09:1 | Fail | #000000 on white #ffffff | 21:1 | Pass AA/AAA |
| Main heading | #ffffff on #dde | 1.34:1 | Fail | #ffffff on dark green #1b5e20 | 7.87:1 | Pass AA/AAA |

The invalid declaration `background-color: ff80ff;` (missing `#`) was also removed from the nav rule.

## 2. Semantic HTML

**Screen reader test (before):** With Narrator/NVDA, the page was read as one long block of text. The `<font>` "headings" were not real headings, so I could not jump between them (H key / headings list was empty) or use them as signposts, and there were no `<p>` elements, so it was impossible to tell where headings and paragraphs started and ended. The nav was not announced as a navigation landmark.

**Fixes:**
- Removed every `<br>` used for spacing.
- Replaced `<font size="7/6/5">` with `<h1>`, `<h2>` and `<h3>`, and updated the CSS selectors to `h1`/`h2`/`h3`.
- Wrapped all paragraph text in `<p>` elements.
- Replaced `<div class="header">` with `<header>` and `<div class="nav">` with `<nav>`, and changed `div[class="nav"]` to `nav` in the CSS.
- Set `<html lang="en">`.

## 3. Images

Added descriptive `alt` text to both images.

## 4. Audio player

- Added an on-page **transcript** of the audio for deaf/hard-of-hearing users.
- Added a **direct link to the MP3** inside the `<audio>` fallback content for older browsers, and corrected the MP3 type to `audio/mpeg`.

## 5. Forms

- Search input: added `aria-label="Search through site content"` (a label only screen readers hear, no visual change).
- Comment form: wrapped "Your name:" and "Your comment:" in `<label>` elements with `for` attributes matching the input `id`s (`name`, `comment`). The CSS already styles `.comment-form label`.

## 6. Show/hide comments control

Changed the `<div class="show-hide">` to a `<button type="button">`, so it can be focused with Tab and activated with Enter/Space. It also uses `aria-expanded` and `aria-controls` so screen readers announce whether the comments are open.

## 7. Table

- Added a `<caption>` summarising the table.
- Turned the first row and first column cells into `<th>` headers with `scope="col"` and `scope="row"`.

## 8. Other improvements (two or more ideas, implemented)

1. **Client-side validation** on the comment form (`required` attributes plus a JavaScript check that blocks empty/whitespace-only comments and moves focus to the empty field).
2. **Announcing the number of comments:** the "Comments" heading is an `aria-live="polite"` region and updates to "Comments (N available)" when a comment is added.
3. **Mobile support:** a media query removes the forced 1024px minimum width and stacks the layout on small screens; images scale with `max-width: 100%`.
4. **Visible focus outline** on links, buttons and inputs for keyboard users.
