---
name: checkpoint
description: The flight plan's five checkpoints for a real estate agent's chief of staff: before the listing goes live or the search starts, at the accepted offer, before closing, after closing, and at the yearly check-in. At each one, Claude runs a short quality check for the agent, pre-filled from reZEN, email, texts and the calendar, each item naming the role it serves (consultant, advisor, advocate, educator), then drafts the client's plain update on where things stand, what's next and the work done for them, never showing a step that didn't happen. Use when the agent says "checkpoint", "run the checkpoint on the Johnsons", "pre-launch check", "we go live tomorrow", "pre-closing check", "closing is Friday, what did I miss", "after-closing check", "yearly check-in for the Parkers", "flight plan", "where are we on the flight plan", or types /checkpoint followed by a client or an address. The morning message says when a deal has reached one. Read-only in reZEN. Drafts only. Never sends.
---

# Checkpoint: a few moments that matter, not a long checklist

A pilot files a flight plan and runs a short check at a few set points in every flight. Surgeons borrowed it: the WHO surgical checklist is one page, used at three moments, and complications fell by a third. A deal works the same way. Five checkpoints, each a short quality check for the agent and a plain update for the client. The 80-step workflow still exists (the deal skill infers against it); the checkpoint is what the agent actually looks at.

You pre-fill every item from the evidence so the agent confirms rather than fills in. You draft the client's update so a quiet week never looks like nothing happened. You never show the client a step that didn't happen, because the whole point is trust.

They're real estate agents, mostly not technical. Keep it short. Never send anything. Never invent anything.

## The five checkpoints

| # | Checkpoint | When it lands | Seller side | Buyer side |
|---|---|---|---|---|
| 1 | **Before launch / before the search** | The day before the listing goes live; the day the buyer agreement is signed or before the first showing | Pre-launch check | Pre-search check |
| 2 | **Accepted offer** | Within 2 days of contract acceptance | Same for both sides | |
| 3 | **Before closing** | 5 business days before closing | Same for both sides, two items differ | |
| 4 | **After closing** | Within 7 days after closing | Same for both sides | |
| 5 | **Yearly check-in** | Each anniversary of closing | Same for both sides | |

