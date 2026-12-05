# AI-use record (T7)

**Vibe coding platform / tool:** Claude (Anthropic), claude.ai app — model **Claude Opus 5.5**
(name shown in the app). Independent reviewer: a separate Claude agent (general-purpose sub-agent)
started from the same session without access to the conversation.
**Repository platform:** GitHub. **Date of all exchanges:** 2026-12-06 (Asia/Qyzylorda).
No paid subscription was bought for this project.

The full prompts and complete responses are in `03_AI_Evidence.pdf`. This table is the summary
required by the brief (tool and date, prompt summary, output used, problems found, changes made,
verification sources).

| # | Phase | Prompt summary | Output used | Problems found | Changes made | Verified by |
|---|-------|----------------|-------------|----------------|--------------|-------------|
| X1 | Planning | Uploaded the TSIS #01 PDF: "тапсырмамен толық таныс" | Summary of 8 tasks, 4 deliverables, submission rules, deadline | None in the summary; deadline turned out to be the same day → scope reduced to a static site | Plan: static site, 2 iterations | Compared with PDF slides 17–54 |
| X2 | Planning / content | "нөлден бастайық" → AI asked 4 questions; I answered with my real data | Facts for all pages; choice of HTML/CSS/JS | My answers had no e-mail, no achievements list, school given as "#3" | Achievements limited to verifiable facts; e-mail made configurable; later I gave my KBTU e-mail and confirmed the brother mention | My own knowledge |
| X3 | Requirements & design | AI produced FR/NFR/US/AC, backlog, privacy table, UML (Mermaid), design decisions | `docs/01…03`, `docs/diagrams/*` | Checkpoint table initially read as if the teacher had commented → reworded as own review | Column renamed; teacher comments left for me to add | Read against brief slides 18–23 |
| X4 | Implementation | Exact prompt `docs/ai/01-initial-prompt.md` | First usable version, tag `v0.1` | README/AGENTS.md missing although requested; nav wrapping; lost click; contrast | Added docs; fixes D-01, D-03, D-04 | Build + tests |
| X5 | Testing | AI wrote 14 static + 19 browser tests and ran them | `tests/content.test.mjs`, `tests/e2e.py` | 4 site defects + 4 test defects | See defect log in `docs/05-testing.md` | Re-run: 14/14, 19/19 pass |
| X6 | Debugging | Why does the skip-link test fail and why does the form not react to the click? | Diagnosis: 0.15 s transition (test timing); blur error moves the button (real bug) | — | Test wait; validation only after first submit | E08, E09 pass; screenshot `form-errors-kk.png` |
| X7 | Refactoring | Make desktop nav fit in kk/ru without shrinking text | Breakpoint 1024 px, `nowrap`, subtitle hidden < 1200 px | — | `assets/css/style.css` | E05 at 1024/1280/1440 px |
| X8 | Research / privacy | Does InfinityFree set cookies? | Host's `__test` security cookie confirmed (InfinityFree forum) | Privacy statement said "no cookies" → would be a false claim on the hosted site | Privacy text updated in 3 languages | InfinityFree forum posts (sources in report) |
| X9a | Agentic review | Independent agent reviewed code against requirements, security, a11y, maintainability, content | Findings R-01… in `docs/06-agentic-review.md` | See review | Accepted / corrected / rejected with reasons | Each finding re-checked by test or inspection |

| X10 | Redesign | "тура тур дизайн унаймайды маган" → sakura theme request | Sakura theme, icons, Fuji/hanko art (DD-5) | Redesign broke 3 a11y checks (aria-hidden, gradient text, dark-mode contrast) | Fixed before showing | E13, E14 pass |
| X11 | Animation | "фонга анимация коса аласын ба лепестки сакуры" | 40+6 petals, 3D flutter, GIF previews | — | — | 22/22 pass |
| X12 | Content | Gratitude corner for my teacher; then my own Kazakh text | Ema plaque, my text verbatim, ru/en translated | Plaque caused horizontal scroll on 320–360 px | `overflow-x: clip` | E06 pass |
| X13 | Deployment | "кате деп … сен салып бершы" | AI found "FTP login failed", unlocked it via Control Panel, uploaded with Zip & Extract, ran 11 checks | Browser cache showed the old placeholder for `/` | Placeholder deleted; fresh request verified | `docs/evidence/deployed-checks.json` |

The numbering in `03_AI_Evidence.pdf` (X1–X11) groups some of these steps differently; the content is the same.

## Context engineering used

Instead of vague prompts, every implementation prompt contained: the requirement IDs and
acceptance criteria, the repository map (`content/`, `src/`, `assets/`, `tests/`), constraints
(no frameworks, CSP, InfinityFree, no purchases), the relevant files, and explicit "do not invent"
rules. The same rules are stored for future agents in `AGENTS.md`.
