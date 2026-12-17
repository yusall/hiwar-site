---
name: Hiwār
description: Coming soon page for an iPhone app that teaches Arabic through real conversations.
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
  typing-dot: "#7A8199"
typography:
  display:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.55rem + 5.2vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Host Grotesk, Host Grotesk Fallback, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.5rem + 2.6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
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
  arabic-display:
    fontFamily: "Scheherazade New, Geeza Pro, Noto Naskh Arabic, serif"
    fontSize: "clamp(5rem, 3rem + 9vw, 9rem)"
    fontWeight: 400
    lineHeight: 1
rounded:
  corner: "6px"
  gloss: "10px"
  bubble: "22px"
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

# Design System: Hiwār

## Overview

**Creative North Star: "Lapis and Paper"**

Hiwār is drawn after the blue and cream of Iznik tiles and illuminated manuscripts, rendered as flat modern fields. A warm cream ground carries the reading, and solid lapis fields own whole regions of the page: the conversation stage and the closing band. Nothing in between is boxed. The page is a conversation first, so the chat bubble is the system's core shape and Arabic is set large, fully vowelled, and given room.

Density is calm and low. One idea per section, generous vertical rhythm, a single column on phones and a two column split on desktop where words sit left and the lapis stage runs to the right edge. Depth comes from colour fields and hairline rules, never from shadow. Motion is small and conversational: typing dots, then a bubble rising from its speaker's corner.

The owner's banned list is binding on every surface: no decorative gradients, glows or glassmorphism; no pastel icon tiles; no cards inside cards; no small spaced capital labels above headings; no repeated information; no emoji; no hype words; no "AI" label; no exclamation marks in labels; no em or en dashes in any copy.

**Key Characteristics:**
- Cream ground, lapis fields that own whole regions, one saffron dot.
- Chat bubbles with one squared corner on the speaker's side.
- Host Grotesk, tight and bold for headlines; Scheherazade New for all Arabic, always with full harakat.
- Flat. Hairline rules and colour fields instead of shadows.
- Pill shapes for links and status; circles for avatar and replay.

## Colors

A two colour world, lapis and cream, with ink for reading and a single warm accent.