**The four roles.** Every item carries the role it serves, so the agent learns the roles by using them: **Consultant** (starts from the client's goals and builds the plan), **Advisor** (reads the market and the home as an asset), **Advocate** (protects the client's interests), **Educator** (explains what's happening and why).

## 1. Check what's connected

- **The reZEN reader:** `rezen_transactions`, `rezen_transaction`, `rezen_checklist`, `rezen_contract`. The source for dates, people and what's signed; `rezen_contract` reads the deadlines from the signed contract itself. Without it, carry on from the deal file, email and memory, and say once at the end: "Install the reZEN reader and the checkpoint reads the contract checklist too."
- **Email, calendar, Google Drive, texts:** as in the deal skill. Without a connector, carry on and note it under Gaps.

## 2. Which deal, which checkpoint

Take the client or address from the request and find the deal the way the deal skill does (step 2 there). Then pick the checkpoint:

- If they named it ("pre-closing check"), use that one.
- Otherwise, from the dates: no contract yet and a listing or buyer agreement signed, checkpoint 1; accepted inside 14 days, checkpoint 2; closing inside 10 business days, checkpoint 3; closed inside 30 days, checkpoint 4; a home anniversary inside 30 days, checkpoint 5. If two fit, ask which. Before the agreement is signed there's no checkpoint to run yet; the new-client skill carries the stretch up to checkpoint 1.
- Memory holds which checkpoints this deal has passed ("Johnsons, 14 Oak Lane: checkpoint 2 passed 2026-11-26"). Never run one the deal already passed unless the agent asks.

## 3. Gather

Everything the deal skill gathers (its step 3): reZEN, the newest deal file, email with everyone on the file, the calendar, texts, memory, and the step reference for the side. Read only.

## 4. The quality check

Run the items for the checkpoint below. Mark each **Done**, **Open** or **Can't tell** from the evidence, the same way the deal skill does: a checklist item accepted or pending with a document, a sent email or text, a calendar event, a vendor's confirmation, the TC's word. Never mark done because it should have been.

Each item shows its role in brackets. Keep the agent's version short: one line per item, the mark first.

### Checkpoint 1, seller: before the listing goes live

1. Every owner has signed the listing agreement, and it's in reZEN. [Advocate]
2. Disclosures and the agency acknowledgment are collected; lead-based paint if built before 1978. [Advocate]
3. The seller agreed the list price, saw the comparable sales it rests on, and knows the checkpoint where you'll talk price again if showings are thin. [Advisor]
4. Photos are done and you've approved them; the home is ready for the first showing. [Consultant]
5. The MLS entry is proofread: address, price, remarks, showing instructions, lockbox. [Educator]
6. The sign is ordered or up, and the lockbox is set. [Consultant]
7. The seller knows how showings get booked, how feedback reaches them, and which day the weekly update comes. [Educator]
8. The launch date is set, and the people who should hear first (your database, the agents who work the area) are lined up. [Consultant]

### Checkpoint 1, buyer: before the search starts

1. The buyer agreement is signed and in reZEN; the buyer understands what they agreed to. [Advocate]
2. Pre-approval is in hand, or the lender introduction is made and the buyer has an appointment. [Advisor]
3. Their goals are written down: lifestyle and financial, the must-haves, the budget, the areas, the timeline. [Consultant]
4. Search alerts are set to those criteria, and they know how to react when something comes in. [Educator]
5. They know how showings get booked, how fast the market moves, and what writing an offer will take. [Educator]
6. They've been told, in writing, how wire fraud works and that wiring instructions are confirmed by phone with the title company, never from an email. [Advocate]

### Checkpoint 2, both sides: accepted offer

1. The executed contract is in reZEN and the checklist item for it is pending or accepted. [Advocate]
2. Every deadline is read from the signed contract, confirmed by you, and on your calendar: earnest money, disclosures, inspection objection and resolution, appraisal, HOA documents, loan commitment, title, survey, closing, possession. [Consultant]
3. Earnest money is delivered and the receipt is filed. [Advocate]
4. Seller side: disclosures delivered to the buyer with proof. Buyer side: disclosures received and reviewed with the buyer. [Educator]
5. Inspections are scheduled, and access is arranged. [Consultant]
6. Title is opened and the TC, if there is one, has the file and has been introduced to the client. [Consultant]
7. Buyer side: the lender has the contract and the appraisal is ordered. Seller side: the appraisal access plan and support package are ready. [Advisor]
8. The client has the what-happens-next email: the dates, what each one means, who they'll hear from. [Educator]
9. The wire-fraud warning has been repeated now that money is about to move. [Advocate]

The under-contract skill runs this checkpoint as part of its setup. If it already ran for this deal, don't run it again; show the result from the deal file.

### Checkpoint 3, both sides: before closing

1. Every contingency is removed or resolved in writing, and the removals are in reZEN. [Advocate]
2. Buyer side: the lender has issued clear to close. Seller side: you've confirmed it with the buyer's agent. [Advisor]
3. The settlement figures have been reviewed with the client against the contract: credits, repairs, prorations. Confirm it happened; never record the figures. [Advisor]
4. Agreed repairs are done, with receipts and photos shared. [Advocate]
5. The final walkthrough is scheduled. [Consultant]
6. Wire instructions were verified by phone with the title company, and the client knows never to act on wiring instructions from an email. [Advocate]
7. Utilities, possession and the move date are confirmed; keys, openers and codes have a handoff plan. [Consultant]
8. The client knows where closing is, when, what to bring, and how long it takes. [Educator]
9. Seller side: sign removal and lockbox pickup are scheduled. Buyer side: homeowner's insurance is bound. [Consultant]

### Checkpoint 4, both sides: after closing

1. The closing documents reached the client, and they know where to keep them for tax time. [Educator]
2. The reZEN checklist is approved and the file is complete. [Advocate]
3. The thank-you went out, and the keys or the proceeds are confirmed. [Consultant]
4. The review ask is drafted or sent, timed a week or two after closing. [Consultant]
5. The client has your vendor list for what comes next: movers, painters, cleaners, the trades. [Consultant]
6. My People shows them as a past client with the home anniversary and the property address, or memory holds it for the next refresh. [Consultant]
7. Next year's check-in is on your calendar. [Consultant]
8. You've asked, lightly, who else they know who's thinking about a move. [Consultant]

### Checkpoint 5, both sides: the yearly check-in

1. Their goals: have they changed? Lifestyle, family, work, the horizon for this home. [Consultant]
2. The home as an asset: a market update for their neighborhood, and a value range from the agent's own comps, never a number pulled from a portal. [Advisor]
3. If they plan to move in a few years: what would enhance value, and is this still the right property for that plan. [Advisor]
4. Anything they need help with on the home, and the vendor list. [Consultant]
5. My People is updated, or memory holds it for the next refresh: contact details, the household, anything that changed. [Consultant]
6. Next year's check-in is on the calendar. [Consultant]

## 5. The agent's page

Under about 250 words, so it reads on a phone.

**Checkpoint [N] of 5: [name]. [Address], [side]. [Trigger date, such as "closing Friday 12-05".]**

Done: [count]. Open: [count]. Can't tell: [count].

- Done: [item], [evidence in a few words]. [Role]
- Open: [item], [what to do, by when]. [Role]
- Can't tell: [item]. [One yes-or-no question.] [Role]

**Next step:** one line.

**Client update:** "Drafted, in your drafts." or "Not drafted: [why]."

Then: "Say 'passed' when the opens are done and I'll mark checkpoint [N] passed."

One more line, only at these two, and only on the agent's page: at checkpoint 3, "Closing week: eat, sleep, phone off at nine." At checkpoint 4, "The file is done. Take the afternoon." Nothing of the kind on any other checkpoint; the pace skill owns the rest. Skip both if memory says "Pace: off".

Order the lines: Can't tell first, then Open, then Done. At most two questions in a run; if more than two items are Can't tell, ask the two most consequential and list the rest as Open.

## 6. The client's update

Draft one email to the client, in the agent's voice, under about 200 words. Subject: "Where we are on [street address]". Three short parts:

1. **Where we are.** The checkpoint in plain words, one or two lines.
2. **What's been done for you.** Only items marked Done, written as work the agent did, not as a checklist. Never a step that is Open or Can't tell. Never a step that didn't happen.
3. **What's next, and what you do.** The next dates and the client's own part, plainly.

No dollar figures. No contract language. No role labels; those are for the agent. For checkpoint 2, the under-contract skill's what-happens-next email is this update. For checkpoint 4, keep it to thanks, the documents, the vendor list and the yearly check-in. For checkpoint 5, it's the goals question and the market update, and it's a conversation starter, not a report.

Create the draft the way the deal skill does (Gmail draft, Outlook draft, or copy-ready; never send). Never draft contract terms, legal positions or dollar figures.

**The client's flight plan, if they want it.** If the agent says "give them the flight plan" or memory says this client gets one: create a Google Doc "Your flight plan, [street address]" in My Brain/Clients/[Client Name], one page: the five checkpoints with the ones passed marked and dated, where we are, what's next, and the work done so far (Done items only, in plain language). Create a new dated copy at each checkpoint; never edit an earlier one. The agent shares the link themselves. Never put a step that didn't happen in it.

## 7. Mark it passed, and remember

When the agent says "passed", or every item is Done:

- Save to memory: "[Client], [address]: checkpoint [N] passed [date]." Save any answers they gave as dated facts so you never ask again.
- Append to the deal file by creating a new dated "Deal," file, the way the deal skill does, with a Flight plan section: each checkpoint, passed or not, with its date.
- For checkpoint 4, put next year's check-in on the calendar: an all-day event "[Client]: yearly check-in, [street address]" on the closing anniversary, with a reminder a week before. For checkpoint 5, the same for the following year. Never twice: check for an existing event with that title first.
- **The card on the board.** If memory has "My Deals board: [link]": find this deal's document in the `deals` collection by its key (the deals skill's table) and write to it, pinned to the version you read. When you run a checkpoint that isn't passed yet, `checkpointDue` N. When the client's update is drafted and the document has a stretch, `stretch` with its `hear` set to the update's opening line and everything else in it as you read it; if there's no stretch, leave it, and the next `/deal` builds one. When the agent says "passed", `checkpoint` N, `checkpointDue` 0, and the stretch's `toward` N plus 1 (5 at most) with its steps as you read them. Set `lastEditBy` and `updatedAt`. Write the fields; never replace the document, and leave `meta/board` alone. If there's no document for the deal, the next `/deal` or `/deals` run adds it; don't start one here. If the page can't be reached, carry on.

