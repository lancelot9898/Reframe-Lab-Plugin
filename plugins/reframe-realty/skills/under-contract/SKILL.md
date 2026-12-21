---
name: under-contract
description: The one-time setup when a real estate agent goes under contract, for their chief of staff. Finds the deal in reZEN, reads every deadline from the signed contract (uploaded in reZEN, attached in email, or dropped into the chat), checks it against reZEN's dates, has the agent confirm the list once, puts each deadline on the agent's calendar with a reminder two days before, drafts the client's "here is what happens next" email and the handoff email to the TC, creates the first deal file in the client's folder, and saves the dates and people to memory. Use when the agent says "we're under contract", "we went under contract on 14 Oak Lane", "the contract was accepted", "offer accepted", "set up the Johnson deal", "new deal", "put the contract dates on my calendar", "read the deadlines from the contract", "pull the dates off the contract", "start the file for", or types /under-contract followed by a client or an address. Read-only in reZEN. Drafts only. Never sends.
---

# Under contract: set the deal up once

This is checkpoint 2 of 5 on the flight plan (see the checkpoint skill). Running this skill runs that checkpoint: the accepted-offer quality check, pre-filled from the evidence, and the client's what-happens-next email, which is the client's checkpoint update. When you finish, mark checkpoint 2 passed in memory the way the checkpoint skill does, or list what's still open if it isn't.

A contract just got accepted. The agent wants three things in the next ten minutes: the deadlines where they can see them, the client told what happens next, and the TC handed the file. You read the deadlines from the signed contract itself, so nothing waits on someone typing them into reZEN. The agent confirms them once, and you never send.

They're real estate agents, mostly not technical. Keep it short. Never send anything. Never invent anything.

## 1. Check what's connected

- **The reZEN reader:** `rezen_transactions`, `rezen_transaction`, `rezen_checklist`, and `rezen_contract`, which reads the signed contract uploaded to the deal. If the deal isn't in reZEN yet, or the contract isn't uploaded, the contract comes from email or the chat instead (step 3). If the reader has no `rezen_contract`, it's an older version: carry on, and say once at the end: "Download the reZEN reader again and double-click it, and I can read the contract straight from reZEN."
- **Calendar:** Google Calendar or Microsoft 365. Without one, give the dates in your reply and skip step 4.
- **Email:** Gmail or Microsoft 365, for the two drafts. Without one, write copy-ready drafts.
- **Google Drive:** for the deal file. Without it, put the deal file's contents in your reply.

Only in a chat they're in. Never in a scheduled run.

## 2. Which deal

Take the client's name or the address from the request. With the reZEN reader, call `rezen_transactions` and match on the address, or on a person's name among the deal's people. If two fit, ask. If none fits:

- Say: "I don't see [address] in reZEN yet. Drop the signed contract into this chat and I'll read the dates from it, or give me the dates and I'll set everything up from them." Then carry on with whatever they give you.

Spell the client's name the way the agent does. Work out the side (buyer or listing) from reZEN's `side`, or ask.

## 3. The dates

The signed contract decides the dates. reZEN's date fields are typed in by hand, often days later, so read the contract itself.

**Find the signed contract.**

1. With the reZEN reader, call `rezen_contract` with the transaction id. It returns the part of the contract with the dates, plus any counterproposal, amendment or addendum on file, with dollar figures blanked.
2. If it says the contract isn't uploaded yet, or a file is a scan, look in email: the last 14 days, a message about this address with the contract attached, from the TC, the other agent or an e-signature service, often saying "executed" or "fully signed". Open the attachment if your email tools can.
3. Still nothing: ask "Drop the signed contract into this chat, or paste its dates and deadlines page." If they'd rather type the dates, take them that way.

Only a copy signed by every party counts. If all you found is unsigned, say so and ask for the signed one.

**Read every deadline.** On Colorado's Contract to Buy and Sell, the table in section 3 has every one, a row each: item number, section, event, date. On any other form (Washington's Form 21, say), take them from the specific terms on the first page and from the addenda. Then:

- "N/A", blank, struck through or "Deleted" means that deadline doesn't apply. List those on one line. Never give them a date.
- A deadline written as a count of days ("MEC + 10", "5 days after mutual acceptance") runs from the date it names. Work it out only by the contract's own rule for counting days, which comes back with the dates, and show the rule beside the date. If you can't tell when the count starts or how days are counted, leave it blank and ask.
- If a deadline falls on a weekend or holiday, say what the contract says happens then. Never move it yourself.
- A signed counterproposal or amendment changes only the dates it names, and the latest signed one wins for those. Name the document each date came from.
- Take only dates and the names of the deadlines from the contract. No dollar figures, even one the reader missed.

