# Tulsi Healthcare | App landing page and website redesign

Act as a senior product designer, UX writer and front-end engineer. Revise the existing Tulsi Healthcare app landing page, then apply its design system to the main Tulsi Healthcare website and add a blog. Work in the existing project and deliver a responsive, working preview for review. Keep production deployment and external messages pending explicit approval.

## Start with the existing design

Inspect the existing pages, design files, Version 2 copy, app captures, animation assets, CMS and routes. Reuse working components, verified links, analytics and brand assets. If a source is missing, continue with the independent work and record the exact dependency in the handoff. Never fabricate medical credentials, patient details, phone numbers, store URLs, testimonials or emergency capabilities.

Use the supplied Consultations screenshot as the visual reference. Preserve the pale blue background, deep navy headings, blue section labels with a small orange dot, generous spacing and dark phone frame. Keep the indigo app UI inside the phone. On desktop, align the text and steps on the left with a large, legible phone on the right. On mobile, keep each explanation close to its corresponding screen. Avoid tiny screenshots, cropped controls, horizontal scrolling and duplicate device frames.

Remove decorative hands everywhere, including illustrations, mockups, transition frames and mobile assets. Remove the redundant “Tulsi Healthcare App” label near the store badges. Keep the brand identity and official App Store and Google Play badges.

Use a fully configured, approved demo account for every patient-facing capture. Remove “Finish setting up”, incomplete profile prompts and test names by recapturing the app in a completed state. Never present the reviewer shown as Dr. Nikita as a clinician. Keep official brand marks intact when removing decorative hands.

## App landing page, in order

### 1. Hero

Use this headline and supporting line.

**Your mind in good hands**  
Care from Tulsi Healthcare, now in your pocket.

Keep the headline on one line at desktop widths. Allow a natural wrap on small screens. Put both official download badges together immediately below the supporting line. Verify each destination. Keep the app preview the visual focus.

### 2. Consultations

Keep the section label “Consultations” and the reference headline “When you need to talk to someone.” Replace the five blue checkmarks and the single filtered result for Nikita with three numbered steps. Remove “all from one screen” because the new sequence spans three views.

Intro copy — “Find a psychiatrist or psychologist, get to know them and choose a time that works for you.”

1. **Search by name or specialty.** Start with the full doctor list, an empty search field and visible specialty filters. Show multiple doctors. Do not start on one expanded result.
2. **Explore a doctor’s profile.** Show Anu’s complete, approved profile with her real photo, professional name, specialty, qualifications, experience and bio where available. Anu owns this update. Use a genuine app capture once the profile is complete. Keep an explicitly marked review-only placeholder if the capture is pending.
3. **Book a time that suits you.** Show the same doctor’s booking screen with dates, available slots and the booking action visible. Keep the selected doctor consistent across all three captures.

Use three static screenshots in reading order, one per step. Reuse the Version 4 step layout where helpful. Give each step the full available width or use a balanced three-column layout if the captures remain legible. Stack them on mobile. Remove excess empty space. Do not build a simulated searchable app, clickable doctor cards, step selectors or an auto-advancing carousel. Show the full profile screen in step two, beyond the expanded list card.

Replace the passive white callout with “Not sure where to start? Our care team can help you decide.” Make the whole callout a single clearly labelled **Call our care team** link. Use a direct tel: link with the verified Tulsi care-team number. Open the dialler without an intermediate form, modal or contact page. If the number is missing, flag it as a release blocker.

### 3. Caregiver support, including SOS

Place this immediately after Consultations. Give it the same visual prominence. Use this Version 2 copy, visible at 08:11 in the recording.

**Someone you trust, on your terms.**

Invite a parent, partner, child, sibling, friend or guardian. You choose exactly what they can see, and you can stop access anytime.

Pair the Version 2 wording with the Version 4 animation shown around 05:20–05:45. Illustrate the distinction between shared and private items using the approved permissions UI. Verify the wording against current permissions before release.

Keep the existing caregiver bubble animation. Correct its offset by anchoring the bubble to its intended element inside the scaled phone container. Check alignment at rest and throughout motion on desktop and mobile.

Show SOS as a supporting feature within this section. Describe only verified behaviour and recipients using approved wording. Avoid promises about response times, emergency dispatch or continuous monitoring. Keep the existing emergency disclaimer next to the SOS description and verify setup requirements. Remove the standalone SOS block and the separate “Privacy and security” feature headed “Your records stay private unless you share them” shown at 08:23. Preserve the privacy policy link in the footer and keep the sharing controls explanation here.

### 4. Check-ins

Use the four Version 2 phone captures in order. Give each a short caption.

