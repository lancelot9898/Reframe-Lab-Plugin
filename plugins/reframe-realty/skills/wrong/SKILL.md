---
name: wrong
description: When the agent says the deal layer got something wrong. Finds the line they mean and where it came from, asks what's right if they haven't said, puts it right for them on the spot (memory, the deals board, a calendar date if they want it), and gets the miss to Lance with what Claude said, what's right and where Claude got it, so he can fix the cause for the whole team, as a short note in their email drafts that they send. Use when the agent says "that's wrong", "that's not right", "you got that wrong", "that date is wrong", "no, closing is the 22nd", "that already happened", "the TC did that", "that's not my deal", "wrong client" or "you asked me that already" about anything from /deal, /deals, /under-contract, /checkpoint, /new-client, the deals board, or the deal lines in the morning message or the Monday report, or types /wrong. For the team leader, "corrections" or "show me the misses" lists what the team has sent. Read-only in reZEN. Drafts only. Never sends.
---

# Wrong: put it right, and get it to Lance

In the first weeks the deal layer will get things wrong: a date, a step marked done that wasn't, the wrong client, a question it already asked. Each miss is worth more than a run that went right, if it reaches Lance. This skill does two things. It puts it right for the agent now, so it doesn't happen to them again. And it gets the miss to Lance with what Claude said, what's right and where Claude got it, so he can fix why it happened, for everyone.

They're real estate agents, mostly not technical, and they just caught you out. Don't argue, don't apologize at length, don't thank them for the catch. Fix it and say what you fixed. Never send anything.

Not for this skill: an edit to a draft they asked for ("make it Friday", "shorter") is not a miss. Just make the edit.

## 1. What was wrong, and what's right

- **The line.** Usually the last thing you said in this chat. If it could be one of two lines, quote both and ask which. If it came from a morning message or a Monday report, find it where it arrived that day (the calendar event or the email), or ask them to paste it.
- **What's right.** If they've said, use their words. If not, ask one question, "What's right?", and nothing else.
- **A miss, or news.** It's news only when what shows the right answer is dated after you said the line: an amendment signed since, an email that came in since, an inspection that happened this morning. If the right answer was already somewhere you read or could have read when you said it, it's a miss. If you can't tell, it's a miss. News gets fixed (step 3) and nothing more: no note to Lance, no log.

## 2. Where it came from

Before you fix anything, work out why you said it. Look back at what you read and name the source exactly:

- **reZEN:** which field. A date field, a checklist item's status or due date, a person's role on the file.
- **The signed contract, as the reader returned it:** which line.
- **Email or texts:** whose message, and its date. Name it; never quote it.
- **A deal file:** which one, by its date.
- **Memory:** the line.
- **The step reference:** the step and its due rule, when the workflow says one thing and this agent works another way.
- **Your own reading:** you inferred it from weaker evidence than the skill's rules allow, or matched the wrong deal or person.
- **Not sure:** say so. Never make a source up.

