# Reframe Lab: Chief of Staff

The Chief of Staff plugin for Building Your AI Chief of Staff, a Reframe Lab program from Lance Pendleton. It makes Claude a chief of staff for your real estate business. Every morning it puts your day on your phone with the replies you owe already drafted. After every conversation it writes the follow-up and puts your to-dos on your calendar. It keeps a note for each client, a list of your people, and your brand, so everything it makes sounds and looks like you.

## What you need

- Claude Pro, or any paid Claude plan. Plugins don't work on the free plan.
- The Claude desktop app, on a Mac or a Windows computer.
- A Gmail or Outlook address your clients write to. Day one walks you through connecting it. Google Drive comes later.
- Your calendar app on your phone, Google Calendar or Outlook, with notifications on. Your morning message arrives there as an alert.
- On Outlook? Read "If you use Outlook" below first.

## Install it once

1. Open the Claude desktop app. Not claude.ai in a web browser.
2. Click Plugins in the left sidebar. (On an older app it says Customize. Same place.)
3. Click the search box at the top and type Reframe Lab.
4. Click Reframe Lab Chief of Staff, then click Add at the top right.

You're done when you say "let's set my system up" in a new chat and it answers with step one.

### If search doesn't find it

Add it from this repository instead.

1. In Plugins, click Add at the top right, then Add marketplace, then Add from a repository.
2. In the URL box, paste `lancelot9898/Reframe-Lab-Plugin` and click Sync.
3. In the Plugins search box, type Chief of staff. Click it, then click Add at the top right.

## Then say "let's set my system up"

Open a new chat and say "let's set my system up". One step at a time, Claude walks you through connecting your email and calendar, makes sure it can never send for you, and gives you your first morning message with your replies drafted. Then it asks six short questions and sets your morning message to arrive on your phone every weekday. Stop any time. Say "what's next" and it picks up where you left off.

Every step ends by telling you the exact words to say next, and your own cheat sheet grows as you go. Say "show my cheat sheet" to see it.

Something not working, on any day? Say "check my setup".

## Three things to say

Everything else arrives on a schedule or starts when you ask in plain words. You never have to type a slash.

- "What do I owe" gives you your morning message any time: the three things that matter today, your appointments, your deal dates, and the replies you owe, drafted.
- "I just met with" and a name turns a voice note, a transcript or a recording into a follow-up draft, reminders on your calendar, and a note in the client's folder.
- "Tell me about" and a name, such as "tell me about Bob Johnson", shows everything Claude knows about that client on one page. Say "prep me for my 2:00" and it makes the prep page for that appointment.

## What arrives on its own

One scheduled task carries all of it. You set it up once, on day one, and it brings your morning message. The rest is off until you ask: say "turn on my Monday report", and the same for your marketing review, your backup or your people refresh.

- **Every weekday morning:** your morning message, as a 7:00 calendar alert on your phone, and by email too if you're on Google Calendar. If you set up your board, the same run updates it.
- **Every Friday:** the Friday scoreboard, at the top of your morning message and your board.
- **Every Monday, once you turn it on:** your week on one page, with an update drafted for each seller.
- **The first week of every month, once you turn them on:** your marketing review, a backup of what Claude remembers, and a fresh people list.

## Two optional jobs

Reading your text messages (Mac only) and the weekly Compass check live in a second plugin, Chief of Staff Extras. It isn't in Claude's directory, so add this repository first, the way "If search doesn't find it" shows. Then search Chief of Staff Extras in Plugins and click Add. If you set up either one before, add Extras once and it carries on. Nothing else changes.

## On the Reframe Realty team?

The team's deal jobs live in their own marketplace. Add it once: Plugins, Add, Add marketplace, Add from a repository, paste `lancelot9898/Reframe-Realty-Plugin`, Sync, then search Reframe Realty and Add. The team sheet is that repository's README. If you added Reframe Realty before 18 December, remove that one first: Plugins, Reframe Realty, the three dots, Remove. Your deals and memory stay. The Chief of Staff plugin works the same with or without it.

## It drafts. You send.

Nothing in this plugin sends an email or a text. Your replies wait in your Drafts until you read them and press send. Day one walks you through blocking the tools that send, so Claude can't send even by mistake.

## If you use Outlook

Connect Microsoft 365 in Plugins. On Pro, it takes a personal Outlook.com, Hotmail or Live address, or a work account. A work account needs whoever runs your brokerage's email to approve Claude once. Claude then reads your mail and calendar, saves drafts in Outlook Drafts, and puts your morning message on your Outlook calendar. Set the tools that send mail, forward mail and send a draft to Blocked on the Microsoft 365 page, under Permissions. If your connection can't save drafts, Claude writes each one out for you to copy. Your people list and client notes still live in Google Drive, so connect a free Google account for those.

## Updates

Updates arrive on their own, with nothing to accept. If something looks out of date, click Plugins in the left sidebar, then Add, then Manage marketplaces. Click the three dots beside Reframe-Lab-Plugin, then Check for updates. If that doesn't do it, open Chief of staff, click the three dots at the top right, click Remove, then search for it again and click Add. Your memory stays. Add it back right away, since your scheduled tasks use it.

## For maintainers

In Claude Code, the install is one line: `/plugin install chief-of-staff --marketplace lancelot9898/Reframe-Lab-Plugin`

Behavior tests live in `plugins/chief-of-staff/evals/`. From that plugin's folder, in a terminal where Claude Code is signed in, run `claude plugin eval .` before a release. They check that the first words lead to one small step, that it never claims to send, that "that's wrong" fixes without arguing, that "what's next" gives one step, and that a talked-through meeting keeps every promise. Each run uses your Claude plan.

Change `version` in the plugin's `.claude-plugin/plugin.json`, run `claude plugin validate .` from the repository root, and push to the default branch.
