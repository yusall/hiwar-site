---
name: Hiwār
description: Coming soon page for an iPhone app where Ustādh Adam teaches Arabic by talking with you. Version 4.
colors:
  lapis: "#1B3DA8"
  lapis-deep: "#16337F"
  lapis-hover: "#2548B6"
  lapis-rule: "#3A59BE"
  reply-tint: "#DCE5FB"
  on-lapis-soft: "#C9D6F7"
  saffron: "#E9A23B"
  cream: "#FFFBF3"
  cream-raised: "#F5EEE0"
  paper-rule: "#E7DFCF"
  ink: "#12141C"
  muted-ink: "#4B5064"
  leaf: "#2F6B45"
  leaf-tint: "#E2EFE0"
  clay: "#B0683F"
  line-strong: "#CDBFA6"
typography:
  display:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "clamp(2.875rem, 1.5rem + 5.6vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.4rem + 3.2vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.037em"
  headline-small:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.3rem + 2vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  wordmark:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.5vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.2
  arabic:
    fontFamily: "Scheherazade New, Geeza Pro, Noto Naskh Arabic, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.55
  arabic-big:
    fontFamily: "Scheherazade New, Geeza Pro, Noto Naskh Arabic, serif"
    fontSize: "clamp(3.5rem, 2.4rem + 5vw, 6.5rem)"
    fontWeight: 400
    lineHeight: 1.5
  arabic-display:
    fontFamily: "Scheherazade New, Geeza Pro, Noto Naskh Arabic, serif"
    fontSize: "clamp(6rem, 3rem + 15vw, 14rem)"
    fontWeight: 400
    lineHeight: 1
rounded:
  corner: "6px"
  gloss: "10px"
  bubble: "22px"
  panel: "28px"
  stage: "32px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "24px"
  lg: "36px"
  xl: "48px"
  edge: "max(1.25rem, calc((100% - 74rem) / 2))"
components:
  bubble-teacher:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.bubble}"
    padding: "10px 18px 13px"
  bubble-you:
    backgroundColor: "{colors.reply-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.bubble}"
    padding: "10px 18px 13px"
  follow-link:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.lapis}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 16px"
    height: "52px"
  follow-link-hover:
    backgroundColor: "{colors.reply-tint}"
    textColor: "{colors.lapis}"
  status-pill:
    backgroundColor: "{colors.cream-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  word-gloss:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.gloss}"
    padding: "7px 11px 8px"
  replay-button:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    size: "44px"
  replay-button-hover:
    backgroundColor: "{colors.lapis-hover}"
  avatar:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.lapis}"
    rounded: "{rounded.pill}"
    size: "44px"
---

# Design System: Hiwār (site v4)

## Overview

**Creative North Star: "Lapis and Paper, and a voice"**

The world is unchanged from v3: the blue and cream of Iznik tiles and illuminated manuscripts as flat modern fields. What v4 adds is life. The page is a set of short, working demos built in HTML, CSS and JS, never screenshots, and almost no words: one short heading per section, and the Arabic and English lines inside the demos. Real voices are the centrepiece: Ustādh Adam, Sara (the learner) and Zayd. A voice shape drawn from the real audio makes "a teacher who talks with you" obvious even with the sound off.

Each demo behaves like the app for a few seconds: something is pressed, it plays out, then it rests with a way to play it again. Passive visitors see the demos press their own controls (a ghost tap); anyone who taps takes over at once.

The owner's banned list is binding everywhere: no decorative gradients, glows or glassmorphism; no sparkle, robot or brain icons and no "AI" label; no emoji; no cards inside cards; no small spaced capital labels above headings; no pastel icon tiles; no repeated information; no hype words; no exclamation marks in labels; no em or en dashes.

## Page structure