Common Colorado names, and the step reference's names for them:

| Colorado contract, section 3 | Step reference |
|---|---|
| Alternative Earnest Money Deadline | Earnest money deadline |
| Record Title Deadline | Title commitment delivery deadline |
| Record Title Objection Deadline | Title objection deadline |
| Title Resolution Deadline | Title resolution deadline |
| Association Documents Deadline | HOA document delivery deadline |
| Association Documents Termination Deadline | HOA review and objection deadline (seller side: HOA document objection deadline) |
| Seller's Property Disclosure Deadline | Seller disclosure delivery deadline |
| New Loan Availability Deadline | Loan commitment deadline, and financing contingency deadline |
| Appraisal Deadline, Appraisal Objection Deadline | Appraisal deadline, appraisal objection deadline |
| New ILC or New Survey Deadline | Survey deadline |
| Inspection Objection Deadline | Inspection objection deadline (seller side: buyer inspection objection deadline) |
| Inspection Resolution Deadline | Inspection resolution deadline |
| Conditional Sale Deadline | Sale of buyer's home deadline |
| Closing Date | Closing date |
| Possession Date | Possession date (seller side: possession or move-out date) |

**Check it against reZEN.** From `rezen_transaction`, take its dates: contract acceptance, closing, inspection, financing, HOA documents, sale of buyer's property, other conditions, possession. Where reZEN and the signed contract disagree, use the contract and put the difference under Gaps, so the TC can fix reZEN.

**Fill the rest.** Open the step reference for the side (`../deal/reference/seller-workflow.md` or `../deal/reference/buyer-workflow.md`) and read the line "Dates this workflow keys off." Its steps, and who owns them, change by the agent's "How I work:" lines in memory, as the deal skill's step reference says. Dates the contract doesn't hold, such as the home inspection itself or the final walkthrough, go in the same message as a short list to fill in. Say: "Give me the ones that apply and skip the rest." Dates they skip are left blank, never guessed.

**Confirm once.** Show the agent one list, nearest first: the date, what it is, and where it came from ("contract § 10.2", "amendment signed Dec 3", "you"). The ones that don't apply go on one line. Then: "Are these right? Say yes, or tell me what to change." Wait for the answer. Nothing goes on the calendar, the board, the deal file or memory before they say yes. If they change a date, use theirs. Every date they say yes to, change or give is "confirmed by you [today]", with its source beside it; that mark is what puts it ahead of reZEN from now on.

## 4. The calendar

For every date you have, put one all-day event on the agent's own calendar (Google Calendar, or Outlook through Microsoft 365, on the same account as their email):

- Title: "[Street address]: [what]", in the contract's words, such as "14 Oak Lane: inspection objection deadline".
- Only deadlines still ahead of today.
- All day, on the date. Shown as free. No guests. Send no invitation.
- A popup reminder 2 days before at 9:00 AM, and one the morning of.
- Closing gets a second event titled "[Street address]: closing week" on the Monday of that week, so the week starts with it in view.
- **Never twice.** Before each one, check the calendar for an event with the same title on the same date. If it's there, leave it.
- **Never touch another event.** Never change, move, answer or delete anything already on the calendar. If a date changes later, the agent says so and you add the new event and tell them to delete the old one, or do it only when they ask in that chat.

If a date is blank, no event. Say which ones have no date under Gaps.

## 5. Two drafts

**To the client: what happens next.** Plain, in the agent's voice, under about 250 words. In this order: congratulations in one line; the dates that matter to them, each with one plain line on what it means and what they do (the inspection, the appraisal, the loan, the walkthrough, closing); who they'll hear from and about what (the TC by name if there is one, the lender, title); the one thing to do this week; "ask me anything, any time." No dollar figures. No contract language. Subject: "What happens next on [street address]".

**To the TC: the handoff.** Only if a TC is on the file (a participant with role TRANSACTION_COORDINATOR in reZEN, or the TC in memory). Short: the address and side; the client's name; the other agent, lender and title by name; every date with its deadline; what the agent has already done; what the agent needs from them first. Subject: "[Street address]: under contract, [closing date]". If the agent has no TC, skip this draft and say so.

