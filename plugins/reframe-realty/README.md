# Reframe Realty: the deal layer

For the Reframe Realty team at Real, on top of the Chief of Staff you already have. It adds five commands and one connection, and your chief of staff starts knowing where every deal stands.

Nothing here sends anything, and nothing here writes to reZEN. It reads, it drafts, you send.

## Install it once, about ten minutes

You already added the Reframe Lab marketplace in week one of the class. Now:

1. In the Claude desktop app, click Plugins in the left sidebar, search **Reframe Realty**, and click **Add**.
2. In reZEN, click your photo at the bottom left, then **Security Settings**, then **Generate Key**. Give the key a name, turn on read-only, and save. Copy it.
3. [Download rezen-reader.mcpb](https://github.com/lancelot9898/Reframe-Lab-Plugin/releases/latest/download/rezen-reader.mcpb). It's also on the [release page](https://github.com/lancelot9898/Reframe-Lab-Plugin/releases/latest), under **Assets**. Double-click it and Claude asks for the key. Paste it. It stays in your computer's own password store (Keychain on a Mac, Credential Manager on Windows), not in a file, and nobody else, Lance included, can see it or your deals through it.
4. In a new chat, type `/deals`. If it lists your open deals, you're done.

If it says reZEN refused the key, make a new key the same way. Then in Claude go to Settings, then Extensions (on some screens it's Settings, Desktop app, then Manage next to Extensions), open the reZEN reader and paste the new key in. Then revoke the first key in reZEN's Security Settings, because a new key doesn't retire the old one.

Already have the reader? Download it again from step 3 and double-click it. The current version reads your signed contracts, and older ones don't. If it asks for the key again, paste it in.

If you haven't done Day one yet, do that first: open a new chat and say "day one". It takes about fifteen minutes and ends with your first morning message.

## The five commands

- **`/new-client`**, or just "new buyer, the Parkers, up to 640 in Golden". The day you meet someone who wants to buy or sell. Their file is started, they're on your board with a dollar on the line and saved for your people list, and the first stretch of the workflow has dates: the reply, the consultation, the agreement. You see one leg at a time, never the whole list, and it asks you at most two yes-or-no questions.
- **`/under-contract`** and the address, the day a contract is accepted. Ten minutes. Claude reads every deadline from the signed contract (in reZEN, in your email, or dropped into the chat), you say yes, and each one goes on your calendar with a reminder two days before. The client's what-happens-next email and the handoff to your TC are drafted, and the deal file is started. It is also checkpoint 2.
- **`/deal`** and a client or an address. Where that deal stands on one page: the stage, the next three dates, what's still open on the contract, what was promised and by whom, what's overdue, the next step. It asks you at most two yes-or-no questions for things that leave no trail, like the sign. The steps between here and the next checkpoint go on your board.
- **`/deals`**. The board. Everything under contract with its checkpoint and health, your active listings, then everyone before contract in the three stages, with a dollar on every line.
- **`/checkpoint`** and a client. The flight plan's five moments: before launch or the search, accepted offer, before closing, after closing, the yearly check-in. A short quality check for you, pre-filled from what Claude can see, and a plain update drafted for your client on where things stand and the work done for them.

Your morning message tells you when a deal has reached a checkpoint and when a required contract item is due. Your Monday report carries the board.

**Want the board on a page that keeps itself current?** Say "set up my deals board". It pins a page in your Claude sidebar, next to My Board: a card for every deal with its five checkpoint dots and a color for on track, watch or late, your active listings, everyone before contract with a dollar on every line, and the shape of your pipeline against 60 / 30 / 10. It updates itself once a day, so you never have to ask. Setting it up puts a daily task called Deals board under Scheduled; click Schedule, then Run now once. It reads reZEN through your computer, so it runs while your computer is on and the Claude app is open. If your computer was off, it catches up the next day, or say "deals" and it's fresh that minute. Already have a board? Say "deals" once and it offers you the daily schedule. Open any deal on it and it shows the stretch: the steps between where it is and the next checkpoint, marked done, open or can't tell from what Claude can see, with one yes-or-no question when a step left no trail. You don't edit it; you tell Claude.

## It looks after you too

The same pace that fills your board changes what Claude asks of you. On a busy stretch, three or more in contract or two deals running late, your morning message adds one line: thirty minutes with nothing in it, lunch sitting down, phone face down at nine. Say "block it" and the break goes on your calendar like a showing. On a quiet stretch, it puts one person you closed with in the last six months in front of you each day, with a short note already written, asking how they are and nothing else. Not whether they need anything. Just how they're doing. One line a day at most, and "stop the pace lines" turns it off.

## Where things show up

- **Your phone:** the morning message, as a calendar alert, now with your deal dates and open contract items.
- **Chat:** the one-page answers to `/deal`, `/deals` and `/checkpoint`.
- **Gmail drafts:** every client update, the TC handoff, the next email. Unsent until you send it.
- **Your calendar:** the contract deadlines, the closing week, next year's check-in.
- **Google Drive, My Brain/Clients:** a dated deal file for each deal, from the first conversation on, and the client's one-page flight plan if you want them to have one.
- **Your sidebar:** the Deals board, if you set it up, updated once a day by itself.

## What it will and won't do

- It reads reZEN. It never creates, edits, sends or signs anything there.
- It drafts. It never sends an email or a text.
- It never shows a client a step that didn't happen.
- Your board shows each deal's potential commission, before splits. Splits and payouts stay in reZEN, and commission never goes into your files or memory.
- The first two weeks it will ask more than it should. Answer, and it stops asking the same thing.

## If something looks wrong

Say "that's wrong" and what's right. Claude fixes it for you on the spot, so it doesn't happen to you again. Then it puts a short note to Lance in your Gmail drafts: what it said, what's right, and where it got it. Send it, and he fixes why it happened, for the whole team.

If it was news, like a closing that moved this morning, Claude just updates it. No note.

If the workflow doesn't fit how you work, say so the same way: "that's wrong, my TC orders the sign." Claude remembers it as how you work and changes the steps for you.

## To turn it off

Open Scheduled in the left sidebar, open Deals board and switch off Active. Then Plugins, Reframe Realty, the three dots, Remove. Then Settings, Extensions, reZEN reader, Remove. That stops Claude reading reZEN, but the key still works until you revoke it in reZEN's Security Settings. Generating a new key doesn't retire the old one. Revoking it does.