1. **How are you feeling today?** Show the mood dial.
2. **Say it however you want.** Show the journal entry options.
3. **How did you sleep?** Show the sleep clock. Keep the question about sleep quality.
4. **Slow down.** Show the complete guided breathing cycle.

Keep the learning library outside this row. Use a responsive grid or stack so the phones remain legible.

For review only, prepare a four-up comparison using the same phones and scale as Version 2. The components under discussion are the enlarged dial, journal chips, clock and breathing cue above the phones, separate from the actual phone UI. Follow the closing exchange at 11:18–11:45.

- Remove the extra components from two examples.
- Centre one retained component horizontally above its phone. Use the sleep clock marked on screen at 11:34.
- Leave the fourth in its original position as the baseline. For a first pass use mood and journal as the plain examples and breathing as the baseline.

Compare readability, repetition, alignment and whether the enlarged detail makes the feature easier to understand. Recommend a treatment for the final page. If the team keeps the extra visuals, centre all retained components above their respective phones. Keep the experiment out of production.

### 5. Learning library and assessments

Keep this section short. Replace the long static resource list with two authentic app captures, **Chosen for you** and **Full library**. Show how recommendations differ from browsing the full collection. Keep the existing assessment feature as a compact adjacent or following item, with its approved screening disclaimer. Do not add a fifth phone to check-ins.

Suggested heading — “Learning that fits your care.”  
Suggested copy — “Explore topics matched to your condition and find resources your caregiver has assigned to you.”

Verify the product’s terminology for who assigns resources. Avoid implying an automated diagnosis.

### 6. FAQs, download and footer

For the first review, expand the existing four FAQs to at least six useful, verified questions, then end with the compact download block. This follows the spoken direction at 09:02–09:17. Cover getting started, booking, sharing permissions, SOS, assessments and assigned resources. Source answers from approved product material. If sufficient answers are unavailable or the team chooses the website-only option in the notes, omit FAQs here and link to the website FAQ. Keep full FAQs on the main site.

Make “Take the first small step today” the last promotional block. Reduce its height and remove the large hands. Include official App Store and Google Play badges and a support link, then the footer. Keep the current navigation wording until a replacement for “The app” is agreed.

## Motion fixes

- Reproduce the interrupted breathing animation. Inspect parent carousel timers, component remounts, viewport triggers and looping assets. Let each complete breathing sequence finish before any automatic screen change. Use the actual animation completion event or asset duration. Preserve the intended breathing rhythm.
- Yuvaraj owns the screen-cycling fix. Preload or decode incoming captures, keep the phone frame fixed, use consistent image bounds and transition only the screen contents. Prevent blank frames, sudden zooms, duplicate timers, jumps and unexpected resets. Keep consultation steps manual. For remaining autoplay areas, provide pause and resume controls.
- Test at least three full loops, scrolling away and back, tab switching, resizing and slow loading. Respect reduced-motion settings with a readable static state and manual navigation. Record what was actually tested.

## Main Tulsi Healthcare website

Start with the current live Tulsi Healthcare website as the baseline. Make a targeted visual refresh and integrate the app landing page and blog into its navigation. Avoid a wholesale rebuild. Carry the approved typography, colour palette, spacing, button styles and motion into the existing website. Preserve working service pages, doctor discovery, booking and contact routes, search metadata and existing URLs. Keep finding care and booking appointments prominent on the website. Use the app download section where relevant.

Add a Blog navigation link, a homepage preview, a blog index and individual article pages. Reuse the CMS if available. Include title, excerpt, topic, publication date and verified author or reviewer when provided. Use approved content only. Provide a graceful empty state if articles are pending. Keep FAQs on the website.

## Editorial review before the next meeting

Inventory every visible landing-page string, including headings, body text, buttons, captions, callouts and footer copy. Run all landing-page copy through the team-approved AI detector if available. Exclude patient data and confidential screenshots. Record the section, exact copy, tool, date and result. Treat flags as editorial review cues. Prepare a handoff for Nida with every flagged passage and its context for rewriting. Recheck revised copy for accuracy and tone. If access is missing, report “Pending detector review” and provide the copy inventory. Never invent detector results or claim a handoff was sent.

## Deliverables and release checks

Return the working landing-page and website previews, blog templates, check-in comparison board, copy inventory, Nida handoff and a short change log. Include desktop and mobile screenshots and a recording of the corrected motion where possible. Verify at 375, 768, 1024 and 1440 px, plus keyboard navigation, focus visibility, contrast, alt text, reduced motion, direct calling, store destinations and booking links.

Separate completed changes from pending inputs. Identify the owner of each known item, including Yuvaraj for screen cycling, Anu for her profile and Nida for flagged copy. List any missing approved screenshots, care-team number, store URLs, blog content or detector access. Keep review placeholders out of production.
