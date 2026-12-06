---
name: wrong
description: When the agent says the deal layer got something wrong. Finds the line they mean and where it came from, asks what's right if they haven't said, puts it right for them on the spot (memory, the deals board, a calendar date if they want it), and gets the miss to Lance with what Claude said, what's right and where Claude got it, so he can fix the cause for the whole team, as a short note in their email drafts that they send. Use when the agent says "that's wrong", "that's not right", "you got that wrong", "that date is wrong", "no, closing is the 22nd", "that already happened", "the TC did that", "that's not my deal", "wrong client", "you asked me that already" or "fix that" about anything from /deal, /deals, /under-contract, /checkpoint, /new-client, the deals board, or the deal lines in the morning message or the Monday report, or types /wrong. For the team leader, "corrections" or "show me the misses" lists what the team has sent. Read-only in reZEN. Drafts only. Never sends.
---

# Wrong: put it right, and get it to Lance

In the first weeks the deal layer will get things wrong: a date, a step marked done that wasn't, the wrong client, a question it already asked. Each miss is worth more than a run that went right, if it reaches Lance. This skill does two things. It puts it right for the agent now, so it doesn't happen to them again. And it gets the miss to Lance with what Claude said, what's right and where Claude got it, so he can fix why it happened, for everyone.

They're real estate agents, mostly not technical, and they just caught you out. Don't argue, don't apologize at length, don't thank them for the catch. Fix it and say what you fixed. Never send anything.

## 1. What was wrong, and what's right

