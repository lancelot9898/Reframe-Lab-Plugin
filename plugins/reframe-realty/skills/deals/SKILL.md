---
name: deals
description: The board, for a real estate agent's chief of staff, as a page in chat and as a pinned Deals board in their Claude sidebar. Every active buyer, seller and listing on one page, in the agent's stages: under contract by phase with days to close, the next date, potential GCI and a health flag; active listings; then pre-contract clients in three stages (searching or preparing to list, nurturing, initial contact) with a dollar on every line and the 60/30/10 read. Built from reZEN, the deal files in Google Drive, My People, memory and the calendar. For a team leader, "deals team" shows the team's deals by agent. Use when the agent says "what's on my board", "where do all my deals stand", "what's closing this month", "what's under contract", "show me my pipeline", "how many buyers do I have", "what's late", "deals team", "set up my deals board", "my deals board", "where's my deals board", "update my deals board", or types /deals. Read-only. Never sends.
---

# Deals: the board

The agent wants every deal on one page, with the ones that need them first. Not one deal (that's /deal), all of them. You build it from what reZEN, the deal files, My People and memory already hold. You never ask them to update anything, and once their board is set up it updates itself every day without them asking (Every day, by itself, below).

Keep it short. Never send anything. Never invent anything.

## 1. Check what's connected

- **The reZEN reader:** `rezen_transactions`, `rezen_transaction`, `rezen_checklist`, `rezen_me`, `rezen_team`. With it, reZEN is the source for everything under contract and every active listing. Without it, build the board from deal files, My People and memory, follow When reZEN doesn't answer (below) for the page, and say once at the end: "Install the reZEN reader and the board will read your contracts too."
- **Google Drive:** for the deal files (My Brain/Clients/*/ "Deal," files) and My People (My Brain/People). Without it, use memory alone and say so under Gaps.
- **Calendar:** for dates in the next 30 days. Without one, carry on.
- **Email and texts:** only to check whether a late item was actually done. Don't read the whole inbox for this.

## 2. Read

- **reZEN:** `rezen_transactions` for the open transactions and the active listings. For each open sale or lease closing in the next 45 days, `rezen_transaction` for the dates and `rezen_checklist` with `onlyOpen` true for the required count. For every open sale or lease and every active listing, `rezen_transaction` with `includeMoney` true for the potential GCI (step 4b). Skip referral transactions unless the agent asks.
- **Deal files:** the newest "Deal," file in each client folder, for stage, promises and the last next step.
- **My People:** the Google Sheet "My People" in My Brain/People. Rows with Type client and a Stage of buyer, seller, under contract, or any stage the agent uses. Read the Last contact and Budget or price columns.
- **Memory:** every client with an active search, a listing in preparation or a deal, and every budget or expected price the agent has given.
- **Calendar:** events in the next 30 days that name a client or an address.

Use the time zone on their calendar.

## 3. Put every client in a stage

Each client sits in exactly one stage. Use the physical definitions; nothing here is a feeling.

**Under contract** (from reZEN): a sale or lease with an acceptance date and no closing date in the past. Phase from the dates: under contract, inspections, title and financing, contingencies, getting to closing, closing this week.

**Active listing** (from reZEN): a listing transaction with a listing date and no contract yet.

**Searching** (buyers): the agent is showing them homes this month. Evidence: a showing on the calendar, a ShowingTime email, or the agent's own words in memory.
**Preparing to list** (sellers): a listing consultation happened and the home is being readied. Evidence: a consultation in memory or on the calendar, prep steps in email.

**Nurturing**: on a collection or a search alert (buyers), or planning to sell inside three months (sellers), with nothing above true.

**Initial contact**: has said they'll buy or sell sometime in the next twelve months, and nothing above is true.

Past clients, paused buyers and anyone with no stated intent stay off the board.

A client started with the new-client skill carries their stage and their next step from the newest "Deal," file in their folder; put that step in the line's Next. Move them up a stage only when the evidence above says so.

**Every line carries a number.** A buyer's budget or a seller's expected price, from the Budget or price column in My People, memory or the deal file. If there's none, write "$[NEEDS REVIEW]" and keep the line; never leave it at zero and never make one up.

## 4. Health, for everything under contract and every listing

- **Late:** a key date passed and nothing shows it was done; a required contract-stage checklist item (below) is past its due date and not accepted; a promise by the agent is past due.
- **Watch:** a required contract-stage checklist item is due in the next 3 days and not accepted; a key date is in the next 3 days; a promise is due tomorrow; or there has been no email, text or calendar event on the deal in 14 days while under contract.
- **On track:** none of the above.

Check a Late item against email and texts before you call it late. A sent email or a text that did the thing clears it.

**Which checklist items can be late.** reZEN gives every item on a checklist the same due date, closing papers included, so the date says when the file was opened, not when each paper is needed. Sort every required item that isn't accepted into one of three groups. Only the first can make a deal Late or Watch.

1. **Contract-stage items.** Everything not in the next two groups: the disclosures, the informed consents, the contract and its addenda, the earnest money receipt, the lender letter, the buyer or listing agreement, the MLS printout for the current status. These keep reZEN's due date.
2. **Closing papers.** Anything reZEN labels "Closing Docs", and anything whose name says final, closed, settlement statement, proof of payment, or closing instructions used for closing. Due on the closing date. Before then they never count; once the closing date passes with one still open, it's Late.
3. **Items the contract dates.** Inspection objection and inspection resolution are due on the contract's inspection dates; if reZEN has no inspection date, they're open, not late. Notice to terminate and earnest money release count only on a file with termination requested.

"Open on the contract" still counts every required item that isn't accepted. Only group 1, and group 2 after closing, count as late.

## 4a. Read the pace

From the same counts, read the pace the way the pace skill says (busy, quiet or steady) and keep its day's line. It goes on the page and in the Monday report; the morning message carries it on its own run. Save the day's pace to memory as the pace skill says.

## 4b. Potential GCI, for everything under contract and every listing

The potential GCI is `money.grossCommission` from `rezen_transaction` with `includeMoney` true: the gross commission on the agent's side of the deal, before any split. On a listing it is the list price times the listing commission. Round it to the dollar. If reZEN has no gross commission on the file, write "GCI $[NEEDS REVIEW]"; never work one out from a rate you assumed.

Keep that one number and nothing else from the money section. Splits, net payouts, the team leader's share and the commission rates never go on the board, in chat, in a file or in memory. The GCI itself goes on the board in chat and on the deals board page, nowhere else: never in a deal file, in memory, or in the Google Doc copy of the board.

## 5. The board

Under about 400 words for a solo agent. These headings, in this order. Leave out a heading with nothing under it, except the pipeline counts.

**NEEDS YOU**
At most three lines, the most consequential first: a late item, a date in the next 2 days with something open, a promise due.

**UNDER CONTRACT** · $[total] potential GCI
- [Client], [address], [buyer or listing side]. Closes [date], [N] days. GCI $[N]. Checkpoint [N] of 5. Next: [what, date]. Open on the contract: [N] required, [N] late. [Late, Watch, or On track.]

**ACTIVE LISTINGS** · $[total] potential GCI
- [Address], listed [date], [N] days. GCI $[N]. Checkpoint 1 [passed or not run]. Next: [what, date]. [Late, Watch, or On track.]

A deal sitting at a checkpoint it hasn't run (closing inside 5 business days with checkpoint 3 not passed, for example) is Watch at least, and the NEEDS YOU line says "checkpoint [client]".

**SEARCHING / PREPARING TO LIST**
- [Client], $[budget or price]. Last contact [date]. Next: [what].

**NURTURING**
- [Client], $[number]. Last contact [date].

**INITIAL CONTACT**
- [Client], $[number]. Last contact [date].

**THE SHAPE**
[N] initial contact, [N] nurturing, [N] searching or preparing: [the split as percentages] against 60 / 30 / 10. One line on what it means: for example, "Thin at the top. Spring comes from the initial-contact column, and there are four names in it."

**GAPS**
What you couldn't reach, clients with no dollar, and any two sources that disagree.

Rules for the board:

- One line per client. Couples are one client, spelled the way the agent spells them. A client who is selling and buying has two lines, one per side.
- Dates: the ones the agent confirmed (marked "confirmed by you" in the deal file or memory) first, and when two confirmed dates disagree, the later confirmation wins; then reZEN, then the deal file's other dates, then memory. Never one marked not yet confirmed, and never one memory holds as pending an amendment. Name a conflict under Gaps.
- Leave off a transaction memory marks "Not my deal" by its reZEN id, on the agent's own board only, never in team mode, and count them under Gaps: "[N] hidden at your request."
- The only commission figure on the board is each deal's potential GCI (step 4b). Never splits, payouts, rates or anyone's share.
- Referral transactions appear only as a count under Gaps ("3 referrals open in reZEN"), unless asked.

## 6. Team mode

When a team leader says "deals team": the reZEN reader already returns every transaction where they are a participant, which on a team includes the team's deals (the leader is on each file as PRO_TEAM_LEADER). Group UNDER CONTRACT and ACTIVE LISTINGS by agent, using the SELLERS_AGENT or BUYERS_AGENT participant's name on each file. Leave out the pre-contract stages, which live in each agent's own Claude. Add one line at the end: "[N] open, [N] closing in 30 days, [N] late, $[N] potential GCI."

If `rezen_me` has no team, say so and give the solo board.

## 7. Save it

If memory has "My Deals board", update the page (Your deals board, below) on every run.

Only when they ask ("save my board", "file this"), or on a Monday run from the monday skill: create a Google Doc "YYYY-MM-DD Deals" in My Brain/Deals, with the board as written, leaving out the GCI figures. Create only. Never edit or delete an earlier one.

Save to memory any stage change you learned (for example, a buyer who moved from nurturing to searching), as one short line naming the client. Don't save the board itself.

## 8. End

In an attended run, end with one line: "Say 'deal' and a name for the full page on any of these." If a client has no dollar, add: "Give me a budget or price for [names] and the shape will be honest."

If memory has a "My Deals board" link but no "My Deals board updates daily" line, and doesn't say "My Deals board: no daily update", their board was made before it updated itself. Ask once: "Your board can update itself once a day, so you never have to ask. Want that?" On yes, set up Every day, by itself (below). On no, save to memory "My Deals board: no daily update".

The daily scheduled run has its own ending; see The daily run, below.

## Your deals board, the pinned page

The board above is text. For the team, the same board lives as a page pinned in their Claude sidebar, so they can glance at it the way they glance at My Board: a card per deal with its five checkpoint dots and a health stripe, the active listings, the three pre-contract stages with a dollar on every line, and the shape against 60 / 30 / 10. Every card and every pre-contract line opens into its stretch: the steps between where the deal is and the next checkpoint, each marked done, open or can't tell from the evidence, with one yes-or-no question when a step left no trail. It is read-only. They talk to Claude; the page shows.

### How you reach it

Its link is in memory, saved as "My Deals board: [link]". You read and write it with the ArtifactData tool (in some versions, the Artifact tool's read_db and write_db), passing that link as the url.

- Collection `deals`: one document per deal or client on the board.
- Collection `meta`, document `board`: `lastRun`, `note`, `needsYou` (up to three lines; the wrong skill may remove one a correction settled), `shapeNote` (one line), `pace` (`{level, line, at}`, from the pace skill), `team` (true for the team leader's board), `sample`, `page` (which version of the page is published; Keep the page current, below).

If memory has no "My Deals board" link, there's no page. Give the board in chat as usual and, once, offer: "Want this pinned in your sidebar? Say 'set up my deals board'." If memory says "My Deals board: off", don't offer.

If you can't reach it (the tool isn't there, or a read fails twice), give the board in chat and say in one line: "I couldn't reach your deals board." Never hold up the board for the page.

### A deal document

| Field | What goes in it |
|---|---|
| key | `client|street`, lower case with hyphens, such as `johnsons|14-oak-lane`; `client|buyer` for a buyer with no address yet, such as `parkers|buyer`; `client|seller` for a seller whose address you don't have. How you tell a deal you already have from a new one. |
| title | The street address, short: "14 Oak Lane". For a pre-contract client with no address, their name. |
| address | The full address, or empty. |
| client | The client's name, spelled the way the agent spells it. |
| side | `buyer`, `listing`, `both`, or empty. |
| type | `sale`, `lease`, `listing`, or `referral`. |
| stage | `under-contract`, `listing`, `searching`, `preparing`, `nurturing`, `initial`, or `closed`. |
| phase | For a deal under contract, the phase in plain words: "Inspections", "Title and financing", "Getting to closing". Empty otherwise. |
| price | A number: contract price, list price, a buyer's budget or a seller's expected price. Null when there is none; never a guess. |
| gci | A number: the potential GCI from step 4b, rounded to the dollar. Null for anyone before contract, and when reZEN has none. |
| closing | `YYYY-MM-DD`, or null. |
| listed | `YYYY-MM-DD` for a listing, or null. |
| nextWhat, nextDate | The next step in a few words, and its date or null. |
| openRequired | The count of required checklist items not accepted, from `rezen_checklist`, or null. |
| checkpoint | 0 to 5: the last checkpoint passed, from memory. |
| checkpointDue | 1 to 5 when a checkpoint has landed and not been passed, else 0. |
| stretch | The steps between here and the next checkpoint, with their marks (The stretch, below). The deal, new-client, under-contract and checkpoint skills write it, and the wrong skill corrects what an agent says is wrong. A board run carries it as it is: never clear it, never rebuild it here. |
| health | `late`, `watch` or `ok`, by the rules in step 4. |
| lastTouch | `YYYY-MM-DD` of the last email, text, meeting or showing, or null. |
| agent | The agent's name, for the team board. Empty on a solo board. |
| notes | One short line, or empty. Never money, account numbers or anything private. |
| active | true while it belongs on the board. Set false when a deal closes or a client drops off; never delete. |
| lastEditBy, updatedAt | `Claude` and the time. Set both on every write. |

New ids: `d` plus today's date and a number, such as `d20261202-01`.

### The stretch

Every card and every pre-contract line opens into its stretch. It is one object on the deal document:

| Field | What goes in it |
|---|---|
| toward | The next checkpoint ahead of the deal: the larger of `checkpoint` and `checkpointDue`, plus 1, 5 at most. A deal that went under contract with no checkpoint recorded (`checkpoint` 0, `checkpointDue` 2) runs toward 3, not 1. |
| leg | The step reference's own heading for where the deal is: "After the consultation", "Inspections", "On the market". |
| at | `YYYY-MM-DD`, the day the steps were marked. |
| steps | The steps in the current leg and the next, in the reference's order, at most 12. Each one: `what` (the step in a few words), `mark` (`done`, `open` or `cant`), `owner` (`you`, `assistant`, `TC` or `team lead`; `you` for everything when the agent is solo; on a team leader's board, a deal another agent owns carries that agent's first name in place of `you`, because the page prints the owner as written), `role` (`Consultant`, `Advisor`, `Advocate` or `Educator`), `due` (`YYYY-MM-DD`, or null), and `when` (plain words when there's no date yet, such as "after the consultation is booked" or "as the search runs"; empty when there's a date). For a deal in its first leg after acceptance, the three acceptance steps at the end of Making an offer (record the dates, share the contract, the earnest money) go first and count toward the 12, as the under-contract skill lays them out. |
| more | How many steps of the stretch were left out to stay at 12, or 0. Keep the current leg whole and cut the next leg's farthest steps. |
| ask | The one yes-or-no question for the most consequential step marked `cant`, or empty. |
| hear | The opening line of the latest client update drafted for this deal (the checkpoint skill's "Where we are" line, or the under-contract skill's what-happens-next email), or empty. Never a step that didn't happen. |

Who writes it: the new-client skill when a client starts, the deal skill on every run, the under-contract skill at the contract, the checkpoint skill when it runs or passes a checkpoint, and the wrong skill for what a correction touched. Every mark comes from evidence, the way the deal skill reads it; nobody ticks a box. A board run carries the stretch as it finds it.

### Set it up

Only in a chat they're in. Never in a scheduled run.

1. **Already have one?** If memory has "My Deals board", give them the link, say it's pinned in the left sidebar, and stop. If they want to start over, make a new one and save its link in place of the old one.
2. **Publish the page.** Copy dealboard.html from this skill's folder into your working folder, byte for byte. Never change it. Publish that copy with the Artifact tool:
   - icon: `board`
   - description: "Every deal, where it stands, and what's next."
   - capabilities, exactly: `{"db":{"rules":[{"path":"","read":"admin","write":"owner"}]},"user":{}}`
   - pin: true, so it's pinned in their sidebar.

   If there's no Artifact tool, or the publish is refused, stop and say: "I can't make your deals board in this chat. Close the Claude app, open it again, start a new chat and say 'set up my deals board'. Still stuck? Send Lance or Ana a screenshot of this message." Until then, "deals" still gives the whole board in the chat. Don't build another page in its place.
3. **Save to memory:** "My Deals board: [link]. Set up [date]."
4. **First fill.** Build the board (steps 1 to 5 above) and write it to the page (Update the page, below), with the meta note "First fill." and `page` set to the number on the file's second line (Keep the page current, below).
5. **Put it on a schedule.** Do Every day, by itself, next. It's part of the setup, not an extra.
6. **Tell them,** in a few short lines: "Your deals board is pinned in the left sidebar in Claude. It updates itself once a day while your computer is on, so you don't have to ask. The dots on each card are the five checkpoints; a red ring means one is due. Open any deal on it for the stretch: the steps to the next checkpoint, marked from what I can see. Say 'deal' and a name for the full page on any of them, or 'deals' if you want it fresh this minute."

### Every day, by itself

Nobody should have to type "deals" to keep the board current. A scheduled task updates it once a day. Set it up only in a chat they're in, as step 5 of Set it up, or when step 8 finds a board without it.

1. **Pick a time their computer is on.** The reZEN reader lives on their computer, so the run needs the computer awake and the Claude desktop app open. Suggest 12:49 PM, or a time they're usually at their desk, a few minutes off the hour.
2. **Lock sending.** If memory has "Send lock: confirmed", go on. If not, do the Lock sending steps in the today skill first, and propose no schedule until they are done.
3. **Propose a scheduled task** named "Deals board", every day at that time, with no folder, set to run on their computer. Use these instructions, word for word:

```
This is my scheduled deals board update. Use the deals skill from the Reframe Realty plugin, unattended, and follow its section called The daily run. Read my open deals and active listings in reZEN, my deal files, My People, my calendar and what you remember about my clients, and bring my Deals board up to date. Read only in reZEN. Never send, reply to or forward an email or a text. Never create, change, delete or answer a calendar event. Never create or change a document in my Drive. Never invent a client, a date, a number or a stage. Write [NEEDS REVIEW] instead. If you can't reach reZEN, leave the contracts and listings on my board as they are. Ask me nothing. End with one line.
```

4. If the task shows a switch called Require this computer, they turn it on. Say: "Turn on Require this computer. Your reZEN reader lives here." If they don't see it, ask what they do see before going on.
5. They check the task names no folder, then click Schedule.
6. They open the task and click Run now once, with the desktop app open. If it asks to allow reading reZEN or updating the board, they choose the option that allows it for all scheduled runs. If it ever asks to send, reply to or forward an email, the answer is no.
7. Save to memory: "My Deals board updates daily at [time]."

If they don't want it, save "My Deals board: no daily update" and don't offer again. "Update my deals board every day" turns it back on. For a new time, they open Scheduled in the left sidebar, open Deals board and change it there; save the new time to memory.

If the computer is off at that time, the board catches up on the next run, or when they say "deals".

### The daily run

This is the scheduled "Deals board" task, or the request says it's the scheduled deals board update. Nobody is watching. Ask nothing and offer nothing.

1. If memory has no "My Deals board" link, or says "My Deals board: off", stop and end with "No deals board to update."
2. Build the board: steps 1 to 4b. Build the kind the page already holds: when `meta/board` has `team` true, build it the team way (step 6); otherwise the agent's own.
3. Update the page (below). That includes `needsYou` and `shapeNote`, written the way step 5 says. Save any stage change you learned (step 7).
4. Save the day's pace to memory on a weekday, only if today's isn't there yet. On a weekend, write it to the page and leave memory alone.
5. Last of all, Keep the page current. Every deal is already written by then, so a page that can't be refreshed never holds up the deals.
6. End with one line and nothing else: "Deals board updated. [N] under contract, [N] listings, [N] before contract." If a source didn't answer, add which one.

No board in the reply, no Google Doc, no calendar event, no notification, no draft. The page is how they see it.

### Keep the page current

The second line of dealboard.html in this skill's folder says which page it is: `<!-- deals board page N -->`. On a run in a chat they're in that reaches the page, compare N with `meta/board`'s `page`. When `page` is missing or lower than N: read the page for its current version, then publish the file, byte for byte, as a new version of the same page against that version (the same link, with the same icon, description and capabilities as Set it up), then write `page` N into `meta/board` with the rest of the run's fields. A new version of the page changes nothing in the documents; every deal stays. The daily run does the same, after the deals are written. In the Monday report, carry on with the old page and leave `page` as it is. If the publish is refused, carry on with the old page and, in a chat they're in, say once: "Your deals board page needs a refresh I can't do from here. Your deals are still current. Open a new chat and say 'deals' once. If you see this again, send Lance or Ana a screenshot."

### Update the page

Every time you build the board, in a chat, in the daily run or in the Monday report, and memory has a "My Deals board" link:

1. List every document in `deals` (page through if there are more than one page) and get `meta/board`. Keep each document's version for the writes.
2. For every line on the board you just built, make its key and find its document. Update it if it exists (same key), otherwise add it. Set every field in the table except `stretch`, which you carry over from the document you read (write the fields; never replace the document with one that drops it); set `active` true.
3. Every document in `deals` with `active` true that is not on the board you just built gets `active` false, with `notes` "Closed [date]" or "Off the board [date]". Never delete. The one exception is When reZEN doesn't answer, next.
4. Write `meta/board`: `lastRun` now; `note` one short line, such as "9 under contract, 5 listings, 12 before contract"; `needsYou` the NEEDS YOU lines, at most three; `shapeNote` THE SHAPE's one line; `pace` as `{level, line, at}` from step 4a (for steady, `line` empty); `team` true only for `deals team`; `page` the number now published: N after a publish this run, otherwise the number you read. Create it the first time.
5. Send the writes as one batch (up to 50 a batch), each pinned with if_version to the version you read. If a write fails on version, read that document again and redo it.
6. In your reply, one line at the end: "Your deals board is updated."

The page never changes a document. Only you write to it, so there are no conflicts to resolve except your own runs crossing.

### When reZEN doesn't answer

A deal missing from a run that couldn't read reZEN is not a deal that closed. If the reZEN reader isn't there, or a call to it failed twice:

- Never set a document whose stage is `under-contract` or `listing` to `active` false, and never overwrite its dates, price, `gci`, `openRequired` or `health` from an older source. A deal file or memory can still add a new deal or a newer next step.
- Update the pre-contract lines as usual.
- Set `meta/board`'s `note` to "Couldn't read reZEN [date]. Contracts and listings are as of the last update." Leave `needsYou` as it is. In a scheduled run, leave `lastRun` as it was too, so the page shows its real age and says so when it gets old.

### What the page never holds

Splits, payouts, commission rates, anyone's share of a commission, account numbers, loan figures, access codes, anyone's health or family details, and anything from a family or personal text thread. The one commission figure it holds is each deal's `gci`. A deal's `notes` is one plain line about the deal.

## When the Monday report calls this skill

The monday skill may include the board under its own headings. Build it the same way; don't repeat the explanations.

## Rules

- Read only in reZEN. Nothing here creates, changes, sends or signs anything there.
- Never send anything. Never create, change or answer a calendar event.
- Never invent a client, a date, a number or a stage. [NEEDS REVIEW] where something is missing.
- Plain words. Never say MCP, API, database or artifact to the agent. Call it "the reZEN reader" and "your deals board".
- The deals board page is read-only for the agent. Never give them a page that lets them edit a deal; they tell you, and you write it.
- If the agent says something here is wrong, the wrong skill takes it from there: it puts it right for them and drafts the note to Lance.
- In a chat they're in, name every file you save with its link, not only its folder. If Google Drive gives no link, give the file's exact name and the folder it is in.
