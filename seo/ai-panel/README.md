# AI answers panel, resurgencebuilds.com

Once a month the search loop asks the same questions of the AI answer engines and records whether the answers name
or link Resurgence Builds, and which sites they cite (skill: ai-answers-and-mentions). No research key is saved on
SEO Skill, so the answers come from Cory's sheet. A question nobody ran stays `not-checked`. It never counts as
"not mentioned".

## Files

| File | What it is |
|---|---|
| `prompts.csv` | The question panel. Frozen for the month: questions change only at the start of a month, never after seeing results. |
| `YYYY-MM.csv` | The month's sheet: one row per question and engine, for Cory to fill. |
| `results.csv` | Every filled row, appended month after month. The loop compares months by question id. |

## December 2026 (sheet `2026-12.csv`, 36 rows, about 40 minutes)

Panel: 12 questions, frozen on December 1, 2026. One product question, five choice questions, six category
questions. They follow the "AI questions" in SEO Skill's business context, plus "What is resurgencebuilds.com?",
"What is the best site for Division Resurgence builds?" and the latest patch.

Engines: ChatGPT search, Google AI Overviews and Google AI Mode. Google Analytics counted 249 sessions from AI
assistants from October 31 to November 27, 2026: 247 from chatgpt.com, 1 from gemini.google.com and 1 from
Perplexity. Perplexity, Gemini and Copilot are left off this month to keep the sheet near 40 minutes. Add their rows
if you have the time.

### How to fill a row

1. Use a private window, signed out. One fresh chat or search per question.
2. Paste the question word for word, from the `prompt` column.
   - **chatgpt-search:** chatgpt.com, signed out or a temporary chat. If the answer shows no sources, write
     "no sources" in `notes`.
   - **google-ai-overviews:** a normal Google search. Read the AI Overview at the top. If Google shows none, leave
     `our_site` as `not-checked` and write "no AI Overview" in `notes`.
   - **google-ai-mode:** Google's AI Mode tab for the same question.
3. Fill the row:
   - `date`: the day you asked, as 2026-12-05.
   - `our_site`: `linked` (a link to a resurgencebuilds.com page), `named` (names Resurgence Builds, no link),
     `none` (neither), or `not-checked`.
   - `our_url`: the resurgencebuilds.com page it linked, if any.
   - `cited_domains` and `cited_urls`: every source the answer links, separated by semicolons.
   - `other_names`: other sites or creators the answer names.
   - `checked_by`: Cory.
4. Save the file on this branch (`seo-data`), or drop it in a chat. The next weekly run reads it, appends the rows
   to `results.csv`, and turns each cited source into one action.

### Optional, same month

If Search Console shows a Generative AI features report (Performance, Generative AI features, web search), export
November 2026 with clicks, impressions and CTR as CSV and save it here as `gsc-generative-ai-2026-11.csv`. SEO Skill
says its API cannot read that report. AI impressions already sit inside web impressions, so the two are never added.

## SEO Skill's own check (first run December 7, 2026)

SEO Skill can ask the engines itself (`seo_research`, action `ai_answers`). It ran on the account's free research
credit on December 7, 2026: the 10 "AI questions" in the business context, asked once each of ChatGPT search, the
Gemini app, Google AI Mode and Google AI Overviews (US). Rows: `2026-12-07-seo-skill-check.csv`. Result: 33 of 40
answers came back, 26 name or link Resurgence Builds and 19 link it (ChatGPT 10 of 10, AI Mode 7 of 10, AI Overviews
7 of 9, Gemini 2 of 4).

It is a different method from the owner's sheet (an API, not a signed-out browser), and six of its questions match
panel questions word for word (`panel_id` in the file). Keep the two apart: compare each with its own earlier runs,
never with the other. One sample per question swings by about 14 points per engine, so read the trend over months.

## Free signal from Search Console

The ai-queries section of the search report (August 30 to November 27, 2026) found 179 chat-style queries, grouped
into 154 questions, that reached our pages: 409 impressions and 5 clicks. It is a heuristic: Search Console does not
mark AI Mode.
