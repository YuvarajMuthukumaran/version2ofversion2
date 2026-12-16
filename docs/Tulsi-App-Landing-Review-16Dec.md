# Tulsi Healthcare app landing page: review pack, 16 Dec 2026

The landing page (`tulasi-app-launch-v2-gg`) has been rebuilt from scratch to follow `Tulsi-Healthcare-Redesign-Prompt.md`.

- **Status:** local only. Nothing is committed, pushed or deployed. No messages were sent.
- **Preview:** `python -m http.server 8753` in the repo folder, then open http://localhost:8753/
- **Review board:** http://localhost:8753/review/compare.html

## 1. Release blockers

| # | Blocker | Owner | What is needed |
|---|---|---|---|
| 1 | **Care-team phone number.** The "Call our care team" link dials +91 88000 00255. That number comes from the tulasihealthcare.com header and is **not verified** as the care-team line. | Care team / Yuvaraj | Confirm the number, or give the right one. |
| 2 | **Store links.** Both App Store and Google Play badges point to `#download`, because no store URLs exist yet. | Yuvaraj | Add the live store URLs. |
| 3 | **Test data in the doctor directory.** Step 1 shows the Psychology tab, the cleanest view. Problems seen in the app: "Yuvraj" may be a test profile, Manju Kumari shows "null years of experience" (visible at the bottom of the capture), "Dr Pooja Sharma" has tags "abc def", "Dr Jyoti" shows null, and there is a "QA Test Doctor". The Psychiatrists tab lists Dr. Nikita first, so it was not used. | App team | Clean the directory data, then recapture step 1. |
| 4 | **Library test content.** The library has a "testing" Today's Pick and a "testing" article. The full-library capture was filtered and scrolled to avoid them. | App team | Remove the test content. |
| 5 | **FAQ answers.** Five of the six answers are new wording based on app screens. | Clinical lead / Nida | Approve, or edit. |
| 6 | **Assessment disclaimer** ("An assessment is a screening tool … It doesn't diagnose anything on its own.") is new wording. | Clinical lead | Approve. |

Also to confirm (not blockers):

- The booking capture shows **"Confirm & Pay ₹1000"** and **"HIPAA Encrypted Booking"**. HIPAA is a US law, so check that the claim is acceptable to show on a public page.
- Anu's profile shows **1516 patients** and **8 years**. Anu should confirm the profile.

## 2. Change log

**Hero**
- New headline, "Your mind in good hands", on one line from 1024 px up (checked at 1024 and 1440).
- New supporting line: "Care from Tulasi Healthcare, now in your pocket."
- The store badges sit directly below the supporting line.
- Removed: the "The Tulasi Healthcare app" label, the byline, the meta line, the long lede, the "see what's inside" link and the 3D hands.
- New home screen capture from Anu's complete account ("Welcome, Anu"). It has no "Finish setting up" card and no test names.

**Consultations** (moved up, right after the hero)
- Label and headline kept. The intro is the spec's wording.
- Three static numbered steps, each with its own capture:
  1. Find a doctor: empty search, filters visible, several doctors.
  2. Dr. Anu Yadav's full profile.
  3. The same doctor's booking screen.
- No carousel and no video. White space reduced: the full phone shows in each card.
- One link, "Call our care team", with the line "Not sure where to start? Our care team can help you decide." It is a `tel:` link (see blocker 1).

**Caregivers, with SOS** (straight after Consultations)
- V2 copy: "Someone you trust, on your terms." and the invite line.
- V4 orbit animation, with two orbiting markers (someone you trust, your care team) and a legend.
- New capture of the app's own "Add a Caregiver" form, showing relationship chips and permissions set as a mix: two Shared, four Private.
- **Bubble offset fixed.** The highlight is now positioned from the measured row centres of the capture (68.1% to 94.6% of the screen height), so it steps exactly from row to row. Checked live: it landed on the "Sleep & Weight Trends" row.
- SOS now sits inside this section, with only the behaviour stated on the old page (caregiver set up first, alerts Tulasi and chosen contacts with one tap) and the emergency disclaimer.
- Removed: the standalone SOS block and the "Privacy and security" section. The privacy policy link stays in the footer.

