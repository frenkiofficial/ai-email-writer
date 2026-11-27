<!-- Built by @frenkiofficial — https://github.com/frenkiofficial -->
# AI Email Writer

Write professional emails in seconds. Pick a purpose, a tone and a length,
fill in a few details, and get 3 subject lines plus a complete email body —
ready to copy and send.

Live demo: https://frenkiofficial.github.io/ai-email-writer/

## Features

- **8 email purposes** — Follow-up, Introduction, Apology, Promotion, Thank you,
  Job application, Meeting request, Quote / Proposal
- **4 tones** — Formal, Friendly, Persuasive, Short & direct
- **3 lengths** — Short, Medium, Detailed
- **3 subject-line options** per email — tap to pick, one click to copy
- **Copy buttons** for the subject line and the full email body
- **Fill example** — one click loads a realistic example and generates it
- **Draft history** — every generated draft is saved in your browser
  (localStorage); click any draft to reload it and edit again
- **100% client-side** — no API keys, no server, no data leaves your browser
- **Template-based generation** with varied phrasing per purpose + tone,
  so the output reads like a real professional email — not lorem ipsum
- **Dark mode** follows your system preference; responsive on mobile

## How to use

1. Choose the purpose of your email.
2. Pick a tone and a length.
3. Fill in the recipient, your name and role, key points (one per line),
   and an optional offer / call to action.
4. Press **Generate email**.
5. Tap a subject line to select it, then **Copy subject** / **Copy email**.

## Files

- `index.html` — page structure
- `styles.css` — modern minimalist styling (light + dark mode)
- `data.js` — all email templates and phrasing (`EMAIL_DATA`)
- `app.js` — generation logic, copy, history (only `ew-*` names, so it never
  collides with `data.js` in the shared global scope)

## Built by

[@frenkiofficial](https://github.com/frenkiofficial)