1. **Top row.** Wordmark left, "Coming soon to iPhone" status pill right (it jumps to the ending).
2. **Hero.** Headline "Learn Arabic by talking." and one line. Beside it (below it on phones) the lapis stage: Ustādh Adam's portrait with a speaking ring, his name and state, a "Hear him" pill, a voice shape, a chat thread, and the mic. The exchange is five recorded clips: adam-ismi, sara-wrong, adam-nearly, sara-right, adam-ahsanti. On first load it plays once, silently: captions light word by word on each clip's measured timings and the shape follows each clip's measured loudness. Sara's mistake gets a saffron wavy underline, her fix a leaf tick. Any tap (Hear him, the mic, Start again) plays it with sound: Hear him and Start again play all five clips from the top, the mic carries on from Sara's turn. The live analyser drives the shape for whichever clip is playing; Sara's turns draw it in a softer cream (55%).
3. **Inside a lesson.** A pinned scene, three screens of scroll, one beat per screen with soft snapping. Headings: "Tap a word to hear it." / "Your notebook keeps it." / "Chapter by chapter." (the only beat with a line under it: "Finish them all and you'll understand Arabic and speak it.") A rail fills with scroll progress. Each beat's demo plays when it becomes active, then shows a replay button.
   - Tap a word: كَيْفَ حَالُكِ؟ set huge. A ghost finger taps each word in reading order; its gloss opens and the small voice shape plays that slice of Adam's recording envelope. A real tap plays the real slice of his voice.
   - Notebook: the new phrase drops in at the top with a brief lapis wash, the rows below slide down, the count ticks from 2 to 3.
   - Chapter by chapter: as in the app, an illustrated chapter banner sits above the path (Chapter 2, الْعَائِلَةُ: a sand wall with a step, an arched door, a palm, a faceless family of three). The path draws from stop to stop through the chapter's lessons to its exam; each stop pops and fills lapis with a cream check. When the last stop is reached, the banner slides left to Chapter 3, الْبَيْتُ (the door now shows a bed, a wooden shutter on the wall), hinting at the chapters ahead. No minutes or "short sittings" anywhere (owner, 17 Dec 2026).
4. **Call Zayd.** "Between lessons, call Zayd." and a lapis call card: Zayd's portrait, "Ustādh Adam's assistant", the Call button. It plays once by itself when it comes into view: rings pulse out from the portrait ("Calling"), it connects, a clock runs, the voice shape moves while his greeting appears word by word (أَهْلًا يَا سَارَةُ, then the English), then the call ends gently and rests on "Call again". The greeting is his recorded clip (zayd-hello), lit word by word on its timings. The play on scroll is silent; a tap on Call plays his voice.
5. **Coming soon.** A full lapis band: حِوَار very large as one whole word, "Coming soon to iPhone.", four follow pills, a credits link.

## Colours

As v3, plus the two state colours that v3 used without documenting.

- **Lapis** #1B3DA8: fields (hero stage, call card, ending band), the wordmark, the highlighted Arabic, done stops and the drawn path.
- **Deep Lapis** #16337F, **Lapis Hover** #2548B6, **Lapis Rule** #3A59BE (hairlines on lapis).
- **Reply Tint** #DCE5FB: your own bubbles; hover on cream controls on lapis.
- **Soft On Lapis** #C9D6F7: secondary text on lapis.
- **Saffron** #E9A23B: the status dot, and the wavy underline under a mistake. Never a fill or a button.
- **Leaf** #2F6B45: the right-answer tick and the Call button (cream text, 6.3:1). **Clay** #B0683F: the end-call button (icon only).
- **Illustration** (chapter banners only): sky #DCE5FB, sand wall #E6D3AE, palm trunk #7A5A3A, fronds #4F7A4A, wood #9A6B45, ink outlines 1.6px. Flat fills, no gradients, faceless people as in the app.
- **Cream** #FFFBF3 ground, **Raised Cream** #F5EEE0 for the lesson panel, **Paper Rule** #E7DFCF and **Strong Rule** #CDBFA6 hairlines, **Ink** #12141C, **Muted Ink** #4B5064.

Rules kept: lapis is a region, not a badge; every fill is flat; no shadows; no gradients (the chat thread scrolls by whole bubbles instead of fading).

## Typography

Host Grotesk for all Latin, Scheherazade New for all Arabic, always with full harakat.

- **Display** 700, clamp(2.875rem, 1.5rem + 5.6vw, 6rem), line height 0.94, tracking -0.04em. On wide screens min(6rem, 6.1vw) so it never crowds the stage.
- **Headline** 700, clamp(2.125rem, 1.4rem + 3.2vw, 3.75rem), 1, -0.037em. The call heading goes to clamp(3rem, 1rem + 4vw, 5rem) on wide screens.
- **Caption** 500, 1.1875rem (1.3125rem wide), 1.45, -0.01em: Adam's lines in bubbles. Arabic inside a caption is 1.45em and lapis.
- **Said** Arabic 2rem (2.25rem wide): your answers.
- **Arabic big** clamp(3.5rem, 2.4rem + 5vw, 6.5rem): the tap-a-word phrase. **Arabic display** clamp(6rem, 3rem + 15vw, 14rem): حِوَار.
- **Labels** 600, 0.875 to 1rem, sentence case. Clock and counts use tabular numerals.

**The Whole Word Rule.** Arabic is never split into letters or animated per character, because that breaks the joining. Arabic moves only as whole words (each in its own span) or whole lines, always with dir="rtl". SplitText is applied to English headings only.

## Layout