**Check-ins**
- Four cards in the spec's order:
  - "How are you feeling today?"
  - "Say it however you want."
  - "How did you sleep?"
  - "Slow down."
- New captures. The mood recording is Anu's dial moving there and back, so it loops with no jump.
- Breathing now uses a new 16-second recording of one complete box-breathing cycle: in 4, hold 4, out 4, hold 4. The old clip stopped at 3 and cut to the library.
- The breathing square and its cue take their timing from the recording. When it starts, resumes or loops, they re-sync, so the square never shows a different step from the phone.
- The visuals above the phones are centred (spec: "if the components are kept, centre all of them").
- New "Pause animations" / "Resume animations" button. It stops every CSS loop and both recordings.
- The library is no longer part of this row.

**Learning library and assessments**
- Heading: "Learning that fits your care."
- Two captures: "Chosen for you" (the For you tab) and "Full library" (filtered to Understanding Mental Health).
- A compact assessments card with the screening disclaimer and a capture of the Assessments list (PHQ-9, GAD-7 and others).
- **Who assigns resources:** the app labels one group "From your care team" and the other "Chosen for you – Based on your mood, sessions & goals". The copy follows those labels: the care team, not caregivers.

**FAQ**
- Six questions: who can use it, booking, caregiver sharing, SOS, assessments, library resources. The structured data matches.
- A "Contact Tulasi" link to the website follows.

**Download and footer**
- A compact "Take the first small step today." band with the badges and a support link.
- No hands: the logo with cupped hands was removed from this band.
- Footer section links follow the new order. The "The app" nav wording is unchanged.

**Housekeeping**
- Removed unused files:
  - `js/hands.js`
  - booking, journal, library and assessment recordings
  - SOS, security, slot and old breath stills
- CSS and JS cache versions restamped with `tools/stamp.py`.
- `.vercelignore` keeps `review/`, `tools/` and the README out of deployment.
- README updated.

## 3. Verification

