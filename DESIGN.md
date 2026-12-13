---
name: kapadiya.net
description: Dark, precise personal site — the Frames design system
colors:
  bg: "#101215"
  surface: "#1b1e23"
  text: "#f3f5fa"
  text-muted: "#adb5c3"
  accent: "#c6bbfa"
  line: "#7d8698"
  code-text: "#f3f5fa"
  code-muted: "#adb5c3"
  code-comment: "#9aa3b2"
  code-string: "#9fd8c9"
  code-keyword: "#a5c8ff"
  code-function: "#8fe3e0"
  code-type: "#b3cdff"
  code-parameter: "#d9b8ec"
  code-property: "#a8dcb5"
  code-constant: "#c6bbfa"
  tweet-blue: "#63b3f7"
typography:
  display:
    fontFamily: "Anybody Variable, Arial, sans-serif"
    fontSize: "clamp(44px, 6.65vw, 96px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  articleTitle:
    fontFamily: "Anybody Variable, Arial, sans-serif"
    fontSize: "clamp(36px, 1.5rem + 3vw, 68px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  heading:
    fontFamily: "Anybody Variable, Arial, sans-serif"
    fontSize: "clamp(32px, 1.5rem + 1.85vw, 52px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  listTitle:
    fontFamily: "Anybody Variable, Arial, sans-serif"
    fontSize: "clamp(20px, 1rem + 0.55vw, 24px)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.025em"
  contentsTitle:
    fontFamily: "Anybody Variable, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Spline Sans Variable, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  prose:
    fontFamily: "Spline Sans Variable, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "Spline Sans Variable, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
  code:
    fontFamily: "OpenMono, monospace"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.65
  ogHomeTitle:
    fontFamily: "Anybody"
    fontSize: "92px"
    fontWeight: 600
  ogTitle:
    fontFamily: "Anybody"
    fontSize: "70px"
    fontWeight: 600
  ogTitleLong:
    fontFamily: "Anybody"
    fontSize: "54px"
    fontWeight: 600
  ogBrand:
    fontFamily: "Anybody"
    fontSize: "28px"
    fontWeight: 600
  ogBody:
    fontFamily: "Spline Sans"
    fontSize: "25px"
    fontWeight: 400
  ogMeta:
    fontFamily: "Spline Sans"
    fontSize: "22px"
    fontWeight: 400
rounded:
  code: "4px"
  box: "4px"
  button: "4px"
  round: "100%"
components:
  button:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
    rounded: "{rounded.button}"
    padding: "12px 24px"
  note:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.box}"
    padding: "24px 32px"
  code-block:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.code-text}"
    rounded: "{rounded.box}"
    padding: "20px 22px"
---

# Design System: kapadiya.net

## 1. Overview

**Creative direction: "Frames"**

A dark, cool page with a viewfinder mark. Lavender brackets frame the one word that matters on the homepage: Sloosh. Every page uses the same design.

- `src/layouts/Base.astro` is the one page shell: header, main, footer.
- `src/assets/styles/global.css` holds the tokens, the reset, the action button, the list rows and the long-form text styles (`.prose`).
- Page styles live in each `.astro` file. There is no CSS framework.
- `src/components/FrameLoop.astro` plays the homepage loop: the canvas, the camera and the pause button. `src/lib/flight.ts` draws each moment of it. `src/assets/images/flight.webp` is the still image for browsers without JavaScript. Export it again when the drawing changes.

## 2. Color

All ratios use relative sRGB luminance, rounded to two decimals.

