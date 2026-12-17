---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: coming soon page (index.html), v4

Mode: Persuade. Audience: phone visitors from a social bio link. Action: follow one of four channels. Proof: Ustādh Adam's real recorded voice, and small working demos of what the app really does. Constraints: one page, honest copy, no invented claims, no screenshots or images of the app (every demo is built in HTML, CSS and JS), audio never autoplays, total weight under about 400 KB excluding fonts.

## Direction contract

THESIS: The page is a lesson. Its first viewport shows Ustādh Adam, the teacher at the core of the app, speaking with his real voice and helping you answer, as one lesson turn from the app. It refuses the category default of mascot, claymorphism, phone mock-ups and a feature-card grid.

OWN-WORLD: Lapis and paper, after the blue and cream of Iznik tiles and illuminated manuscripts, rendered as flat modern fields. Cream #FFFBF3 ground, lapis #1B3DA8 fields that own whole regions (the lesson stage and the closing band), cream-2 #F5EEE0 paper panels for the demos, blue tint #DCE5FB, ink #12141C, saffron #E9A23B for light and reward (the speaking ring, done stops, the current part), leaf #2F6B45 for right answers, clay #B0683F for ending a call and a wrong pair. Host Grotesk for headlines and text, Scheherazade New for Arabic. People are drawn flat and faceless, as in the app. Hairline rules, pill buttons, round mic buttons.

STORY: The visitor presses "Hear Ustādh Adam" and hears his real voice while the caption follows word by word; presses the mic, sees the listening state, sees what was heard, and gets a gentle correction, then a "well done". Below, six plain points, five with a demo they can tap: see what each word means, hear a question and answer it, call Ustādh Adam (who remembers the last lesson), a notebook that fills and a quick match revision, a chapter path to step along. Then follow along for news.

FIRST VIEWPORT: Mobile: wordmark and "Coming soon to iPhone" status in a top row; a two line headline; a lead of two sentences; then a full-bleed lapis stage with the part bar, the teacher card (portrait, name, speaking state, caption, "Hear Ustādh Adam"), "Your turn", the mic and a preview note. Desktop: headline and lead on the left, the lapis stage on the right running to the viewport edge.

FORM: Brief-pinned lesson stage. seed: none (pinned). World pinned by the owner in the v2 round: "Can we make it more of a blue and cream color theme? Much more of a lighter cream color as well." Experience pinned by the owner, 17 Dec 2026: "what we need is something more accurate to the selling point of the app and that's the actual teacher itself able to speak to user so we need to make that apparent and clear and more accurate to how the app has it, and possibly animational demos for majority of features" and "I don't want screenshots by the way I want it interactive and on the website itself and animations etc". Signature interaction: hear Adam, then answer with the mic. Motion grammar: transform and opacity only; caption words brighten in time with the audio; reply words rise in with a 70ms stagger; listening rings scale out from the mic; stars pop when a part is done; presses scale to .97 or .94; scroll-driven reveals on the points; all decorative motion off under reduced motion, every demo still works.

HONESTY: Show only what the app does. Zayd, Ustādh Adam's assistant, takes the live call between lessons (owner, 17 Dec 2026); his call greeting is a recorded clip (ElevenLabs, owner's account); every demo line now has real audio (Adam, Sara, Zayd), played only after a tap. The demos are previews: the microphone is never switched on, and the page says so.

V4 (owner, 17 Dec 2026): "I don't want loads of words and descriptions I just want some cool cool demos"; each demo plays like the app for a few seconds, then rests with a replay. GSAP, ScrollTrigger, SplitText and Lenis are vendored in vendor/ (licences in LICENCES.md). Motion and structure are in DESIGN.md.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