### Primary
- **Lapis** (#1B3DA8): The field colour. Fills the conversation stage and the closing band edge to edge, sets the wordmark and the highlighted hero word, and is the text colour of follow links on cream. Also the selection colour on cream.
- **Deep Lapis** (#16337F): Declared darker step of lapis, held in reserve for pressed or darker field states.
- **Lapis Hover** (#2548B6): One step lighter, the hover fill of circular controls on a lapis field.
- **Lapis Rule** (#3A59BE): Hairline rules and outlines that sit on lapis (chat header divider, replay ring, closing note rule).
- **Reply Tint** (#DCE5FB): Your own replies in the chat, and the hover or pressed fill of cream pills on lapis.
- **Soft On Lapis** (#C9D6F7): Secondary text on lapis (teacher role, hint line, closing note).

### Secondary
- **Saffron** (#E9A23B): The one warm note. Used as the status dot and as the selection colour inside lapis regions. Never a fill, never a button.

### Neutral
- **Cream** (#FFFBF3): Page ground, teacher bubbles, follow pills, avatar, text on lapis. Also the browser theme colour.
- **Raised Cream** (#F5EEE0): The status pill fill, one quiet step off the ground.
- **Paper Rule** (#E7DFCF): Hairline borders and dividers on cream.
- **Ink** (#12141C): Headlines and body text on cream, and the word gloss fill.
- **Muted Ink** (#4B5064): Lead paragraph, point descriptions, English lines under Arabic.
- **Typing Dot** (#7A8199): The three typing dots inside the teacher's bubble only.

### Named Rules
**The Field Rule.** Lapis is a region, not a decoration. It fills whole bands that run to the viewport edge; it does not appear as small boxes, badges or tiles on cream.

**The One Saffron Rule.** Saffron appears once per view, as a small dot or as text selection inside lapis. Its rarity is the point.

**The Flat Colour Rule.** Every fill is a single flat colour. Transparent tints of lapis (12% and 8% alpha) are allowed only as state washes on tappable Arabic words.

## Typography

**Display Font:** Host Grotesk (with a metric matched Arial fallback, then system-ui)
**Body Font:** Host Grotesk
**Arabic Font:** Scheherazade New (with Geeza Pro, Noto Naskh Arabic)

**Character:** A crisp, slightly condensed grotesk set bold and tight for headlines, paired with a classical naskh for Arabic that is always larger than the English around it. The Latin is modern and plain; the Arabic carries the warmth.

### Hierarchy
- **Display** (700, clamp 2.75rem to 5.5rem, line height 0.98, tracking -0.035em): The single hero headline, balanced, at most 11 characters wide.
- **Headline** (700, clamp 2.125rem to 3.5rem, 1.02, -0.03em): Section headings on cream.
- **Headline small** (700, clamp 1.75rem to 2.75rem, 1.05, -0.03em): The heading inside the closing lapis band.
- **Title** (600, 1.3125rem, 1.25, -0.015em): Point titles; also the teacher's name at 1.0625rem.
- **Wordmark** (700, 1.375rem, 1, -0.02em): "Hiwār" in lapis, top left.
- **Lead** (400, clamp 1.125rem to 1.3125rem, 1.5): The one sentence under the hero headline, max 30rem.
- **Body** (400, 1.0625rem, 1.55): Paragraphs, max about 34rem.
- **Label** (600, 0.875rem, 1.2): Status pill, word gloss. Sentence case.
- **Arabic** (400, 1.875rem, 1.55; 2.375rem on desktop): Every Arabic line in a bubble, right aligned, fully vowelled.
- **Arabic display** (400, clamp 5rem to 9rem, 1): The closing حِوَار in the lapis band.

### Named Rules
**The Harakat Rule.** Arabic is always set in Scheherazade New with full harakat, never in the Latin face and never unvowelled.

**The Arabic Leads Rule.** Where Arabic and English sit together, Arabic is the larger line and comes first; the English sits beneath in muted ink at 0.9375rem (1rem on desktop).

**The Sentence Case Rule.** All labels are sentence case at normal tracking. No uppercase spaced labels anywhere.

## Layout

Phones get one column. Content is inset by a fluid edge, max(1.25rem, (100% minus 74rem) / 2), which also respects safe area insets, so the page centres at 74rem on wide screens. Lapis regions ignore the inset on their outer side and bleed to the viewport edge.

From 64rem up, the hero and the points section share one grid: a text column up to 31rem, a gutter of clamp(3rem, 6vw, 6rem), then a flexible column. In the hero the lapis stage takes the right column and runs to the right edge; in the points section the heading sticks at 3rem from the top while the list scrolls beside it, and each point becomes a two column row (title, then description at 1.25 times the width).

Spacing rhythm: 0.75rem gaps between bubbles and pills, 1.5rem between a heading and its content, 2.25rem between hero text and stage on phones, and section padding of clamp(4.5rem, 10vw, 8rem). Tap targets are at least 2.75rem (44px); follow pills are 3.25rem (52px) tall. Follow links sit in a 2 by 2 grid on phones and a row of four on desktop.

## Elevation & Depth

This system is flat. There are no box shadows anywhere. Depth is conveyed by colour fields (cream ground versus lapis region), by the reply tint against cream bubbles, and by 1px hairline rules (Paper Rule on cream, Lapis Rule on lapis). The only element that floats is the word gloss, and it floats by being ink on cream with a small pointer, not by a shadow.

### Named Rules
**The No Shadow Rule.** Surfaces never cast shadows. If something needs to separate, change its fill or draw a hairline.

## Shapes

Soft, conversational corners on anything that speaks, full pills on anything you tap, and square edges on regions. Chat bubbles are 22px round with one corner squared to 6px on the speaker's side (bottom left for the teacher, bottom right for you), and the typing indicator matches the teacher's shape. Links, the status chip and the replay control are full pills or circles. The desktop stage is rounded 32px on its left corners only, because its right side runs off the page. Lapis bands on phones have no radius. The favicon is the same lapis with a cream Arabic letter in a 15/64 rounded square.

### Named Rules
**The Speaker's Corner Rule.** Every bubble has exactly one squared corner, at the bottom on its speaker's side. Bubbles grow from that corner when they appear.

## Components

### Buttons
- **Shape:** Full pill (999px) or circle.
- **Follow link (primary action):** Cream pill on lapis, lapis label at 600 weight 1rem, brand icon 1.25rem to its left, 52px tall, 12px by 16px padding.
- **Hover / Focus:** Hover fills with reply tint (fine pointers only). Press scales to 0.97 and fills with reply tint, 120ms. Focus is a 3px cream outline offset 3px.
- **Replay (circular):** 44px circle, transparent with a 1px Lapis Rule ring, cream icon. Hover fills Lapis Hover; press scales to 0.94. Hidden under reduced motion, since the conversation is already fully shown.
- **Jump link (tertiary):** Lapis text at 600 with a 1.5px underline at 35% lapis, offset 0.3em, and a down arrow. Underline goes solid on hover; the arrow nudges down 2px on press.

### Chips
- **Status pill:** Raised cream fill, 1px Paper Rule border, ink label at 600 0.875rem, with an 8px saffron dot. States a fact ("Coming soon to iPhone"). Not interactive.

### Cards / Containers
- **None.** Content sits directly on cream or lapis. The six points are an open list divided by hairlines, not cards.

### Navigation
- **Top row:** Wordmark left, status pill right, no menu. The page's only navigation is the jump link down to the closing band.

### Chat Stage (signature)
A lapis region holding a chat header (cream circle avatar with a lapis initial, teacher name and role, replay control) above a hairline, then the bubbles. Teacher bubbles are cream, your replies are reply tint. Each bubble holds an Arabic line and its English beneath.

### Tappable Arabic Word (signature)
Each Arabic word is a button with a 1.5px dotted underline at 45% lapis. Tapping opens a gloss above it: ink pill, cream label at 600 0.875rem, 10px radius, with a small rotated square pointer. While open the word turns lapis on a 12% lapis wash. Escape or a tap elsewhere closes it.

### Motion
- **Easing:** One curve, cubic-bezier(.23, 1, .32, 1), for every movement. Plain ease for colour changes (150ms).
- **Conversation:** Typing dots appear first (150ms fade, 220ms scale from 0.96), blink on a 1s cycle staggered 0.15s, then the bubble fades in over 200ms and rises 8px from 0.97 scale over 280ms from its speaker's corner. Your reply follows after a 450ms pause.
- **Scroll reveals:** Point rows rise 1.25rem and fade in, and their top hairline draws from the left, driven by scroll position where supported.
- **Gloss:** 120ms fade and 160ms rise from 0.96 scale.
- **Reduced motion:** All of it off. The conversation shows complete, the gloss appears without movement, and press scales are removed.

## Do's and Don'ts

### Do:
- **Do** let lapis fill whole regions that run to the viewport edge.
- **Do** set every Arabic word in Scheherazade New with full harakat, larger than the English beside it.
- **Do** give every bubble one squared corner (6px) on its speaker's side and grow it from there.
- **Do** separate with 1px hairlines (#E7DFCF on cream, #3A59BE on lapis) instead of shadows or boxes.
- **Do** keep tap targets at least 44px and every press response under 160ms.
- **Do** keep all motion off under reduced motion, with content fully shown.
- **Do** meet WCAG AA contrast for all text, including soft text on lapis.

### Don't:
- **Don't** use decorative gradients, glows or glassmorphism.
- **Don't** add box shadows to any surface.
- **Don't** use pastel icon tiles, or cards inside cards.
- **Don't** put small spaced capital labels above headings.
- **Don't** repeat the same information on one view.
- **Don't** use emoji, hype words, an "AI" label, or exclamation marks in labels.
- **Don't** use em or en dashes in any copy.
- **Don't** use saffron as a fill, a button or a second accent.
