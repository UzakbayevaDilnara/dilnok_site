# Reflection (draft for the student to edit into her own words)

> Target length: 400–600 words. The text below is a draft based on what actually happened in
> this project; Dilnara should rewrite it in her own voice and add her personal impressions.

When I started TSIS #01, my first prompt to the AI assistant was simply a request to understand
the assignment. The answer turned a 55-slide brief into a list of eight tasks, four files to submit
and a deadline that was less than one day away. That changed my plan immediately: instead of
asking for "a nice portfolio website", I decided to follow the process from the course — first
requirements, then design, then code, then tests.

The biggest change between the first prompt and the launch was the quality of the context I gave
the AI. The assistant did not invent my biography; it asked me for the facts — my major, my school
in Aktobe, the subjects I have completed, my work as an informatics tutor for UNT students, my
hobbies and my wish to become a data analyst. These answers, together with the requirements
(FR, NFR, user stories) and the design documents, became the initial implementation prompt. Because
of this, the first usable version (tag v0.1) already had the right content in three languages.

The first version was not finished, though. Automated tests found real problems: the desktop menu
broke into two lines in Kazakh and Russian, because Kazakh and Russian words are longer than
English ones; a label had colour contrast below the WCAG 4.5:1 level; and the contact form
"swallowed" a click — an error message appeared when the e-mail field lost focus, pushed the Send
button down, and the click missed it. I would never have noticed the last bug by just looking at
the page. Some failures were also mistakes in the tests themselves, which taught me that a test
result must be checked, not only trusted.

I verified the work in several ways: 14 static tests (translation completeness, broken links,
escaping, privacy patterns), 19 browser tests in desktop and mobile sizes, an independent review
by a second AI agent, and my own reading of every page in Kazakh and Russian. I did not accept every
AI suggestion: I accepted the ones that I could confirm with evidence, corrected one, and rejected
one that did not fit my requirements (see the agentic review). I also learned something about my
hosting: InfinityFree adds its own security cookie, so I changed my privacy statement to be honest
about it instead of claiming "no cookies at all".

Privacy decisions were also important. I chose not to publish my photo, my phone number, the name
of my TikTok account, the name of the education centre where I work, or my brother's name. A personal
website is public, and it is easier to add information later than to remove it from the internet.

Remaining limitations: the free hosting has hit limits and a mandatory browser check that needs
JavaScript; the contact form depends on the visitor's mail program; automated tests ran only in
Chromium, so other browsers were checked manually; and the Achievements section is modest because
I only included things that are true and verifiable.

My next improvement will be a small data-analysis project on open data (for example, Kazakhstan
education statistics), built with SQL and Python and published on the Portfolio page. This would connect the website with my real goal:
becoming a qualified data analyst.