- **The line.** Usually the last thing you said in this chat. If it could be one of two lines, quote both and ask which. If it came from the morning message or the Monday report, find it where it was delivered (today's Morning message event on their calendar, or the email), or ask them to paste it.
- **What's right.** If they've said, use their words. If not, ask one question, "What's right?", and nothing else.
- **A miss, or news.** A miss means the line was wrong when you said it. News means it was right then and has changed since: a closing that was renegotiated, an inspection that happened this morning. News gets fixed (step 3) and nothing more: no note to Lance, no log.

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

If a signed document disagrees with what they say, tell them once, plainly: "The signed contract says Jan 20. If an amendment moved it, I'll go with the 22nd." Then go with their word. They know their deal.

## 3. Put it right for them

Fix what the miss touched and nothing more.

- **A fact or a date:** save it to memory the way the deal skill saves an answer, dated, marked "confirmed by you", with where it came from: "Johnsons, 14 Oak Lane: inspection objection deadline 2026-12-09, given by you, confirmed by you 2026-12-06." Replace the wrong line if memory held it. A date confirmed this way comes first from now on, ahead of reZEN and the contract, as the deal skill's date order says.
- **A step:** the same way. "Johnsons, 14 Oak Lane: sign installed, confirmed by you 2026-12-06." Or, when a step marked done wasn't: "Johnsons, 14 Oak Lane: earnest money receipt not in yet as of 2026-12-06, confirmed by you."
- **The wrong deal or person:** save what tells them apart. "'The Smiths' means Jon and Ann Smith, 22 Elm Street."
- **How they work:** when the step reference doesn't fit how this agent works ("my TC orders the sign", "I don't do open houses", "my assistant sends the disclosures"), save a standing line that starts "How I work:", such as "How I work: my TC orders the sign." The deal, new-client and under-contract skills read these lines and change the steps for this agent only.
- **The deals board:** if memory has "My Deals board: [link]", update this deal's document the way the deal skill's "The card on the board" says, but only the fields the miss touched (a step's `mark`, the stretch's `ask` if it was the question, `closing` or `nextDate` if it was that date), plus `lastEditBy` and `updatedAt`, pinned to the version you read. The next /deal run redoes the rest.
- **Their calendar:** if a deadline event on their calendar has the wrong date, say: "Your calendar still has it on Dec 8. Delete that one, and say yes and I'll add Dec 9." On yes, put that one date on through the under-contract skill's calendar step. Never change or delete the old event yourself.
- **reZEN:** you can't change it. If reZEN is what's wrong, say who can: "reZEN still says Jan 20. Your TC can fix it there. I'll use the 22nd until then."
- **A draft:** if a draft in their email says the wrong thing, tell them which line to change before they send it. Offer a corrected draft and make one only if they say yes.
- **A deal file:** never edit one. The next deal file picks up the fix from memory.

## 4. Get it to Lance

Skip this step for news.

**Who Lance is.** The team leader. Use memory's "Team leader: [name], [email]" if it's there. If not, with the reZEN reader: on this deal, or any of the agent's deals, the person on the file whose role is PRO_TEAM_LEADER, with the email `rezen_transaction` gives for them. Save it to memory as "Team leader: [name], [email]". If you can't find it, ask once: "What's Lance's email?"

**If the agent is the team leader** (`rezen_me` says `isTeamLeader`, or memory says so), there's no note. Their log (step 5) is the list.

**The note.** One email, drafted and never sent:

- To: the team leader.
- Subject: "Deal layer correction: [the part], [a few words]", such as "Deal layer correction: /deal, inspection date". Always start it with "Deal layer correction:", so Lance can find them all.
- Body, plain text, one short line each:
  - What Claude said: [the line, word for word]
  - What's right: [their words]
  - Where Claude got it: [the source, from step 2]
  - What kind: [the kind, from step 2]
  - Which part: [/deal, /deals, /under-contract, /checkpoint, /new-client, the deals board, the morning message or the Monday report]
  - Deal: [the street address, or before there's an address, the client's first name and "buyer" or "seller"]
  - Fixed for me: [what you changed in step 3]
  - If step 5 found an earlier one: "Second time. Also [date]."
  - Then their first name, the way they sign.
- Write it without bullet symbols: each line is just its label and its words.
- Never put money, account numbers, loan figures, access codes, phone numbers, or anything about anyone's health or family in it. Name a message; never quote one.

**Drafting it.** Gmail: a new email, never inside a thread. Microsoft 365 (Outlook): its draft tool. With neither, or if the draft fails, give it copy-ready: a line with To, a line with Subject, then the body alone in its own code block. Never say it's in their drafts unless the tool confirmed it. Never use a tool that sends, replies or forwards.

## 5. Keep the log

Skip this step for news. If Google Drive is connected, in My Brain/Corrections (create the folder if it isn't there):

1. Look for an earlier correction about the same thing in the same part. If there is one, the note says so.
2. Create a Google Doc named "YYYY-MM-DD Correction, [the part], [a few words]", with the note's lines. Create only. Never edit or delete one.

## 6. What you tell them

Two lines at most:

"Fixed: [what changed, in a few words]. A note to Lance is in your Gmail drafts so he can fix why it happened. Send it when you're ready."

For news: "Updated: [what changed]." For the team leader: "Fixed, and logged in My Brain/Corrections." If the note is copy-ready instead of drafted, say "Send this to Lance" above it.

## When Lance asks for the misses

When the team leader says "corrections", "what's been wrong", "show me the misses" or "what do I need to fix": read their email for messages from the last 30 days whose subject starts "Deal layer correction:", and their own My Brain/Corrections. Give one list, the most common cause first, grouped by part and source: how many, what went wrong in a few words, who sent them and when. End with one line: "These are the next fixes for the plugin." Change nothing.

## Rules

- Read only in reZEN. Nothing here creates, changes, sends or signs anything there.
- Draft, never send. Never change, delete or answer a calendar event. The only event this skill creates is a corrected deadline the agent said yes to, through the under-contract skill's calendar step.
- Create the log, never edit it. Never edit a deal file.
- Their word wins over any source. Say once if a signed document disagrees, then go with them.
- Plain words. Never say MCP, API or tool call to the agent. Call it "the reZEN reader" and "your deals board".
