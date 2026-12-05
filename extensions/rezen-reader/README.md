# reZEN reader

A read-only Claude Desktop extension for Real's reZEN, built for the Reframe Lab Chief of Staff. Five tools, all reads: who am I, my open deals and active listings, one deal in full (dates, people, status), its compliance checklist, my team. It never creates, edits, sends or signs anything in reZEN. Commission, splits and payouts are left out of every answer unless a tool is asked for them, because the deal file and Claude's memory should never carry them.

## Install (agents)

1. In reZEN: your photo at the bottom left, Security Settings, Generate Key. Name it, turn on read-only, save, and copy it.
2. Download `rezen-reader.mcpb` from the latest release (https://github.com/lancelot9898/Reframe-Lab-Plugin/releases/latest/download/rezen-reader.mcpb) and double-click it. Claude Desktop asks for the key once and stores it in the operating system's keychain (manifest field `api_key`, `sensitive: true`).
3. In a new chat, type /deals.

The extension reaches reZEN only from the desktop app. A scheduled morning message that reads reZEN runs as a desktop scheduled task while the app is open.

## Build

```
cd extensions/rezen-reader
npm install
REZEN_API_KEY=... node test/smoke.mjs      # read-only smoke test against your own account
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

Real publishes no terms on third-party use of the agent key. Keep this read-only.