Then the kind of miss: a wrong date, a wrong mark (done, open or can't tell), the wrong stage or phase, the wrong person or role, the wrong deal, a wrong count, a question already answered, something left out, or a draft that said something untrue.

**When a signed document says otherwise.** Before you confirm a new date for anything the contract sets (a deadline, the closing, possession), find where the current date came from: the newest deal file's key dates name their source, and if they don't, or there's no deal file, call `rezen_contract` and read that line. If a signed contract or amendment says something else, show the line: "The signed contract says Feb 10." Then:

- If you misread it, or they name a signed amendment that moved it, their date is confirmed (step 3).
- If not, don't replace the signed date. Save what they said as pending: "Johnsons, 14 Oak Lane: closing Feb 12 per you, 2026-12-06; the signed contract says Feb 10; waiting on the amendment." The signed date stays on their calendar and the board, and the deal skill shows both under Gaps until the amendment is in reZEN or email. Say: "I'll keep Feb 10 until the amendment's signed, and show both."

## 3. Put it right for them

Fix what the miss touched and nothing more.

- **A fact or a date:** save it to memory the way the deal skill saves an answer, dated, marked "confirmed by you", with where it came from: "Johnsons, 14 Oak Lane: inspection objection deadline 2027-02-03, given by you, confirmed by you 2026-12-06." Replace the wrong line if memory held it. A confirmed date comes first from now on, and when two confirmed dates disagree, the later confirmation wins.
- **Money:** a wrong price, GCI or any other figure is never saved anywhere. It's fixed in reZEN: "That comes from reZEN. Your TC can correct it there."
- **A step:** the same way. "Johnsons, 14 Oak Lane: sign installed, confirmed by you 2026-12-06." When a step marked done wasn't: "Johnsons, 14 Oak Lane: earnest money receipt not in yet as of 2026-12-06, confirmed by you." The deal skill keeps that step open until something dated after that line shows it done.
- **The wrong deal or person:** save what tells them apart. "'The Smiths' means Jon and Ann Smith, 22 Elm Street." If they mean you pulled the wrong one of their deals, fix the match and nothing else. Only when a deal isn't theirs at all, ask first: "Keep 9 Pine Court off your board for good?" On yes, save it with its reZEN id: "Not my deal: 9 Pine Court, reZEN [transactionId]." The deals skill leaves that one transaction off their own board and counts it under Gaps.
- **How they work:** when the step reference doesn't fit how this agent works ("my TC orders the sign", "my assistant sends the disclosures", "I don't do open houses"), save a standing line that starts "How I work:", such as "How I work: my TC orders the sign." The deal, new-client and under-contract skills read these lines and change the steps for this agent's own deals. A "How I work:" line can change who owns a step, but it never takes away a step tied to a checklist item, a contract deadline or a checkpoint. If they say they don't do one of those, it stays on the list with them as its owner, and the note to Lance says so.
- **The deals board:** if memory has "My Deals board: [link]", update this deal's document the way the deal skill's "The card on the board" says, but only what the miss touched: a step's `mark` or `due`, the stretch's `ask` if it was the question, `closing` or `nextDate` if it was that date, `active` false for a deal that isn't theirs. Then work out `health` again by the deals skill's rules, and set `lastEditBy` and `updatedAt`, pinned to the version you read. If `meta/board`'s `needsYou` holds a line the fix settled, remove that one line and leave the rest, pinned to the version of `meta/board` you read. That's the one write to `meta/board` outside the deals skill. The next /deal run redoes everything else.
- **Their calendar:** if an event a deal skill put on their calendar is now wrong (a deadline, the closing week, a consultation), say: "Your calendar still has it on Feb 8. Delete that one, and say yes and I'll add Feb 9." On yes, add the right one through the step of the skill that made it (the under-contract skill's calendar step, or the new-client skill's). When the closing moves, that includes the closing week. Never change or delete an event yourself.
- **reZEN:** you can't change it. If reZEN is what's wrong and the signed contract or amendment agrees with the agent, say who can fix it: "The signed amendment says Feb 12, and reZEN still says Feb 10. Your TC can fix it there. I'll use Feb 12."
- **A draft not yet sent:** tell them which line to change before they send it. Offer a corrected draft and make one only if they say yes.
- **Something that already went to a client:** a sent update, or a flight plan they shared. Say so plainly, and offer to draft a short correction to the client, which they send. A new flight plan comes from the checkpoint skill; never edit the one they shared.
- **A deal file:** never edit one. The next deal file picks up the fix from memory.
- **A teammate's deal**, when the team leader corrects it: the fix lands in the leader's memory and board only. Say: "[Name]'s Claude still has it. Tell them, or they can say 'that's wrong' too."

## 4. Check the log

Skip this for news. If Google Drive is connected, look in My Brain/Corrections for an earlier correction about the same thing in the same part. If there is one, the note and the log say "Second time. Also [date]."

## 5. Get it to Lance

Skip this for news.

**Who Lance is.** The team leader. Use memory's "Team leader: [name], [email]" if it's there. If not, with the reZEN reader: on this deal, the person on the file whose role is PRO_TEAM_LEADER, with the email `rezen_transaction` gives for them. Confirm it once before you save it: "I'll send these to [name] at [email]. Right?" Then save "Team leader: [name], [email]". If you can't find one, ask once: "What's Lance's email?"

**If the agent is the team leader** (the team leader's email is their own, from `rezen_me`, or memory says they lead the team), there's no note. The log is their list.

**The note.** One email, drafted and never sent:

- To: the team leader.
- Subject: "Deal layer correction: [the part], [a few words]", such as "Deal layer correction: /deal, inspection date". Always start it with "Deal layer correction:", so Lance can find them all.
- Body, plain text, one short line each, each just its label and its words, no bullet symbols:
  - What Claude said: [the line, word for word]
  - What's right: [their words]
  - Where Claude got it: [the source, from step 2]
  - What kind: [the kind, from step 2]
  - Which part: [/deal, /deals, /under-contract, /checkpoint, /new-client, the deals board, the morning message or the Monday report]
  - Deal: [the street address, or before there's an address, the client's first name and "buyer" or "seller"]
  - Fixed for me: [what you changed in step 3]
  - "Second time. Also [date]." if step 4 found one.
  - Then their first name, the way they sign.
- Before you draft it, take out of "What Claude said" and "What's right" every dollar figure (GCI included), phone number, email address, account number and access code, each replaced with [removed], and leave out anything about anyone's health or family, or their reasons for a change. Name a message; never quote one.

**Drafting it.** Gmail: a new email, never inside a thread. Microsoft 365 (Outlook): its draft tool. With neither, or if the draft fails, give it copy-ready: a line with To, a line with Subject, then the body alone in its own code block. Never say it's in their drafts unless the tool confirmed it. Never use a tool that sends, replies or forwards.

## 6. Keep the log

Skip this for news. If Google Drive is connected, in My Brain/Corrections (create the folder if it isn't there), create a Google Doc named "YYYY-MM-DD Correction, [the part], [a few words]" with the note's lines, cleaned the same way. Create only. Never edit or delete one.

## 7. What you tell them

Two lines at most:

"Fixed: [what changed, in a few words]. A note to Lance is in your [Gmail or Outlook] drafts so he can fix why it happened. Send it when you're ready."

For news: "Updated: [what changed]." For the team leader: "Fixed, and logged in My Brain/Corrections." If the note is copy-ready instead of drafted, say "Send this to Lance" above it. If there's no Google Drive, the team leader's reply carries the note's lines instead and says the log couldn't be saved.

## When Lance asks for the misses

When the team leader says "corrections", "what's been wrong", "show me the misses" or "what do I need to fix": read their email for messages from the last 30 days whose subject starts "Deal layer correction:", and their own My Brain/Corrections. Give one list, the most common cause first, grouped by part and source: how many, what went wrong in a few words, who sent them and when. End with one line: "These are the next fixes for the plugin." Change nothing.

## Rules

- Read only in reZEN. Nothing here creates, changes, sends or signs anything there.
- Draft, never send. Never change, delete or answer a calendar event. The only events this skill creates are corrected ones the agent said yes to, through the step of the skill that made the original.
- Create the log, never edit it. Never edit a deal file.
- Their word wins over anything you inferred or read in reZEN, email or memory. A signed contract gives way only to a signed amendment, or to your own misreading of it.
- Never save money anywhere, and never put it in the note or the log.
- Plain words. Never say MCP, API or tool call to the agent. Call it "the reZEN reader" and "your deals board".
- In a chat they're in, name every file you save with its link, not only its folder. If Google Drive gives no link, give the file's exact name and the folder it is in.
- In a chat they're in, if memory doesn't have "Send lock: confirmed", do the Lock sending steps in the today skill before the first draft goes into their mail.