Fluid edge max(1.25rem, (100% minus 76rem) / 2) with safe-area insets. Phones: one column; the hero stage is full bleed. From 48rem the stage is a 32px-radius card. From 64rem: the hero is two columns (text, then a stage of min(38rem, 50%)); the lesson is two columns (beat list with a vertical rail, then the panel); the call is two columns; the ending puts حِوَار on the right. The lesson pins for 100svh. Touch targets are 44px or more; the mic is 76px, the call button 56px tall.

## Motion

Everything animates transform and opacity only, plus a canvas voice shape and the path's stroke offset. GSAP 3.15 drives sequences, ScrollTrigger drives the pin and scroll entrances, SplitText splits English headings. Scrolling is always the browser's own, so it runs at the screen's full refresh rate.

**Easings.**
- `expo.out` for entrances and heading words (the page's signature: fast start, long soft landing).
- `power3.out` for arrivals inside demos (bubbles, words, rows), magnetic pull, thread scrolling.
- `back.out(2.2 to 2.6)` only for small rewards: the tick, a path stop popping.
- `elastic.out(1, 0.45)` only for a magnetic control springing home.
- `power2.inOut` for the path drawing and snapping. CSS presses use cubic-bezier(.34, 1.4, .64, 1) on a registered `--s` scale.

**Timings.**
- Hero entrance: headline words rise from their line masks, 1.1s, 70ms stagger; the lead fades up at 0.45s; the stage rises 40px from 0.98 scale at 0.3s over 1.2s; Adam's portrait and name slide in at 0.6s. Adam starts speaking at 0.9s.
- Captions: each word lights when the recording reaches it (timings measured from the audio); unlit words sit at 28% opacity. Lines without a recording light at about 0.14s plus 45ms a letter, 0.62s for an Arabic word.
- Bubbles arrive in 0.55s from 14px below and 0.96 scale, from their speaker's corner. Your Arabic words appear one by one, 380ms apart. The thread scrolls by whole bubbles in 0.6s.
- Voice shape: 41 rounded bars, bell shaped so the middle is tallest, a ripple travelling outwards about 14ms a bar. Bars rise fast (45% a frame) and fall slowly (16%). Live audio uses a 256-point analyser with low frequencies at the centre. The speaking ring around Adam scales with his loudness (up to 1.28) and fades in with it.
- Mic turn: a cream ring pulses out to 1.55 scale over 1.5s while it waits.
- Lesson beats: the old scene leaves in 0.45s (fade and 30px up), the new one arrives after 0.25s in 0.7s (expo). Pin length three screens; snap points at each beat's middle.
- Call: rings pulse out to 1.7 scale over 1.4s, 0.45s apart, for 2s; greeting words rise in (0.4s) on the clip's timings; ends 2.6s after the greeting.
- Chapter banner: the path draws one segment in 0.6s (power2.inOut), stops pop with back.out; then the banner slides a full width in 0.9s (expo.inOut) and the new chapter label rises in after 0.35s. Reduced motion: a 0.5s crossfade.
- Presses: scale to 0.95 in 90ms, spring back in 240ms. Magnetic pull up to 10px on fine pointers only.

**Interruption.** Each demo runs one sequence at a time; a new tap cancels the old one at its next pause. Only one voice plays at once. Audio stops when the tab is hidden. Audio never plays before a tap (Web Audio is unlocked on the tap; `navigator.audioSession` is set to playback so iPhones play it with the ring switch on silent).

**Reduced motion.** No pin, no SplitText, no magnetic pull, no finger, no rings. The lesson becomes three stacked cards, each with its own heading and replay, playing when scrolled into view. Captions still light word by word and bubbles still appear, as fades only. The voice shape becomes a still shape that appears and disappears. Every demo still works.

## Components

- **Bubbles:** 22px radius with one 6px corner on the speaker's side. Adam cream, you reply tint.
- **Hear him:** cream pill on lapis, lapis label and speaker icon; shows a stop icon while playing (aria-pressed).
- **Mic / Start again:** 76px cream circles in the same spot; the label below names the state (Answer in Arabic, Your turn, Listening, Start again).
- **Gloss:** ink pill with a small pointer, opens above the tapped word.
- **Replay:** 44px cream circle with a hairline, bottom right of a scene, shown when the scene has finished.
- **Call / End:** leaf pill "Call Zayd" (then "Call again"); clay 72px circle to end.
- **Follow pills:** cream on lapis, 52px tall, 2 by 2 on phones, a row on wider screens.

## Do's and Don'ts

Do let the demos carry the page; keep headings to a few words; animate Arabic by whole words only; keep every demo working without sound and under reduced motion; keep page weight low (about 380 KB before audio).

Don't add paragraphs or feature lists; don't fake audio for any line without a recording; don't mention price or free (owner, 17 Dec 2026); don't animate layout properties; don't autoplay sound; don't break any rule on the banned list.
