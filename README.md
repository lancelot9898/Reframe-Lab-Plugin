# Reframe Lab: Chief of Staff

The Chief of Staff plugin for Building Your AI Chief of Staff, a Reframe Lab program from Lance Pendleton. It makes Claude a chief of staff for your real estate business. Every morning it puts your day on your phone with the replies you owe already drafted. After every conversation it writes the follow-up and puts your to-dos on your calendar. It keeps a note for each client, a list of your people, and your brand, so everything it makes sounds and looks like you.

## What you need

- Claude Pro, or any paid Claude plan. Plugins don't work on the free plan.
- The Claude desktop app, on a Mac or a Windows computer. One job needs a Mac: reading your text messages.
- A Gmail or Outlook address your clients write to. Day one walks you through connecting it. Google Drive comes later.
- Your calendar app on your phone, Google Calendar or Outlook, with notifications on. Your morning message arrives there as an alert.
- On Outlook? Read "If you use Outlook" below first.

## Install it once

1. Open the Claude desktop app. Not claude.ai in a web browser.
2. Click Plugins in the left sidebar. (On an older app it says Customize. Same place.)
3. Click Add at the top right, then Add marketplace.
4. Click Add from a repository.
5. In the URL box, type `lancelot9898/Reframe-Lab-Plugin`
6. Click Sync.
7. In the Plugins search box, type Chief of staff. Click the one by Lance Pendleton.
8. Click Add at the top right.

You're done when you say "day one" in a new chat and it answers with step one.

## Then say "day one"

Open a new chat and say "day one". In about twenty minutes, one step at a time, Claude walks you through connecting your email and calendar, makes sure it can never send for you, and gives you your first morning message with your replies drafted. Then it asks six short questions and sets your morning message to arrive on your phone every weekday. Stop any time. Say "day one" again and it picks up where you left off.

Something not working, on any day? Say "check my setup".

## Three things to say

Everything else arrives on a schedule or starts when you ask in plain words. You never have to type a slash.

- "What do I owe" gives you your morning message any time: the three things that matter today, your appointments, your deal dates, and the replies you owe, drafted.
- "I just met with" and a name turns a voice note, a transcript or a recording into a follow-up draft, reminders on your calendar, and a note in the client's folder.
- "Tell me about" and a name, such as "tell me about Bob Johnson", shows everything Claude knows about that client on one page. Say "prep me for my 2:00" and it makes the prep page for that appointment.

## What arrives on its own

One scheduled task carries all of it. You set it up once, on day one. To add the Monday report or a monthly job later, you say "turn on my Monday report" and that's it.

- **Every weekday morning:** your morning message, as a 7:00 calendar alert on your phone, and by email too if you're on Google Calendar. If you set up your board, the same run updates it.
- **Every Friday:** the Friday scoreboard, at the top of your morning message and your board.
- **Every Monday:** your week on one page, with an update drafted for each seller.
- **The 1st of every month:** your marketing review, with posts and a newsletter planned and drafted.

## The jobs, week by week

- **Week 1, a result first:** day-one (your first morning message, six questions, and tomorrow's on your phone), today (your morning message), interview (the rest of how you work, and your showings on your calendar if you use ShowingTime), brand (your brand kit), people (My People, from your CRM or an export).
- **Week 2, your day:** meeting (after every conversation, from a voice note or Plaud, Zoom, Fathom, Granola, Otter or Fireflies), client (one page on anyone, and prep pages), backup (a monthly copy of what Claude remembers).
- **Week 3, your people and your listings:** monday (the Monday report), seller-update (the Monday letter to each seller), rates (notes to paused buyers when rates move), market (a market report when you need one), compass (the weekly Compass check, for Compass agents), texts (your text messages, on a Mac, through the text export in tools/text-export), board (My Board, pinned in your Claude sidebar: five things in Now at most, filled and cleared every weekday morning, with the Friday scoreboard).
- **Week 4, your marketing:** marketing (the monthly review, posts and newsletter), cma (a CMA), inspection (the inspection response).

## On the Reframe Realty team?

Add the Reframe Realty plugin too, from the same marketplace: Plugins, search Reframe Realty, Add. It adds the deal layer, reading your deals in reZEN through the reZEN reader. The team sheet is at `plugins/reframe-realty/README.md`. The Chief of Staff plugin works the same with or without it.

## It drafts. You send.

Nothing in this plugin sends an email or a text. Your replies wait in your Drafts until you read them and press send. Day one walks you through blocking the tools that send, so Claude can't send even by mistake.

## If you use Outlook

Connect Microsoft 365 in Plugins. On Pro, it takes a personal Outlook.com, Hotmail or Live address, or a work account. A work account needs whoever runs your brokerage's email to approve Claude once. Claude then reads your mail and calendar, saves drafts in Outlook Drafts, and puts your morning message on your Outlook calendar. Set the tools that send mail, forward mail and send a draft to Blocked on the Microsoft 365 page, under Permissions. If your connection can't save drafts, Claude writes each one out for you to copy. Your people list and client notes still live in Google Drive, so connect a free Google account for those.

## Updates

Updates arrive on their own, with nothing to accept. If something looks out of date, click Plugins in the left sidebar, then Add, then Manage marketplaces. Click the three dots beside Reframe-Lab-Plugin, then Check for updates. If that doesn't do it, open Chief of staff, click the three dots at the top right, click Remove, then search for it again and click Add. Your memory stays. Add it back right away, since your scheduled tasks use it.

## For maintainers

In Claude Code, the install is one line: `/plugin install chief-of-staff --marketplace lancelot9898/Reframe-Lab-Plugin`

Change `version` in `plugins/chief-of-staff/.claude-plugin/plugin.json`, run `claude plugin validate .` from the repository root, and push to the default branch.
