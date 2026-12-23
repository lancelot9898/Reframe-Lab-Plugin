# The Morning message on a schedule

Part of the today skill. Three jobs live here: setting the Morning message up, moving older separate tasks into one morning run, and changing the time or what it does.

## Contents

- Set up the Morning message (the today skill's section 9)
- Moving to one morning run
- Changing the morning message

## Set up the Morning message

When they say "set up my morning message", or want this on a schedule:

1. **Lock sending.** If memory has "Send lock: confirmed", go on. If not, do the today skill's Lock sending steps first, and propose no schedule until they are done.
2. **Ask how they want it to reach them first,** before you propose anything, and save the answer to memory. One question: with Google Calendar, "I'll put it on your phone at 7:00 each weekday, and email it to you too. Is 7:00 right?" With Outlook, "I'll put it on your phone at 7:00 each weekday. Is 7:00 right?"
   - **On their phone and by email (the default on Google Calendar).** Each run puts a 7:00 AM event called Morning message on their own Google Calendar, with the message inside, as in the today skill's step 8a, and the same event emails them a reminder at 7:00, to the address of that Google account. They need the Google Calendar app on their phone, signed in to the same Google account, with its notifications allowed. Save: "Morning message: phone alert and email at 7:00."
   - **On their phone only,** if they don't want the email. Each run puts a 7:00 AM event called Morning message on their own Google Calendar, with the message inside, as in the today skill's step 8a. They need the Google Calendar app on their phone, signed in to the same Google account, with its notifications allowed. They tap the alert, and the message is in the event. Save: "Morning message: phone alert at 7:00."
   - **A different time.** Save the time they say, such as 6:45 or 7:30. Keep the task's start 20 minutes earlier.
   - **Outlook.** The event goes on their Outlook calendar, and the Outlook app on their phone gives the alert, with its notifications allowed. There's no email copy. If Microsoft 365 can't add events for them, the message waits in Claude, under Scheduled, and they open the Claude app in the morning. Save: "Morning message: Outlook calendar alert at 7:00."
   - Never send it from their email. If they ask for that, explain that the tools that send stay Blocked, so nothing can ever leave their account without them, and the calendar alert gets them the same message.
3. **Propose a scheduled task** named "Morning message", every weekday, starting 20 minutes before the time they want it, 6:40 AM by default, a few minutes off the hour, with no folder. Use these instructions, word for word:

```
This is my scheduled morning run. Use the today skill from the Chief of Staff plugin, unattended, and follow its section called The morning run. First my morning message: read my last day of email, today's calendar, my My People list and what you remember about me. Draft up to five replies in my voice and leave them in my email drafts, or after the message if my email can't hold drafts. Make a prep page in my Google Drive for each client appointment today, and draft any home anniversary, birthday or rate note that's due. Then at most one more job, only if I have turned it on: my Monday report on a Monday, or in the first ten days of the month my marketing review, my memory backup or my people refresh, each saved to its folder in My Brain in my Google Drive. Never send, reply to or forward an email, and never post anything. Never delete or share a file. Never change anything in my CRM. Never write a new list price. Never name a client in a marketing draft without marking it [NEEDS REVIEW: client OK]. The only calendar events you may create are today's Morning message and, on a Monday, today's Monday report, on my own calendar, with no guests. Never change, delete or answer an event, and never invite anyone to anything. Never invent a name, number, date or commitment. Write [NEEDS REVIEW] instead. Ask me nothing. Your final reply is my morning message, with the Behind the drafts lines under it, then one line for the other job if one ran.
```

4. They check the task names no folder, then click Schedule.
5. They open the task and click Run now once, the day they make it. If it asks to send, reply to or forward an email, post anything, share or delete a file, invite anyone, or add or change a contact, the answer is no. For anything else, they tell you what it says, and if it only reads, drafts or saves to their own Drive or calendar, they choose the option that allows it for all scheduled runs. A draft, including a reply draft, is fine.
6. Save to memory: "Morning message is scheduled weekdays at [task time], delivered at [delivery time] as [a phone alert / a phone alert and email]." And: "Morning run: one task [date]."

## Moving to one morning run

For someone who already has separate tasks. Offer it once, in a chat they're in, when memory says the morning message is scheduled but has no "Morning run: one task", no "Morning run: asked" and no "Morning run: moving": "One small change makes this simpler. Your morning task can carry your Monday report and your monthly jobs, so there's one schedule to look after. About ten minutes. Want to do it now?" On no, save "Morning run: asked [date]". On yes, save "Morning run: moving [date]" and go one step at a time, waiting for "done" after each. If they stop, they say "one morning run" to pick up where memory shows they are.

If you can change the scheduled task yourself here, propose the new instructions for Morning message, have them approve it, and go to step 7. Otherwise:

1. Ask: "Are you in the Claude app on your computer?" If not: "Open the Claude app on your computer and say 'one morning run' there." Stop.
2. "Click Scheduled in the left sidebar."
3. "Open Morning message. What do you see near the top?" Guide them to the control that edits it, in the words they read back.
4. "Click inside the box that holds the instructions. Press Command and A together, or Control and A on Windows. Then press Delete."
5. Give the instructions from "Set up the Morning message", above, in a code block. "Copy this and paste it into the empty box."
6. "Click Save."
7. Save "Morning run: one task [date]."
8. "Which of these are in your Scheduled list: Monday report, Monday seller updates, Marketing review, Monthly memory backup, People refresh?"
9. For each one they name, one at a time. First save its line: Monday report saves "Monday report: on [date]". Marketing review saves "Marketing review: on [date]". Monthly memory backup saves "Memory backup: on [date]". People refresh saves "People refresh: on [date]". Monday seller updates saves nothing; the Monday report covers it. Then: "Open [name]. Tell me what the switch near the top says." Then: "Switch it off." Never tell them to delete one.
10. Remove "Morning run: moving". Say which jobs now come with the morning run and on which days.

Leave Compass check and Deals board alone. They run on the computer, where Chrome and the reZEN reader are, and stay as their own tasks.

## Changing the morning message

When they say what they want different, such as "put my closings first", "leave out birthdays", "fewer things" or "make it later":

- Save what they said to memory as one short statement about their morning message, such as "Morning message: put deal dates first." The next run reads it.
- For a new arrival time, save it to memory as their delivery time, such as "Morning message: arrive at 6:30." Then they open Scheduled in the left sidebar, open Morning message, and set the task to start at least 15 minutes earlier, a few minutes off the hour.
- To add or drop the email, save it to memory: "Morning message: phone alert and email" or "Morning message: phone alert only."
- Never change the safety lines in the task's instructions. If they ask, explain what each one protects.
