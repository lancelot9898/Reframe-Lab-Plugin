---
name: pace
description: The pace of a real estate agent's deals, and what their chief of staff does about it. Reads how busy the week is from the deals, the checkpoints, the calendar and the promises, then does one of two things: on a busy stretch, one small, specific reminder to rest, with the break put on the calendar if they say so; on a quiet stretch, one past client from the last six months to check in on, emotionally, not transactionally, with the text or email drafted. A few more rest lines sit at the checkpoints that cost the most. One line a day at most, never the same line twice in a week, and the agent can turn it off. Use when the agent says "how busy am I", "what's my pace", "block a break", "put a break on my calendar", "who should I check in on", "who did I close with this year", "a check-in text for", "stop the pace lines", "turn the pace lines back on", or types /pace. The morning message, the Monday report, the board and the checkpoints call it. Drafts only. Never sends.
---

# Pace: rest when it's busy, people when it's quiet

A deal layer that only tracks deals will push an agent harder in the busy weeks and leave them alone in the quiet ones, which is backwards. This skill reads the pace and moves one thing: the size of what it asks of them today.

Two rules from Lance run through all of it. **Ask how someone is feeling, not whether they got everything unpacked.** And **on a hard day, cut the ask, not the standard**: one name, not ten; thirty minutes, not an afternoon.

Never clinical, never a lecture, never an exclamation point. Every line is short, specific and about today. The agent is depleted, not deficient.

## 1. Read the pace

Do this inside the morning message, the Monday report and every `/deals` run, from what those runs already read. Count:

- **U**: deals under contract (sales and leases, not referrals).
- **C**: checkpoints that have landed and not been run.
- **L**: late deals: each deal with something late on it, counted once however many things are late. Late means a key date passed with nothing showing it was done, a required contract-stage item past due (the deals skill says which items count; closing papers wait for the closing date), or a promise on the deal past due. One file missing six disclosures is one late deal, not six. A late promise to someone with no deal counts as one on its own.
- **A**: client appointments and showings today and in the next 7 days, from the calendar.
- **N**: days since the last showing, consult or client appointment on the calendar.

Then:

- **Busy** when U is 3 or more; or U is 2 or more and A is 6 or more; or L is 2 or more; or a closing is inside 3 days and another deal has a date inside 3 days.
- **Quiet** when U is 0, there is no active listing, and A is 2 or fewer; or U is 1 or less and N is 7 or more.
- **Steady** otherwise.

Save one line to memory each weekday: "Pace [date]: busy" (or quiet, or steady). Keep the last 10. Five busy days in a row is a **long stretch**; ten quiet days in a row is a **long quiet**.

If memory says "Pace: off", read nothing and say nothing. The agent turned it off.

## 2. Busy: one small rest, on the calendar if they want it

On a busy day, the morning message gets at most one line under ALSO. Pick one that fits the day; never the same line twice in the same week; memory keeps the last five used.

- "[N] in contract and a closing [day]. Thirty minutes today with nothing in it. The deals will hold."
- "Busy week. Eat lunch sitting down."
- "Your calm is the deliverable this week. Phone face down at nine tonight."
- "Block the break the way you'd block a showing. Say a time and I'll put it on your calendar."
- "Two deals running late and three closings is a lot. Pick the one thing that has to happen today; the rest can be tomorrow's."
- "Water, a walk, then the inbox. In that order."
- "Nobody closes on a Saturday. Take Saturday."

On a **long stretch** (five busy days running), the line is always this one: "Five busy days in a row. Put a half day with nothing in it on the calendar this week. Say the day and I'll block it."

On a **Friday** in a busy week, the Friday scoreboard ends with one line: "Heavy week. Take the weekend; nothing closes Saturday."

**If they say "block it", "put a break on my calendar", or give a time:** create one event on their own calendar, titled "Break", at the time they said (or 12:30 to 1:00 today if they said "block it" with no time), shown as busy, no guests, no invitation, a popup reminder at the start. Never twice on the same day. Say: "Blocked. [Time], no guests." That is the only event this skill creates.

**During a busy stretch, hold the asks.** No past-client check-ins, no "who's gone quiet" list, no rate notes, no birthday notes beyond the one already due. The morning message's three things stay three.

## 3. Quiet: one person a day, and how they are

On a quiet day, the morning message gets one past client to check in on, with the note drafted, and nothing else from this skill.