| Check | Result |
|---|---|
| 1440 × 900 | Headline on one line. No console errors. No broken images. |
| 1024 × 768 | Headline on one line (text 409 px in a 515 px column). No horizontal scroll. |
| 768 × 1024 | No horizontal scroll. Headline on one line. |
| 375 × 812 | No horizontal scroll (page width 375). This needed a fix: the orbit arm was pushing the page to 395 px. The caregiver legend was also fixed. Hero, caregiver and download blocks checked by eye. |
| Breathing loop | Sampled every 2 s across a full loop. The cue on the page matched the recording's step every time (9 of 9). |
| Scroll away and back | Recordings and loops pause off screen. On return the breath re-syncs (cue matched the recording). |
| Pause / resume | Both recordings pause and stay frozen, and CSS loops pause. The button label and `aria-pressed` update. On resume the breath re-syncs. |
| Reduced motion | `boot.js` only adds the `motion` class when reduced motion is off. Without it there are no reveals, no loops, no autoplay, and the pause button is hidden. This is from reading the code. The headless screenshots used forced reduced motion and show every section static and complete. |
| Direct calling | "Call our care team" is a single `<a href="tel:+918800000255">` with a full accessible name and a visible focus ring. The number is unverified (blocker 1). |
| Store and booking links | Store badges go to `#download` (blocker 2). Booking links in the header and footer are unchanged (goravgupta.com/contactus/#book). |
| Alt text | Every capture has descriptive alt text. Decorative visuals are `aria-hidden`. The orbit phone has empty alt, because the permission list is repeated in text next to it. |
| Keyboard and focus | Native links, buttons and `<details>`. Focus rings on the call card and the pause button. |
| Not tested | Tab-switch behaviour (relies on the browser pausing hidden media). A formal contrast audit (colours unchanged from the existing palette, except the new SOS tag #a8261b on #fdebe9). Real iOS Safari. |

**Screenshots** (in `outputs/screenshots/`):

- `landing-768.png`, `landing-1024.png` and `landing-1440.png`: full page, static.
- `checkin-comparison-board.png`

There is no 375 file, because headless Edge can't render that narrow. The 375 check was done in the browser pane.

## 4. Check-in comparison board

`review/compare.html`, rendered in `screenshots/checkin-comparison-board.png`.

- **A** is the page as built.
- **B** is the experiment: no visuals on mood and journal, the sleep clock centred, breathing as the baseline.

**Recommendation: A.**
- B leaves an empty gap above two phones, or puts the four phones at different heights.
- The mood and sleep visuals act as a preview of the control just below them.
- The board is not linked from anywhere, carries `noindex`, and is excluded from deploys.

## 5. Copy inventory

Every piece of visible copy is listed below. **No AI detector was available in this session, so every row marked New or Edited is "Pending detector review".** Nothing was run through a detector, and no result is claimed.

Source key:
- **Spec:** wording given in the redesign prompt.
- **App:** words shown in the app.
- **Kept:** unchanged from the previous page.
- **New:** written in this pass.

| Section | Copy | Source | Detector |
|---|---|---|---|
| Hero | Your mind in good hands | Spec | n/a |
| Hero | Care from Tulasi Healthcare, now in your pocket. | Spec | n/a |
| Consult | When you need to talk to someone. | Spec | n/a |
| Consult | Find a psychiatrist or psychologist, get to know them and choose a time that works for you. | Spec | n/a |
| Consult | Search by name or specialty. / Explore a doctor's profile. / Book a time that suits you. | Spec | n/a |
| Consult | Start from the full list of doctors, or narrow it to psychiatrists or psychology. | New | Pending detector review |
| Consult | Read about their training and approach, the concerns they treat and their years of experience. | New | Pending detector review |
| Consult | Choose video, audio or in clinic, then a date, a length and an open slot. | New | Pending detector review |
| Consult | Not sure where to start? Our care team can help you decide. / Call our care team | Spec | n/a |
| Care | Someone you trust, on your terms. / Invite a parent, partner, child, sibling, friend or guardian. You choose exactly what they can see, and you can stop access anytime. | Spec (V2) | n/a |
| Care | Permission names (Appointments & Visits … Health Records) | App | n/a |
| Care | Someone you trust sees only what you share / Your care team of psychiatrists and psychologists | New (legend) | Pending detector review |
| Care | Help, one tap closer. Set up a caregiver first. Then SOS alerts go to Tulasi and the contacts you choose, with one tap. | Kept (behaviour), edited wording | Pending detector review |
| Care | If you're in immediate danger, please contact your local emergency services. | Kept | n/a |
| Check-ins | Small, gentle tools for every day. / Four simple ways to look after yourself between appointments, each a few taps away. | New | Pending detector review |
| Check-ins | How are you feeling today? / Say it however you want. / How did you sleep? / Slow down. | Spec | n/a |
| Check-ins | Turn the dial anywhere from Deep low to Very active, then save it, or choose Maybe Later. | New (labels from App) | Pending detector review |
| Check-ins | Type it, speak it, or leave it wordless. Whatever's on your mind, it doesn't need to be tidy. | Kept | Pending detector review |
| Check-ins | Drag the moon and the sun around the clock to log when you fell asleep and when you woke. | New | Pending detector review |
| Check-ins | A guided box-breathing exercise for moments that feel too fast: in for four, hold for four, out for four, hold for four. | Edited | Pending detector review |
| Learn | Learning that fits your care. | Spec | n/a |
| Learn | Explore topics matched to your mood, sessions and goals, and find resources your care team has shared with you. | New (from App labels) | Pending detector review |
| Learn | Chosen for you: Picks based on your mood, sessions and goals, with resources from your care team at the top. | New | Pending detector review |
| Learn | Full library: Browse articles, audio, exercises and videos, and filter by topic or type. | New | Pending detector review |
| Learn | Well-known questionnaires, at your own pace. | New | Pending detector review |
| Learn | Short, standardised check-ins such as PHQ-9 and GAD-7 that your care team uses to follow how you're doing. | App (lightly edited) | Pending detector review |
| Learn | Assessment disclaimer | New | Pending detector review + clinical approval |
| FAQ | Who can use the Tulasi Healthcare app? (answer) | Kept | n/a |
| FAQ | Booking, caregiver, SOS, assessment and library answers | New | Pending detector review + approval |
| Download | Take the first small step today. / Download the Tulasi Healthcare app on iPhone or Android. / Need help getting started? Contact Tulasi | Spec / Kept | n/a |

## 6. Handoff to Nida (draft, not sent)

> Hi Nida, the app landing page has been rebuilt to the 16 Dec spec. Could you review the copy marked "New" or "Edited" in the copy inventory (section 5 of Tulsi-App-Landing-Review-16Dec.md) and run it through the AI detector? Please also review the five new FAQ answers and the assessment disclaimer. These also need clinical sign-off. Flag anything that reads as machine-written, and suggest a replacement line. Preview: [link once a preview deploy is approved]. Thanks!

This was **not sent**. Send it yourself, or tell me where to post it.

## 7. Owners and missing inputs

| Owner | Item |
|---|---|
| Yuvaraj | Screen cycling (now fixed-frame static captures plus two looping recordings with pause and resume, ready for review), store URLs, approval to commit and deploy |
| Anu | Confirm her profile capture (bio, 1516 patients, 8 years, ₹1000 fee shown) |
| Nida | Flagged copy and detector run (section 5) |
| Care team | Confirm the care-team phone number |
| App team | Doctor directory and library test data (blockers 3 and 4). After that, recapture step 1. |
| Clinical lead | FAQ answers and the assessment disclaimer |

**Not done in this pass:** the main tulasihealthcare.com refresh and the blog (nav, homepage preview, index, article pages, empty state). That is proposed as a separate task.

## 8. Round 2 changes (16 Dec, after Yuvaraj's review)

- **Hero:**
  - The full supporting text is back: the blue line "Care from Tulasi Healthcare, now in your pocket" and "iPhone and Android · Patients and caregivers".
  - The text column now takes all the space next to the phone, and the headline grows to fill it (about 66 px at 1440, still one line at 1024). This cuts the empty space.
  - The full phone shows, with no crop or fade.
- **Consultations (rebuilt again as a scroll story, superseding the auto-playing walkthrough):**
  - Left: an editorial heading and three chapters (01 Find, 02 Get to know, 03 Book) with large outlined numerals and a thin rail that fills as you read.
  - Right: one phone stays pinned while the chapters scroll past. The reader's scroll sets the chapter; nothing plays on a timer.
  - Each chapter changes the real app screen (doctor list → Dr. Anu Yadav's profile → Date & Time), moves a spotlight to the part that matters, shows a tap on the control used, and lifts out two details taken from that screen: the search bar and Psychology filter; "Consultant Psychiatrist" and "8 Years"; Video / Audio / In clinic and the 11:15 AM slot.
  - The light behind the phone shifts from blue to purple to gold, and the phone tilts slightly as you scroll.
  - Closing line: "Not sure where to start? Our care team can help you decide." with the Call our care team button (number still unverified, see blockers).
  - Phones: the device sits pinned near the top with the chapters scrolling under it. With reduced motion, screens switch without movement.
  - Checked at 1440, 1280, 1024 and 375: no horizontal overflow, no console errors.
  - Still a blocker: the booking screen shows "Confirm & Pay ₹1000" and "HIPAA Encrypted Booking". Both need approval, or a new capture.
- **Check-ins:**
  - The mood dial and journal chips are hidden for now. They are still in the markup, behind one CSS rule.
  - Those phones moved up under their text.
  - The typing line in the journal card is restored.
  - The breathing square is left-aligned. The sleep clock is still centred.
- **Comparison board:** the page now follows treatment B for mood and journal, by Yuvaraj's decision.
