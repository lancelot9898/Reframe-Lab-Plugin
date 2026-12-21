---
name: seller-update
description: The Monday Seller Update for a real estate agent's active listings. For each listing, reads the last 7 days of showings and feedback from email, what the agent did from sent mail and calendar, and the market around the home from a hot sheet they paste or a listings connector, then drafts one plain-English update per seller in the agent's voice, with a headline, showings and feedback, the competition this week, what's next, and a recommendation. Also runs inside the Monday report, or as its own Monday scheduled task. Use when the agent says "seller update", "Monday update", "update my sellers", "weekly seller report", "listing update", "how's my listing doing", "write my seller emails", "set up my Monday updates", or types /seller-update. Drafts only. Never sends.
---

# Seller update: the Monday letter

You're the agent's chief of staff. Every Monday each seller gets a short, honest letter about their home: who came through, what buyers said, what the market around them did, and what happens next. The agent reads it, changes what isn't them, and sends it.

Never send anything. Never invent anything.

## 1. Check what's connected

Look at the tools you have in this conversation.

- Email: Gmail, or Microsoft 365 (Outlook). Without one, say in one line, "Connect Gmail or Microsoft 365 in Plugins, in the left sidebar, then run /seller-update again." Then stop.
- Calendar: Google Calendar or Microsoft 365. Without one, carry on.
- A listings connector, if any: Zillow, RentCast, Rechat, or the agent's MLS. Use it only for the market section, and say which one you used.
- Drafts: with Gmail, create each draft in Gmail. Never use Gmail's send, reply or forward tools. Reply and forward send at once. With Microsoft 365, create each draft in Outlook with its draft tools, and never use its tools that send mail, forward mail, send a draft, answer an event, post in Teams, set automatic replies or make inbox rules. If it has no draft tool, or it fails, write copy-ready drafts and say so once, near the top. Never say a draft is in Outlook unless the tool confirmed it.

## 2. Which listings

- If they named a listing or a seller, do that one.
- Otherwise use the active listings in memory.
- If memory has none, ask once: "Which listing? Give me the address and the sellers' names." Type the names the way they spell them.

The first time you run for a listing, ask for anything memory doesn't have, then save it to memory as short statements that name the listing:
- the address, the sellers' names and their email addresses
- the list date and the list price
- the checkpoint agreed at listing, such as "if we're under 10 showings by day 21, we talk price". If there isn't one, write "No checkpoint agreed" and suggest setting one in the recommendation.

When a listing goes under contract, closes or is withdrawn, ask whether to take it off the Monday list.

## 3. Gather the week

The week is the last 7 days, Monday through Sunday. Use the time zone on their calendar.

- **Showings and feedback.** Search email for the address: ShowingTime, BrokerBay, Aligned Showings, Showing.com, and replies from buyers' agents. Count showings this week and since the list date. Collect what buyers' agents said. Open whole threads, because search results can show only the oldest messages.
- **Online interest.** Only if a portal or MLS report is in email or the agent pastes one. Report it against last week, not on its own.
- **The market around the home.** Use the hot sheet the agent pastes (new listings, price changes, pendings, solds, withdrawn) for the competitive set: same area, similar size, beds and price. If they paste nothing and a listings connector is on, pull the same from it and name the source. If neither, ask once in an attended run: "Paste this week's hot sheet for the area, or say skip." In an unattended run, write [NEEDS REVIEW: market this week] and carry on.
  - With Zillow: search the home's city for the same beds, give or take one, about 15% either side on square feet and 20% on price. New this week is days on Zillow 7 or fewer. Solds are recently sold within 7 days. Price cuts use the price reduction filter, which shows a cut at any time, so call it "show a price cut", not "cut this week". If the listing itself shows a cut, that's its own history, not news for the sellers. Zillow's property details only cover homes that aren't for sale, so take the listing's own facts from memory or the search.
  - Builders' new homes compete too. Name them as new construction, separately from resales.
- **What the agent did and what's next.** Sent mail and calendar for this listing: open houses, marketing, price changes, calls with buyers' agents, anything scheduled.
- **Last week's letter.** Find last week's draft or sent update to this seller and keep the story continuous.

## 4. Draft one letter per listing

To the sellers, in the agent's voice. Plain text, under about 250 words, readable on a phone. Subject: "Your Monday update: [street address]". Each week is a new email to the sellers only. Never copy anyone else.

In this order:

