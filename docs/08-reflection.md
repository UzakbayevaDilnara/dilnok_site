# Reflection

My first prompt was not "make me a website" but a request to understand the assignment. The AI turned
the 55-slide brief into eight tasks, four deliverables and one uncomfortable fact: the deadline was the
same day. That changed my plan. Instead of experimenting, I followed the process from the course —
requirements, design, code, tests, review, launch — and kept the site technically simple: static
HTML, CSS and a little JavaScript, generated in three languages from one content file per language.

The biggest change from first prompt to launch was the quality of the context. The AI did not invent my
biography; it asked me for facts — my major, my school in Aktobe, the subjects I have completed, my work
as an informatics tutor for UNT students, my hobbies and my goal to become a data analyst. Together with
the requirements and the design, these facts became the implementation prompt, so the first usable
version (v0.1) already had correct content in Kazakh, Russian and English.

The first version still had problems that I would not have noticed by just looking at it. Automated
tests showed that the menu broke into two lines in Kazakh and Russian, that one label had too little
contrast, and that the contact form "swallowed" a click because an error message moved the button.
Some failures were mistakes in the tests themselves, which taught me that a red result must be
investigated, not just trusted. The independent agentic review found things the tests missed: the
contact form was disabled in the build, the Kazakh and Russian texts called me a "lecturer" instead
of a tutor, and the achievements said that I built the website alone without mentioning AI. I accepted
most findings, corrected two and rejected two with reasons.

I also made my own design decision. After seeing the prototype I did not like it — it was correct but
plain. I asked for a cute Japanese theme with falling sakura petals and unique icons. The redesign
itself broke three accessibility checks, and the tests caught them before I saw the result. I added a
gratitude corner for my teacher and replaced the AI's draft with my own words, because a thank-you note
should be personal.

Launching was harder than coding. The InfinityFree File Manager kept showing an error, so I could not
upload anything. The cause was a hosting FTP login problem that was solved by opening the control panel
once; then the site was uploaded as one archive and checked on the real HTTPS address. I learned that
the host adds its own security cookie, so I changed my privacy statement instead of claiming "no
cookies at all". A friend tested the public site and found no problems.

What I verified myself: every personal fact, the Kazakh text, the role and authorship wording, the
design, and the deployed pages. Remaining limitations: the free hosting has a browser check that needs
JavaScript and has usage limits; the contact form depends on the visitor's mail program; automated
tests ran only in Chromium; the manual test was short; and Git release tags could not be pushed from
the AI session, so the release is archived as a zip in the repository.

My next improvement is a small data-analysis project on open data — for example, Kazakhstan education
statistics — built with SQL and Python and published on the Portfolio page. That would connect this
website with my real goal: becoming a qualified data analyst.

*Drafted with AI assistance from my actual project history; reviewed and approved by me.*
