# reZEN reader

A read-only Claude Desktop extension for Real's reZEN, built for the Reframe Lab Chief of Staff. Six tools, all reads: who am I, my open deals and active listings, one deal in full (dates, people, status), its compliance checklist, the signed contract's dates and deadlines, my team. It never creates, edits, sends or signs anything in reZEN. Commission, splits and payouts are left out of every answer unless a tool is asked for them, because the deal file and Claude's memory should never carry them.

## Install (agents)

1. In reZEN: your photo at the bottom left, Security Settings, Generate Key. Name it, turn on read-only, save, and copy it.
2. Download `rezen-reader.mcpb` from the latest release (https://github.com/lancelot9898/Reframe-Lab-Plugin/releases/latest/download/rezen-reader.mcpb) and double-click it. Claude Desktop asks for the key once and stores it in the operating system's keychain (manifest field `api_key`, `sensitive: true`).
3. In a new chat, type /deals.

**Updating.** Download the same link again and double-click it. Claude Desktop replaces the old version. If it asks for the key again, paste it in.

The extension reaches reZEN only from the desktop app. A scheduled morning message that reads reZEN runs as a desktop scheduled task while the app is open.

## Build

```
cd extensions/rezen-reader
npm install
npm test                                   # offline contract tests on invented PDFs; GitHub runs them on every pull request
REZEN_API_KEY=... node test/smoke.mjs      # read-only smoke test against your own account
REZEN_API_KEY=... CONTRACT_TX=<transactionId> node test/smoke.mjs   # also reads that deal's signed contract; prints its shape, never its text
npx -y @anthropic-ai/mcpb@latest validate manifest.json
npx -y @anthropic-ai/mcpb@latest pack . ../../dist/rezen-reader.mcpb
```

Publish each build as a GitHub release tagged `rezen-reader-vX.Y.Z`, with the file named `rezen-reader.mcpb`, and keep it the repo's latest release. The team README and the printed install sheet link to `releases/latest/download/rezen-reader.mcpb`, so a newer release of anything else would break that link.

## Run it without the extension (Claude Code or a hand-edited desktop config)

A launcher that reads the key from the macOS Keychain and starts the server:

```
KEY=$(security find-generic-password -s rezen-api -a lance -w); REZEN_API_KEY="$KEY" node server/index.js
```

Store the key once with `security add-generic-password -U -s rezen-api -a <you> -w`.

## Hosts and endpoints used

- `yenta.therealbrokerage.com/api/v1`: `users/me`, `teams/{id}`
- `arrakis.therealbrokerage.com/api/v1`: `transactions/participant/{agentId}/transactions/lifecycle-group-counts`, `.../transactions/{OPEN|CLOSED}?pageNumber&pageSize`, `.../listing-transactions/LISTING_ACTIVE?pageNumber&pageSize`, `transactions/{id}`
- `sherlock.therealbrokerage.com/api/v1`: `checklists/{id}`
- `dropbox.therealbrokerage.com/api/v1`: `files/{fileId}/url`, which returns a short-lived signed link to a checklist file. The link is fetched with no key attached, and only if it points at Amazon S3 or a reZEN host. The file is read in memory and dropped.

Real publishes no terms on third-party use of the agent key. Keep this read-only.

## The contract reader

`rezen_contract` reads the files on a deal's purchase contract, counterproposal, amendment and addendum items. From the main contract it keeps the part with the dates: section 3 (Dates, Deadlines and Applicability) on Colorado's Contract to Buy and Sell, followed by any counterproposal or amendment bundled later in the same file (whole) and the later pages' dated lines; on any other form (Washington's Form 21, say), the first page plus every line with a date, a day count or a deadline. An e-signature certificate at the end is left out of the scan check and the date count. Counterproposals, amendments and addenda come back whole. Form fields that were filled in but never flattened are read too. Dollar figures, emails and phone numbers are blanked before anything leaves the extension. A scanned contract has no text to read; the tool says so, and the agent drops the PDF into the chat instead.