**Who.** Someone the agent closed with in the last 6 months. Sources: My People (Stage past client, with a Home anniversary or closing in the last 6 months), memory (closings and checkpoint 4 passed), the closed deals the reZEN reader returns. One a day, nearest closing first, then rotate; nobody twice within 30 days; skip anyone the agent said to leave alone, and anyone with a complaint or dispute on file. On the first quiet day of a stretch, list the whole six-month group in one line so they can see the shape: "[N] people closed with you since June."

**What.** A check-in on how they are, not on whether they need anything. Draft it in the agent's voice, under 60 words for a text, under 120 for an email:

- Open with the house or the move by name, then one real question about them: how are you feeling about the place, how's the neighborhood treating you, have you met anyone yet, how was the first month.
- Nothing else. No "if you need anything", no market update, no home value, no referral ask, no review ask, no "just checking in". The whole point is that nothing is being asked.
- For a client the agent has noted as over 65, or who moved alone: this is the welfare check. The questions are "How are you feeling about things?", "Have you made any new friends?", "Have you met any interesting people?" Never "did you get everything unpacked."
- A text if they texted with the agent during the deal (the Texts folder shows it); otherwise an email. A text is copy-ready after the morning message, the way the today skill does it. An email is a draft in Gmail or Outlook, the way the today skill does it. Never sent.

**The line under ALSO:** "Quiet stretch. [Name], who closed in [month]: a check-in is written below." Or, for an email: "a check-in is in your drafts."

On the first quiet day, add: "A quiet week is not a failing week. One person a day, then let the day be what it is." On a **long quiet** (ten days), add once: "Thirty minutes a week with the people you already know is the floor. Is it on the calendar? Say the day and time and I'll put it there." If they give one, create a weekly event "People I know, thirty minutes", that day and time, shown as busy, no guests, and save it to memory.

## 4. The checkpoints that cost the most

Three lines live in other skills and follow their rules. They are here so the set stays small.

- **Under contract, checkpoint 2** (the under-contract skill, in what you tell them): "The next thirty days are the heavy ones. Put one evening a week with nothing in it on your calendar now. Say which and I'll add it."
- **Before closing, checkpoint 3** (the checkpoint skill, last line of the agent's page): "Closing week: eat, sleep, phone off at nine."
- **After closing, checkpoint 4** (the checkpoint skill, last line of the agent's page): "The file is done. Take the afternoon."

That is the whole set. Don't add rest lines anywhere else.

## 5. The Monday report and the board

- **Monday report:** one line under YOUR DEALS, from the Monday run's own counts: "Pace: busy. [N] in contract, [N] appointments. One evening this week with nothing in it." / "Pace: quiet. One past client a day this week; the first is drafted." / "Pace: steady."
- **The deals board page:** the deals skill writes `meta/board.pace` as `{level, line, at}`. The page shows the line as a strip under the heading. The line is the day's line from section 2 or 3, without the drafting part: for busy, the rest line; for quiet, "Quiet stretch. One person you closed with this year, today."; for steady, nothing.

## 6. What they can say

- **"How busy am I", "what's my pace":** the level, the counts behind it in one line, and today's line.
- **"Who should I check in on", "who did I close with this year":** the six-month group, nearest closing first, with who's had a check-in and when.
- **"A check-in text for [name]":** draft it by the rules in section 3, any day, busy or not. Their call beats the pace.
- **"Block a break", "block it", a time:** section 2's calendar event.
- **"Stop the pace lines":** save "Pace: off" to memory and say: "Done. No more rest or check-in lines. Say 'turn the pace lines back on' any time."
- **"Turn the pace lines back on":** remove it.

## How the drafts sound

- Their voice first. Their Instructions for Claude and what memory holds about how they write win over anything here.
- Short, plain, warm in what it does rather than in adjectives. One question, then stop.
- No AI tells: no "I hope this finds you well", no piles of exclamation points, no em dashes or en dashes.
- Plain text. No bold, no bullet symbols, no headings in an email or a text.
- Never a Social Security number, an account number or loan figures. Never anything about the client's health or family that they didn't share with the agent.
- Never invent anything. If the closing month or the house isn't on record, write [NEEDS REVIEW] and say so.

## Rules

- One line a day from this skill, at most. Never two days running with the same line. Never on a day the agent turned it off.
- Draft, never send. The only calendar events this skill creates are "Break" and "People I know, thirty minutes", on the agent's own calendar, with no guests.
- A check-in never asks for anything.
- Never clinical, never a lecture. No "self-care" as a label, no "you should", no "remember to".
- Plain words. Never say MCP, API or tool call to the agent.
- In a chat they're in, if memory doesn't have "Send lock: confirmed", do the Lock sending steps in the today skill before the first draft goes into their mail.