- **Bg** #101215 is the background of every page. **Surface** #1b1e23 is the band behind writing lists, code and tips.
- **Text** #f3f5fa on bg is 17.20:1. On surface it is 15.32:1.
- **Text muted** #adb5c3 on bg is 9.09:1. On surface it is 8.10:1. Use it for dates, excerpts and metadata.
- **Accent** #c6bbfa (lavender) on bg is 10.62:1. On surface it is 9.46:1. Bg text on accent is 10.62:1. Use accent only for the GitHub action button, the homepage button on the 404 page, the Sloosh viewfinder (its brackets and arrow), the skip link, and the corner marks around the bird in the homepage loop.
- **Line** #7d8698 on bg is 5.12:1. On surface it is 4.56:1. Use it only in tables and form controls, never as a section rule.
- Links in prose use the normal text color with an underline.
- The syntax colors all pass 4.5:1 on surface: text 15.32, comment #9aa3b2 6.57, string #9fd8c9 10.46, keyword #a5c8ff 9.79, function #8fe3e0 11.33, type #b3cdff 10.42, parameter #d9b8ec 9.56, property #a8dcb5 10.80, constant #c6bbfa 9.46. The tweet badge blue #63b3f7 on surface is 7.42:1.

## 3. Type

- **Anybody** is for titles and for post and project links. **Spline Sans** is for all other text, and for the post links on the homepage, so that they stay quieter than the projects. **OpenMono** is only for code. Ligatures are on in code blocks and off in inline code.
- OpenMono is not on npm. `src/assets/fonts` has Regular and Italic from [openmono v1.002](https://github.com/anomalyco/openmono), cut to the characters that code needs. To make each file again: `uvx --from 'fonttools[woff]' pyftsubset OpenMono-Regular.woff2 --unicodes='U+0020-007E,U+00A0-00FF,U+2010-2015,U+2018-201E,U+2022,U+2026,U+20AC,U+2122,U+2190-2193,U+2212,U+2500-257F,U+2713,U+2717' --layout-features='*' --name-IDs='*' --flavor=woff2`.
- Use sentence case. Do not use uppercase labels.
- Titles use weight 600 and tight spacing. The hero is `clamp(44px, 6.65vw, 96px)` at line height 1.05. On phones the homepage hero is `clamp(40px, 13vw, 80px)`. Article titles are smaller, because they are longer.
- Keep long text near 65 to 75 characters wide.
- Long text has a letter spacing of `0.005em`. Code stays at 0, because letter spacing turns its ligatures off.

## 4. Layout

- The page measure is 78rem, with a gutter that shrinks on small screens.
- Sections separate with space and the surface band, never with a rule. Do not put content in cards.
- List rows are full-width links with a surface hover. They stay usable from the keyboard.
- Article side columns stay in view on wide screens. Below 1000px the contents list becomes a disclosure above the text.

## 5. Components

- **Header:** the frame mark and the name, then Projects, Writing, Email and the lavender GitHub button. On the homepage the link for the section in view carries `aria-current`. On the blog index Writing carries `aria-current="page"`. In a post it carries `aria-current="true"`.
- **Action:** a solid lavender button with dark text. Use it for the GitHub link in the header and for the way home on the 404 page.
- **Note:** a surface panel with no border and a 4px radius. Article tips use it.
- **Code block:** light text on surface with a 4px radius, the language name and a Copy button.
- **Loop:** a folded paper bird flies through frame after frame, and each frame keeps one pose of its wings. One loop takes 12 seconds and has no visible start. It plays on its own, stops when it is off the screen, and has a pause button. A visitor can drag it to turn it. This is a pointer extra and shows no new content, so it has no keyboard control. Under `prefers-reduced-motion` it starts as a still picture.

## 6. Rules

- Write in the first person. Be short and plain. Write metadata as running text, for example "11 Sept 2026, 6 min read". Do not join metadata with middots or bullets.
- Introduce the person first, then the projects, then the writing.
- Do not use shadows, gradients, pills, cards, decorative numbers or uppercase eyebrow labels.
- Keep touch targets at 44px for controls. Inline prose links are exempt.
- Keep a visible focus ring on every control.
- Interface motion is 150 to 400ms, opacity and transform only. The homepage loop is the one thing that moves without input. All motion stops under `prefers-reduced-motion`, unless the visitor presses play.
- Links to other sites open in a new tab. Links inside the site stay in the same tab and carry no external arrow.