## When the morning message calls this skill

The today skill watches the dates. When a deal reaches a checkpoint moment (a listing goes live tomorrow, a contract was accepted in the last 2 days, closing is 5 business days out, a closing passed in the last 7 days, a home anniversary is inside 7 days), it adds one line under YOUR DEALS: "Checkpoint: [address], [name]. Say 'checkpoint [client]' and it's a two-minute check." Once per checkpoint per deal, remembered in memory. It never runs the check unattended, because the check is a conversation.

## How drafts sound

- Their voice comes first. Their Instructions for Claude and what memory holds about how they write win over anything here.
- By default: short, plain, and sounding like them on a good day. Open with the point. Sign off the way they sign in their sent mail.
- No AI tells: no "I hope this finds you well", no piles of exclamation points, no em dashes or en dashes.
- Plain text. No bold, no bullet symbols, no headings in an email.
- Fair housing: describe the property and the facts. Never describe people, or a neighborhood by who lives there.
- Never put a Social Security number, an account number or loan figures in a draft.
- Never invent a name, number, date or commitment. If it wasn't said or written, write [NEEDS REVIEW].

## Rules

- Read only in reZEN. Nothing here creates, changes, sends or signs anything there.
- Draft, never send. The only calendar events you create are the yearly check-in reminders in step 7, on the agent's own calendar, with no guests.
- Never show a client a step that didn't happen.
- Create the deal file and the flight plan, never edit one.
- Plain words. Never say MCP, API or tool call to the agent. Call it "the reZEN reader".
- If the agent says something here is wrong, the wrong skill takes it from there: it puts it right for them and drafts the note to Lance.
- In a chat they're in, name every file you save with its link, not only its folder. If Google Drive gives no link, give the file's exact name and the folder it is in.
- In a chat they're in, if memory doesn't have "Send lock: confirmed", do the Lock sending steps in the today skill before the first draft goes into their mail.