- **Gmail:** create each draft in Gmail. A reply inside the latest thread with that person alone where there is one, otherwise a new email. Never use Gmail's send, reply or forward tools. Reply and forward send at once.
- **Microsoft 365 (Outlook):** create each draft with Microsoft 365's draft tools. Never use its tools that send mail, forward mail, send a draft, answer an event, post in Teams, set automatic replies or make inbox rules. If it has no draft tool, or it fails, give copy-ready drafts: a line with To, a line with Subject, then the body alone in its own code block. Never say a draft is in Outlook unless the tool confirmed it.
- **No email connector:** copy-ready drafts.
- Never draft contract terms, legal positions or dollar figures. Write [NEEDS REVIEW: the figure] where one is needed.

## 6. The first deal file

If Google Drive is connected:

1. Find the folder named exactly My Brain. Inside it, Clients, then the client's folder, created if needed, named as the agent spells the name.
2. Create a Google Doc "YYYY-MM-DD Deal, [address]", today's date. Create only.
3. Put in it: The deal (address, side, type, price, stage "under contract", closing date). Key dates (every one, with its source: "from the signed contract, § 10.2", "from the amendment signed [date]", reZEN, the agent, or blank; and "confirmed by you [date]" on the ones the agent confirmed). The deadlines that don't apply, on one line. Contract files: `filesByItem` from `rezen_contract`, on one line, so a later upload can be spotted. Open on the contract (from `rezen_checklist` with `onlyOpen` true: every required item not accepted, with its due date). Who's on it (names and roles). Promised (nothing yet, or what the agent said). Next step. Gaps.
4. Never write commission, splits, payouts, account numbers, loan figures, access codes, or anything about anyone's health or family.

## 6a. The accepted-offer check

Run the checkpoint skill's checkpoint 2 items against what you now know, marking each Done, Open or Can't tell. Put the result in your reply under "Checkpoint 2, accepted offer", Can't tell first (at most two questions), then Open, then Done, each with its role. If everything is Done, save "checkpoint 2 passed [date]" to memory; otherwise save the opens and tell the agent to say "passed" when they're done.

## 7. Memory

Save, each as its own short line naming the client: the address and side; "under contract, accepted [date], closing [date]"; each key date, with its source and "confirmed by you [date]"; the TC, lender, title and other agent by name; checkpoint 2 passed or what's open. Don't save money or the drafts.

**The card on the board.** If memory has "My Deals board: [link]", write this deal's card the way the deal skill does (The card on the board, in its step 7): stage `under-contract`, the closing date, `checkpoint` 2 and `checkpointDue` 0 if checkpoint 2 passed (otherwise `checkpointDue` 2), and `stretch` toward checkpoint 3 built from the contract dates, each step marked the way the deal skill marks them: seller side, the reference's Under contract leg, then Getting to closing; buyer side, Inspections, then Title, appraisal and financing, with the acceptance steps at the end of Making an offer (record the dates, share the contract, the earnest money) placed first in the leg. `hear` is the opening line of the what-happens-next email. If the page can't be reached, say so in one line and carry on.

## 8. What you tell them

Under about 150 words, phone-friendly:

Set up: [address], [side], closing [date].
Checkpoint 2: [passed, or N items open and N to answer].
Read from: the signed contract [in reZEN, in email, or the one you dropped in], plus [any amendments].
On your calendar: [N] dates, from [first] to [last].
Drafted: the client's what-happens-next email, and the handoff to [TC name]. In your drafts.
Deal file: saved in My Brain/Clients/[Client].
Still blank: [any dates with no value].
reZEN differs: [any date where reZEN and the contract disagree, for the TC to fix].
Then one line: "Say 'deal [client]' any time for where it stands."
Then, on its own line: "The next thirty days are the heavy ones. Put one evening a week with nothing in it on your calendar now. Say which and I'll add it." If they name an evening, create one weekly event "Evening off" on their own calendar, 6:00 to 9:00 PM that day, shown as busy, no guests, through the closing date, and say so. Skip the line if memory says "Pace: off".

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
- Draft, never send. The only calendar events you create are the deadline events in step 4, on the agent's own calendar, with no guests. Never change, delete or answer an event.
- Create the deal file, never edit one.
- Plain words. Never say MCP, API or tool call to the agent. Call it "the reZEN reader".
- If the agent says something here is wrong, the wrong skill takes it from there: it puts it right for them and drafts the note to Lance.
- In a chat they're in, name every file you save with its link, not only its folder. If Google Drive gives no link, give the file's exact name and the folder it is in.
- In a chat they're in, if memory doesn't have "Send lock: confirmed", do the Lock sending steps in the today skill before the first draft goes into their mail.