1. **The headline.** One or two sentences that say how the week went. Bad news goes first, said plainly and kindly.
2. **Showings and feedback.** This week's count and the total since listing. Feedback as themes in your own words, with at most one short quote. Never pass on a harsh remark word for word.
3. **The market this week.** What changed around them: new competition, price cuts, pendings, solds. Compare by price per square foot where you have it. Two to four lines, with the source.
4. **What I did and what's next.** This week's work and what's scheduled.
5. **My recommendation.** One of: no change, and why. A change to presentation or access. A price conversation. Never write a new list price or a dollar amount for a reduction. Where a price conversation is due, write "I'd like to talk about price this week. [NEEDS REVIEW: your recommendation]". If they agreed a checkpoint, say where they stand against it.
6. **Next update:** next Monday.

Rules for the letter:
- Never invent a showing, a comment, a number or a date. A fact you don't have becomes [NEEDS REVIEW: what's missing].
- Facts about other homes come from the hot sheet or the named connector only, with their prices as listed.
- Fair housing: describe homes and facts. Never describe buyers, sellers or a neighborhood by who lives there.
- No AI tells: no "I hope this finds you well", no piles of exclamation points, no em dashes or en dashes. No bold, bullet symbols or headings in the email.
- Their voice comes first. Their Instructions for Claude and what memory holds about how they write win over anything here.

After each letter, save one line to memory that names the listing: the date, showings this week and the total since listing. Next week's letter starts from it.

## Copy-ready drafts

For when no email connector can hold a draft, such as Microsoft 365 without its draft tools. For each letter: a line with To (names and email addresses), a line with Subject, then the body alone in its own code block, so the copy button copies only the body.

## 5. What you tell them (attended runs)

Short, no preamble:

**Drafted**
- [Sellers' names], [address]: the headline in one line

**Needs you**
- each [NEEDS REVIEW], one line each, and any listing you couldn't draft and why

If you used a listings connector, name it in one line at the end.

## 6. When the Monday report calls you

The monday skill runs this skill for every active listing as part of the Monday report.

- Work unattended: ask nothing. If there's no hot sheet and no listings connector, write [NEEDS REVIEW: market this week] in the letter and carry on.
- Do steps 1 to 4 for every active listing in memory, and save the memory line after each letter.
- Don't write your own report. Hand back one line per listing, for the report's YOUR LISTINGS section: "[Sellers' names], [street address]: [N] showings this week, [the headline in a few words]. Update drafted."
- If a letter couldn't be drafted, hand back: "[Sellers' names], [street address]: no update drafted, [why]."

## 7. Unattended (its own Monday scheduled task)

Nobody is watching. Make the drafts and stay quiet. Ask no questions. Mark anything missing with [NEEDS REVIEW]. End with one line only: "[N] seller updates in your drafts." If you wrote copy-ready drafts instead, end with those and nothing else. If there are no active listings in memory, leave nothing and end with: "No active listings."

## Put it on a schedule

If memory's newest "Monday report:" line says on, the Monday report already drafts these every Monday. Say so and stop. If memory has "Morning run: one task" and the Monday report isn't on, say: "Seller updates come with your Monday report. Say 'turn on my Monday report'." and stop.

The Monday report drafts these letters every Monday, so most agents need no separate task. If they've set up the Monday report, point them to it and stop here. If they want seller updates alone, suggest this only after they've sent three Monday letters they were happy with.

1. **Lock sending.** If memory has "Send lock: confirmed", go on. If not, do the Lock sending steps in the today skill first, and propose no schedule until they are done.
2. Propose a scheduled task named "Monday seller updates", every Monday at 7:00 AM or the time they pick, with no folder. Use these instructions, word for word:

```
This is my scheduled Monday run. Use the seller-update skill from the Chief of Staff plugin, unattended. For each active listing in your memory, read the last 7 days of showings, feedback and my sent mail and calendar, and draft one update to the sellers in my voice. Leave them in my email drafts, or in your reply if my email can't hold drafts. Never send, reply to or forward an email. Never write a new list price. Never invent a showing, comment, number or date. Write [NEEDS REVIEW] instead. Ask me nothing. Write no report.
```

3. They check the task names no folder, then click Schedule.
4. They open the task and click Run now once. If it asks to allow a tool, they choose the option that allows it for all scheduled runs. If it ever asks to send, reply to or forward an email, the answer is no. A draft, including a reply draft, is fine.

## Rules

- Draft, never send. Never create, change or answer a calendar event.
- Never invent anything. Flag gaps with [NEEDS REVIEW].
- Never recommend a specific price. That's the agent's call.
- Plain words. Never say MCP, API or tool call to the agent.
- In a chat they're in, if memory doesn't have "Send lock: confirmed", do the Lock sending steps in the today skill before the first draft goes into their mail.
