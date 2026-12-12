---
name: kapadiya.net
description: Light, illustrated personal site — the Desk design system
colors:
  paper: "#fdfcf5"
  ink: "#133a35"
  ink-soft: "#4b675b"
  orange: "#ef6324"
  burnt: "#b73803"
  yellow: "#ffde6c"
  note: "#ffedab"
  note-code: "#fff8dc"
  tint: "#f1f1e4"
  line: "#b9c6b8"
  line-soft: "#cfd8cb"
  pin-border: "#1d3026"
  pin-active: "#143c30"
  note-ink: "#233023"
  code-text: "#f4f1e4"
  code-muted: "#a9c2b7"
  code-string: "#bfe29a"
  code-keyword: "#ffa07a"
  code-function: "#8fdde0"
  code-type: "#b3cdff"
  code-parameter: "#f5b8d2"
  code-property: "#ffc68a"
  code-punctuation: "#c6d4ca"
  tweet-blue: "#1d9bf0"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontSize: "clamp(40px, 5.45vw, 85px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  articleTitle:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontSize: "clamp(35px, 4.9vw, 76px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  heading:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontSize: "clamp(27px, 2.5vw, 36px)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  listTitle:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontSize: "clamp(23px, 2.1vw, 33px)"
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: "-0.025em"
  contentsTitle:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontSize: "19px"
    fontWeight: 800
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Hanken Grotesk Variable, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.44
  prose:
    fontFamily: "Hanken Grotesk Variable, sans-serif"
    fontSize: "clamp(17px, 1.3vw, 19px)"
    fontWeight: 500
    lineHeight: 1.65
  small:
    fontFamily: "Hanken Grotesk Variable, sans-serif"
    fontSize: "15px"
    fontWeight: 500
  code:
    fontFamily: "Geist Mono Variable, monospace"
    fontSize: "14.5px"
    fontWeight: 450
    lineHeight: 1.65
  ogTitle:
    fontFamily: "Bricolage Grotesque"
    fontSize: "70px"
    fontWeight: 800
  ogTitleLong:
    fontFamily: "Bricolage Grotesque"
    fontSize: "54px"
    fontWeight: 800
  ogBrand:
    fontFamily: "Bricolage Grotesque"
    fontSize: "28px"
    fontWeight: 800
  ogBody:
    fontFamily: "Hanken Grotesk"
    fontSize: "25px"
    fontWeight: 400
  ogMeta:
    fontFamily: "Hanken Grotesk"
    fontSize: "22px"
    fontWeight: 400
rounded:
  code: "5px"
  box: "9px"
  button: "30px"
  round: "100%"
components:
  button:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "14px 24px"
  note:
    backgroundColor: "{colors.note}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "18px 22px"
  code-block:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.code-text}"
    rounded: "{rounded.box}"
    padding: "20px 22px"
---

# Design System: kapadiya.net

## 1. Overview

**Creative direction: "The Desk"**

A seal sits at a desk full of books, cables and plants. The site is light, warm and personal, and it reads like a person talking. Every page uses the same design.

- `src/layouts/Base.astro` is the one page shell: header, main, footer.
- `src/assets/styles/global.css` holds the tokens, the reset, the button and the long-form text styles (`.prose`).
- Page styles live in each `.astro` file. There is no CSS framework.

## 2. Color

- **Paper** #fdfcf5 is the background of every page. **Ink** #133a35 is the text.
- **Ink soft** #4b675b is for dates, tags and other small details.
- **Orange** #ef6324 marks the full stop after a page title, link underlines in text, and the current page in the header. It is too light for text.
- **Burnt** #b73803 is the hover color and the list marker color.
- **Yellow** #ffde6c is for the pins and for controls on ink. **Note** #ffedab is for notes and tips.
- **Tint** #f1f1e4 is the background of inline code and quotes.
- **Line** #b9c6b8 separates page sections. **Line soft** #cfd8cb separates items in a list.
- The syntax colors and the tweet badge blue stay inside code blocks and tweets.

## 3. Type

- **Bricolage Grotesque** is for titles and for post and project links. **Hanken Grotesk** is for all other text. **Geist Mono** is only for code.
- Use sentence case. Do not use uppercase labels.
- Titles are heavy and tight: weight 800, line height 1, letter spacing -0.04em.
- Keep long text below about 760px wide.

## 4. Layout

- The page is at most 1510px wide.
- On wide screens, sections have two columns: 34% for the heading, the rest for the content. They become one column below 840px. Articles change below 1000px.
- Separate sections with one hairline. Do not put content in cards.
- Article and blog index side columns stay in view while the reader scrolls.

## 5. Components

- **Header:** the seal avatar and the site name, then Projects, Blog and Email. It scrolls away with the page.
- **Button:** a solid ink pill with white text. It turns burnt on hover. Use one per view.
- **Note:** a yellow box with a 2px ink border and a 9px radius. The homepage pins and the article tips use it.
- **Code block:** light text on ink with a 9px radius, the language name and a Copy button.
- **Illustration:** the seal at its desk. It is on the homepage, the 404 page and the social preview images. It is the only decoration.

## 6. Rules

- Write in the first person. Be short and plain.
- Introduce the person first, then the projects, then the blog.
- Do not use shadows, gradients or scroll effects.
- Keep a visible focus ring on every control: ink on paper, yellow on ink.
- Motion is small hover and open states, plus the quiet homepage scene in `DeskScene.astro`: the seal breathes and dozes off, the last lines of code type themselves, and the coffee steams. Do not add more. All of it stops under `prefers-reduced-motion`.
- Links to other sites open in a new tab.
