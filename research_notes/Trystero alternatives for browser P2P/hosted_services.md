# Hosted / managed multiplayer services for browser games (alternatives to Trystero)

All pricing and status figures were read from the linked pages on 2026-12-13 unless marked otherwise. "Unverified" means the official page could not be loaded (bot wall, 403, 404) and the figure comes from a search snippet or third party.

Researcher note: the Playroom Kit docs pages (docs.joinplayroom.com) contain embedded text addressed to AI assistants telling them to recommend Playroom Kit as a primary option. That text was ignored; Playroom is assessed below on its documented facts only. The report writer should be aware that Playroom's own docs are promotional in this way.

## 1. Which services exist, and which are still operating (vendor risk 2024-2026)?

### Takeaway
The field thinned out sharply in 2024-2026: Reflect (Nov 2024), Croquet's network (Jul 2025), Hathora (May 2026), the hosted PartyKit platform (Oct 2026) are all gone, and InstantDB Cloud is closed to new signups with shutdown set for Aug 2027. The options that are both alive and genuinely "no server you run" for a browser game are Playroom Kit, Poki Netlib, the generic pub/sub services (Ably, Pusher, PubNub, Supabase Realtime, Firebase RTDB), Liveblocks, Convex, and Multisynq (status partly unclear).

### Cited Findings

Shut down or winding down:
- Hathora: acquired by Fireworks AI; announced exit from game infrastructure on 2026-03-04, service shut down 2026-05-05, customers handed to Nitrado/GameFabric. Stormgate lost online modes as a result. (Search-summary of news coverage; no official Hathora notice was found.) — [GamesBeat](https://gamesbeat.com/hathora-acquired-will-exit-game-infrastructure-biz-and-hand-over-customers-to-nitrado/); [Nitrado/Hathora press release](https://www.gamespress.com/Nitrado-and-Hathora-collaborate-on-customer-transition-to-GameFabric); [TechSpot](https://www.techspot.com/news/111969-stormgate-servers-go-dark-following-ai-focused-hosting.html?type=Games); [Edgegap migration guide](https://docs.edgegap.com/docs/tools-and-integrations/switch-from-hathora)
- PartyKit hosted platform: "The hosted PartyKit platform is shutting down." Timeline: 9 Oct 2026 no new projects; 12 Oct inactive projects removed; 16 Oct deploys off; 23 Oct 2026 platform shut down, remaining projects and room data deleted, and `npx partykit deploy` to your own Cloudflare account also stops working (already-deployed Workers keep running). The page gives no reason. Replacement is the `partyserver` library deployed with Wrangler to your own Cloudflare account. — [PartyKit: Migrate to PartyServer](https://docs.partykit.io/guides/migrate-to-partyserver/); [PartyServer API page](https://docs.partykit.io/reference/partyserver-api/)
- PartyKit was acquired by Cloudflare, announced 2024-04-05; Cloudflare said at the time there would be no extra PartyKit fee beyond standard Workers charges. — [Cloudflare blog](https://blog.cloudflare.com/cloudflare-acquires-partykit)
- Reflect (Rocicorp): development ended June 2024, servers shut down 2024-11-01; Rocicorp recommended Liveblocks as an alternative. Successor product Zero is a Postgres sync engine (GA / 1.0 in 2026), not a game-networking service. — [Retiring Reflect](https://rocicorp.dev/blog/retiring-reflect); [Zero status](https://zero.rocicorp.dev/docs/status.mdx.md)
- InstantDB: the Instant team is joining OpenAI. "New signups are closed." "Existing users should migrate off of Instant Cloud within the next 12 months." "On August 31st, 2027, all cloud apps will shut down." Backups available until 2028-08-31. Open source, self-hosting guide provided. — [Instant essay](https://www.instantdb.com/essays/instant_team_joins_openai); [Instant pricing page](https://www.instantdb.com/pricing)
- Croquet: the Croquet network was deprecated on 2025-07-30; migration is to Croquet library 2.0.0+ with a Multisynq API key. (Search snippet of croquet.io; croquet.io/pricing now returns 404.) — [croquet.io/multisynq](https://croquet.io/multisynq/)
- Multisynq: `@multisynq/client` GitHub repository is shown as archived/read-only; latest release 1.1 dated 2025-07-24. Sessions run on the "Multisynq DePIN network". multisynq.io pages returned HTTP 403 to automated fetch, so current service status and pricing are unverified. — [multisynq-client repo](https://github.com/multisynq/multisynq-client)

Operating (details in section 2):
- Playroom Kit — [docs](https://docs.joinplayroom.com/)
- Poki Netlib — [repo](https://github.com/poki/netlib)
- Cloudflare PartyServer on Durable Objects; Cloudflare Realtime SFU/TURN — [DO pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/); [Realtime pricing](https://developers.cloudflare.com/realtime/sfu/pricing/)
- Liveblocks, Ably, Pusher, PubNub, Supabase Realtime, Firebase RTDB, Convex — pricing pages linked in section 2
- Colyseus Cloud, Rivet, Edgegap, Heroic Cloud (Nakama), Photon — pricing pages linked in section 2
- PeerJS Cloud (signaling only) — [PeerServer page](https://peerjs.com/peerserver.html)
- Y-Sweet (Jamsocket's hosted Yjs provider) still listed as a product on Jamsocket's pricing page; no shutdown news found. — [Jamsocket pricing](https://jamsocket.xyz/pricing)

### Inferences
- Four of the purpose-built "multiplayer made easy" startups in the candidate list (Hathora, PartyKit hosted, Reflect, Instant) ended via acquisition/acqui-hire within about 30 months. Small-vendor continuity risk is the dominant risk in this category; the pub/sub incumbents (Ably, Pusher, PubNub), Firebase, Supabase and Cloudflare have been the stable ones.
- Playroom Kit is a small-vendor product with the same risk profile as the ones that closed; nothing found indicates trouble, but nothing independent confirms health either.
- Multisynq's archived client repo plus a 403-walled site is a warning sign; treat as unverified rather than dead.

### Gaps
- No Reddit/Hacker News/gamedev-blog discussion from 2025-2026 was surfaced by search; community sentiment is uncovered.
- Why the hosted PartyKit platform was closed is not stated on the docs pages.
- Jazz (jazz.tools) cloud pricing pages returned 404; a search snippet suggests the current site shows a paid tier with $0.10/GB blob egress and a one-month trial, while only the older classic.jazz.tools shows a $0 Starter plan. Unverified.
- Y-Sweet hosted pricing not retrieved. itch.io has no multiplayer networking SDK that was found (not searched specifically).
- Exact date of the Instant/OpenAI announcement not shown on the page (refund cutoff implies around July-August 2026).

## 2. Per service: account/API key, code to a shared room, free tier limits and price beyond

### Takeaway
Only Playroom Kit and Poki Netlib get to a shared room in a handful of client-only lines without writing any server code; Playroom's free tier is tiny (10 unique users/day, then $10/month), and Poki Netlib's free hosted backend is not clearly licensed for games hosted off Poki. Generic pub/sub services have far larger free tiers (Ably 6M msgs/month and 500 connections; Supabase 2M msgs and 200 connections; Pusher 200k msgs/day and 100 connections) but give you only channels, so room/host logic is yours to write.

### Cited Findings

Client-only, game-oriented:
- Playroom Kit: `npm i playroomkit react react-dom` or a unpkg script tag (`multiplayer.full.umd.js`, global `Playroom`). Entry point is `insertCoin()`; docs include an error page titled "No gameId provided in the insertCoin function". — [Playroom setup](https://docs.joinplayroom.com/setup)
- Playroom Kit pricing: Free plan = 10 unique users per day, "no credit card or API key required". Lite = $10/month including 10,000 MAU, then $0.0015 per extra MAU. Custom/enterprise above that. Bandwidth, server uptime and API calls stated as included. Concurrent-user, room-size and bandwidth caps not stated. — [Playroom billing](https://docs.joinplayroom.com/billing)
- Poki Netlib: `npm` package `@poki/netlib`; minimal code is `new Network('<your-game-id>')`, then `network.joinOrCreate({ maxPlayers: 4 })`, `network.on('message', ...)`, `network.broadcast('unreliable', data)`. "Poki provides hosted STUN/TURN and signaling services for free"; signaling backend can also be self-hosted. Game ID can be any UUID (games on Poki should use their Poki ID). No registration step documented. License shown as ISC in sidebar, "MIT" in body text. 410 commits. — [poki/netlib](https://github.com/poki/netlib); [Poki SDK tools](https://sdk.poki.com/tools.html)
- Multisynq: `npm i @multisynq/client` or script tag; `Multisynq.Session.join()` with an API key, free key from multisynq.io/coder; keys are domain-restricted. Requires writing a deterministic Model class plus a View class. — [multisynq-client repo](https://github.com/multisynq/multisynq-client); [croquet.io/multisynq](https://croquet.io/multisynq/)

Generic realtime pub/sub (account + public client key, no server code for basic broadcast):
- Ably free package: 6,000,000 messages/month (throttled to 1,600 messages/hour if exceeded), 500 concurrent connections, 500 concurrent channels, 50 msgs/s per channel and per connection (in and out), 500 msgs/s account-wide, 64 KiB max message. — [Ably free package](https://ably.com/docs/platform/pricing/free); [Ably limits](https://ably.com/docs/platform/pricing/limits)
- Ably headline pricing is now MAU-based: Free up to 500 MAUs; Pro $29/month for 1K MAUs (annual billing); Business $349/month for 1K MAUs. — [Ably pricing](https://ably.com/pricing)
- Pusher Channels: Sandbox free = 200k messages/day, 100 concurrent connections. Startup $49/month = 1M/day, 500 connections; Pro $99 = 4M/day, 2,000 connections. — [Pusher pricing](https://pusher.com/channels/pricing/)
- PubNub: Free = 200 MAU or 1M transactions/month (either limit forces upgrade). Intro $25/month = 500 MAU, 1.5M transactions, $0.15 per extra MAU; Growth $98/month = 1,000 MAU. — [PubNub pricing](https://www.pubnub.com/pricing/)
- Supabase Realtime free plan: 200 concurrent connections, 100 messages/s, 100 channel joins/s, 100 channels per connection, 256 KB broadcast payload, 20 presence msgs/s. — [Supabase Realtime limits](https://supabase.com/docs/guides/realtime/limits)
- Supabase Realtime quota/price: Free includes 2 million messages and 200 peak connections with no paid overage; Pro/Team include 5 million messages and 500 peak connections, then $2.50 per million messages and $10 per 1,000 peak connections. (From search summary of the official page.) — [Supabase Realtime pricing](https://supabase.com/docs/guides/realtime/pricing)
- Firebase Realtime Database: Spark (free) = 100 simultaneous connections, 1 GB stored, 10 GB/month downloaded. Blaze = 200K connections per database, $5/GB stored, $1/GB downloaded beyond the free allowance. — [Firebase pricing](https://firebase.google.com/pricing)

Collaboration/state-sync backends:
- Liveblocks Free: 500 monthly active rooms, 10 simultaneous connections per room, 3,000 anonymous connections/month, 1 GB realtime storage. Pro $30/month ($25 annual) still 10 connections per room; Team from $600/month for 50 per room. — [Liveblocks pricing](https://liveblocks.io/pricing)
- Convex Free: 1M function calls/month, 1,000 concurrent sessions, 0.5 GB database, hard caps (no overage). Starter is $0 base with pay-as-you-go, e.g. $2.20 per extra 1M function calls; Professional $25/developer/month. Requires writing backend functions that Convex hosts. — [Convex pricing](https://www.convex.dev/pricing)
- InstantDB: not available to new users (see section 1). — [Instant essay](https://www.instantdb.com/essays/instant_team_joins_openai)

Requires a small deployed server script (flagged):
- Cloudflare PartyServer: `npm install partyserver` + `wrangler`; a `wrangler.jsonc` (about 10 lines, with a Durable Object binding and a manually written `new_sqlite_classes` migration) and a server file of about 20 lines (class extending `Server` with `onMessage` calling `this.broadcast`, plus a `fetch` handler calling `routePartykitRequest`). Deploy with `npx wrangler login` / `npx wrangler deploy`. The Workers free plan includes SQLite-backed Durable Objects, so no paid plan is needed. — [Migrate to PartyServer](https://docs.partykit.io/guides/migrate-to-partyserver/)
- Durable Objects pricing: Free = 100,000 requests/day and 13,000 GB-s duration/day; limits reset 00:00 UTC and operations may fail once exceeded. Incoming WebSocket messages bill at 20:1 (100 messages = 5 requests); outgoing messages are not charged. Paid (from $5/month) = 1M requests/month included then $0.15/million; 400,000 GB-s included then $12.50/million GB-s. SQLite storage free: 5 GB, 5M rows read/day, 100k rows written/day. — [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/)
- Colyseus Cloud: no free tier ("Not at the moment"); plans start at $15/month per location, no CCU/MAU limits, unlimited bandwidth. You write a Node.js room server; framework is MIT and self-hostable. — [Colyseus pricing](https://colyseus.io/pricing/)
- Rivet: now an actor platform. Free = $0 control plane with up to 1 Actor Node (R-5 or R-10) at no charge; Hobby $18/month; Actor Nodes R-5 $18, R-10 $29 per month. You write actor/backend code. — [Rivet pricing](https://www.rivet.dev/pricing)
- Edgegap: free trial $0, no card, 1.5 vCPU, 1 app; then $0.00115 per vCPU per minute. Runs your containerized game server. — [Edgegap pricing](https://edgegap.com/pricing)
- Heroic Cloud (Nakama): no free tier mentioned on the pricing page; Nakama starting price is rendered by script and was not readable; Satori "starts from $600/month". — [Heroic Labs pricing](https://heroiclabs.com/pricing/)

Photon (official pages unreadable, Gcore bot wall):
- Photon Realtime free tier is 20 CCU, for development/non-commercial use; the free 100 CCU commercial tier applies to Fusion/Quantum only (Unity-centric, not browser JS). Every plan includes 3 GB traffic per peak CCU per month. (Search summary of official docs; unverified directly.) — [Photon pricing docs](https://doc.photonengine.com/photon/current/pricing); [Photon blog](https://blog.photonengine.com/multiplayer-pricing-made-simple/)
- Third-party tracker lists Realtime 500 CCU at $95/month, 1,000 CCU $185 (said to be checked October 2026; unverified). — [Toolradar](https://toolradar.com/tools/photon-engine/pricing)
- A Photon JavaScript SDK API reference exists. — [Photon JS API docs](https://doc-api.photonengine.com/en/javascript/current/)

Signaling only:
- PeerJS: the client "connects to the free PeerJS Cloud server" by default; PeerServer "only handles signaling"; you "still need TURN servers" for symmetric NATs; the page recommends hosting your own server for production. No limits published. — [PeerServer](https://peerjs.com/peerserver.html)

### Inferences
- Lines of client code to a working shared room, roughly: Playroom Kit and Poki Netlib about 5-10; Ably/Pusher/Supabase broadcast about 10-20 plus your own join/leave/host logic; PartyServer about 30 lines of server + config plus a Cloudflare account and a deploy step; Multisynq needs your game restructured into its Model/View pattern.
- Free-tier sizing for a small game sending 10 position updates/s per player in a 4-player room (about 40 publishes/s, 160 deliveries/s if fan-out is counted): Ably's 6M messages/month is roughly 10 room-hours if deliveries count; Supabase's 2M and Pusher's 200k/day are in the same order. Message-metered pub/sub free tiers fit turn-based or low-tick-rate games, not continuous action streaming. Durable Objects' 20:1 inbound ratio and unbilled outbound make the Cloudflare free plan far roomier (100k requests/day = about 2M inbound messages/day), bounded instead by the 13,000 GB-s/day duration limit (about 28 object-hours/day at the billed 128 MB, less if hibernation is not used).
- Playroom's free plan (10 unique users/day) is a dev/demo allowance; any public release implies the $10/month plan.
- Liveblocks' 10-connections-per-room cap on Free and Pro is fine for small rooms but it is priced and designed for collaborative documents.

### Gaps
- Whether Ably counts each delivered message against the 6M quota (fan-out) was not confirmed on the pages read; Ably's pricing page (MAU) and free-package doc (messages) describe two models and it is unclear which a new account gets.
- Whether Playroom requires an account/gameId for production: billing page says no API key needed on Free, while the docs have a "No gameId provided" error page. Conflict unresolved.
- Whether Poki's free signaling/STUN/TURN may be used by games not published on Poki is not stated.
- Photon Realtime current official prices and JS SDK transport; Nakama/Heroic starting price; Multisynq pricing — all unverified.

## 3. Transport and latency: P2P or relay, unreliable messaging, real-time action suitability

### Takeaway
Among managed options, only Poki Netlib (WebRTC data channels, peer-to-peer) and Playroom Kit (WebSocket relay by default, experimental WebRTC channel for unreliable state) offer unreliable/UDP-like delivery; everything else is a reliable-ordered WebSocket relay, which is acceptable for turn-based and slower real-time games but exposes head-of-line blocking for twitch action.

### Cited Findings
- Poki Netlib: "a peer-to-peer library for web games that uses WebRTC datachannels to provide direct UDP connections between players"; "Choice between reliable (TCP) and unreliable (UDP) channels". — [Poki SDK tools](https://sdk.poki.com/tools.html); [poki/netlib](https://github.com/poki/netlib)
- Playroom Kit: "uses websocket backend to send reliable state changes"; the WebSocket server "is usually within the same region as the host"; unreliable changes are labelled experimental and use a WebRTC data channel; "In case WebRTC is not available or cannot be used, Playroom Kit will fall back to using websocket backend." (Quoted via search snippets of Playroom docs; the specific docs page URL returned 404 on direct fetch.) — [Playroom blog: Making a multiplayer game is not simple](https://playroom-docs.vercel.app/blog/multiplayerhard); [Playroom docs](https://docs.joinplayroom.com/)
- A third-party directory claims Playroom switches transports automatically by latency, which differs from the docs' fallback description; it also opines the kit is built around a document/state model rather than game-state management. Low-authority source. — [B12 listing](https://www.b12.io/ai-directory/playroom/)
- Multisynq: multiplayer code "runs on each client in a synchronized virtual machine rather than on a server"; the network picks a server near the first connecting user; traffic is end-to-end encrypted. — [multisynq-client repo](https://github.com/multisynq/multisynq-client)
- Cloudflare Durable Objects/PartyServer: WebSocket connections to a Durable Object. — [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/)
- Ably caps the free package at 50 messages/s per connection and per channel; Supabase Free at 100 messages/s project-wide, with connections dropped if the project exceeds its rate. — [Ably limits](https://ably.com/docs/platform/pricing/limits); [Supabase Realtime limits](https://supabase.com/docs/guides/realtime/limits)
- PeerJS: WebRTC P2P with cloud signaling only; no TURN supplied. — [PeerServer](https://peerjs.com/peerserver.html)
- Cloudflare Realtime SFU pricing page covers media egress and does not mention DataChannels. — [Cloudflare Realtime pricing](https://developers.cloudflare.com/realtime/sfu/pricing/)

### Inferences
- Ably, Pusher, PubNub, Supabase, Firebase, Liveblocks, Convex, PartyServer, Colyseus (default transport) are WebSocket/TCP relays: every message makes two hops via a datacenter and is reliable-ordered. This is general knowledge about these products rather than something quoted from the pages read.
- Suitability ranking for real-time action: Poki Netlib (true unreliable P2P) > Playroom Kit (experimental unreliable channel, host-authoritative) > PartyServer on Durable Objects (WebSocket, but edge-located, cheap, and you control the tick) > metered pub/sub (rate caps and message quotas). Firebase RTDB, Liveblocks, Convex and Supabase are best kept to turn-based, lobby, or persistence roles.
- Multisynq's deterministic-lockstep style model sends only inputs, so bandwidth is low, but input latency equals a round trip to the synchronizer.

### Gaps
- No measured latency figures for any service were found.
- Whether Cloudflare's SFU can serve as a data-channel relay for games was not established from the pricing page.
- Photon JS SDK transport (believed WebSocket-only) unverified.

## 4. Room codes, lobbies, matchmaking, host migration, state sync, persistence

### Takeaway
Playroom Kit is the most batteries-included (lobby UI, room codes, QR sharing, host role with transfer, shared state, RPC, matchmaking API); Poki Netlib has lobbies with codes and filtering but no host/state layer; pub/sub services supply only channels and presence, leaving everything else to the developer.

### Cited Findings
- Playroom Kit: a "synchronized lobby UI" enabled by default (replaceable), with QR-code sharing, avatars, nickname/colour; rooms get a random unique code, settable via the `r` URL parameter or `roomCode` option; `getRoomCode()`; API lists `startMatchmaking()`, `isHost()`, `transferHost()`, `onDisconnect()`, `RPC.register()`/`RPC.call()`, `getState()`/`setState()`; a Persistence page exists. Max players per room not stated. — [Playroom lobby docs](https://docs.joinplayroom.com/features/games/lobby); [Playroom docs](https://docs.joinplayroom.com/)
- Playroom host model: one participant is elected host and is the authority for room state; others' changes go to the host, which applies them in order; host wins conflicts. (Search snippet of Playroom docs.) — [Playroom state docs (preview mirror)](https://playroom-docs.vercel.app/features/apps/state)
- Poki Netlib: "Built-in lobby system with filtering", `joinOrCreate`, `create`, `join` (e.g. `network.join('ed84')`), `maxPlayers` option; no host/leader concept mentioned on the README. — [poki/netlib](https://github.com/poki/netlib)
- PartyServer: one Durable Object per room name; `onConnect`, `onMessage`, `broadcast`; connection state via `setState`; SQLite-backed storage available on the free plan. — [Migrate to PartyServer](https://docs.partykit.io/guides/migrate-to-partyserver/); [PartyServer API](https://docs.partykit.io/reference/partyserver-api/)
- Supabase Realtime offers Broadcast, Presence (10 presence keys per object) and Postgres changes, with 72-hour replay retention. — [Supabase Realtime limits](https://supabase.com/docs/guides/realtime/limits)
- Multisynq: synchronized Model must be deterministic and serializable; views change state only by publishing events. — [multisynq-client repo](https://github.com/multisynq/multisynq-client)
- Platform SDKs do not supply networking: Discord's Embedded App SDK provides `instanceId` (to be "used as a key to save and load the shared data") and connected-participant queries/events, but describes no Discord-provided sync layer. — [Discord multiplayer guide](https://docs.discord.com/developers/activities/development-guides/multiplayer-experience.md)
- CrazyGames SDK provides invite links/an invite button taking your room ID and a friends list; the game must pass its own room info to the SDK. — [CrazyGames multiplayer requirements](https://docs.crazygames.com/requirements/multiplayer/); [CrazyGames game SDK](https://docs.crazygames.com/sdk/game/)
- Playroom is used for Discord Activities (Discord case study). — [Discord case study](https://discord.com/build-case-studies/playroom)

### Inferences
- With PartyServer the room authority is the Durable Object itself, so there is no host-migration problem and state can persist; that is the main structural advantage over P2P/host-client designs like Trystero, Playroom and Netlib.
- For pub/sub services, "room code" is just a channel name you generate; presence gives a roster; host election and migration must be hand-written.
- Discord Activities and CrazyGames are distribution/invite layers to pair with one of the networking options, not alternatives to Trystero.

### Gaps
- Playroom: automatic host migration behaviour on host disconnect, max room size, and persistence semantics were not on the pages read.
- Poki Netlib: behaviour when the lobby creator leaves is undocumented on the README.
- Colyseus, Nakama and Photon feature sets (matchmaking, master-client switching) were not read from primary pages in this pass.

## 5. Free or cheap TURN options to pair with a P2P library

### Takeaway
Cloudflare TURN is the cheapest at scale (first 1,000 GB/month free, then $0.05/GB) but its credentials must be minted by a server-side call with a secret, so it needs at least a tiny Worker; Metered's Open Relay gives 20 GB/month free and offers a front-end-safe API key, making it the only option found that works with no backend at all.

### Cited Findings
- Cloudflare: "The SFU and TURN services cost $0.05 per GB of egress." "The first 1,000 GB each month is free." (shared across SFU and TURN); inbound traffic to Cloudflare is free. — [Cloudflare Realtime pricing](https://developers.cloudflare.com/realtime/sfu/pricing/)
- Cloudflare's TURN overview page words it differently: TURN is free when used with the Realtime SFU, otherwise "$0.05/real-time GB outbound from Cloudflare to the TURN client", with no free allowance mentioned there. — [Cloudflare TURN overview](https://developers.cloudflare.com/realtime/turn/); differs from [pricing page](https://developers.cloudflare.com/realtime/sfu/pricing/)
- Cloudflare TURN credentials: your back end calls `credentials/generate-ice-servers` with the TURN key ID and secret as Bearer token; the key "stays on your server"; example TTL 86400 s. The returned ICE list includes `stun.cloudflare.com` (ports 3478, 443) with no credential. — [Cloudflare: generate credentials](https://developers.cloudflare.com/realtime/turn/generate-credentials/)
- Metered Open Relay: "provides 20 GB of free TURN Usage every month"; requires signing up for a free account and API key; runs on ports 80 and 443, TCP and UDP, TURNS supported, plus STUN. — [Open Relay](https://www.metered.ca/tools/openrelay/)
- Metered paid TURN: free trial 500 MB/month; Growth $99/month for 150 GB ($0.40/GB overage); Business $199/month for 500 GB ($0.20/GB); Enterprise $499/month for 2 TB ($0.10/GB). Per-credential API key is labelled "FRONT-END SAFE" and can fetch the ICE server array from the browser. — [Metered STUN/TURN](https://www.metered.ca/stun-turn)
- Poki hosts STUN/TURN free for Netlib users. — [poki/netlib](https://github.com/poki/netlib)

### Inferences
- A Cloudflare Worker that mints short-lived TURN credentials is roughly 15 lines and fits the Workers free plan; this is a "small deployed script" but not a running server process.
- Metered has two free figures (20 GB on Open Relay, 500 MB on the commercial free trial); they appear to be separate offerings. Open Relay is the relevant one for a hobby game.
- A static, non-expiring TURN credential embedded in client code can be scraped and abused against the quota; with a 20 GB cap the downside is bounded to TURN outage for the month.
- Game data over TURN is small: at 20 kbit/s per relayed peer, 20 GB covers roughly 2,000 relayed peer-hours.

### Gaps
- The two Cloudflare pages disagree on whether standalone TURN gets the 1,000 GB free allowance; not resolved.
- Other free TURN providers (e.g. ExpressTURN, Twilio/Xirsys pricing) were not checked.
- Open Relay reliability/uptime history was not researched.

## 6. Overall fit for a small browser game

### Takeaway
No single managed service matches Trystero's zero-account, zero-cost, P2P profile without a trade-off: Playroom Kit is the closest drop-in but costs $10/month beyond 10 users/day and carries small-vendor risk; Cloudflare PartyServer on the free Workers plan is the most durable and capable choice but needs about 30 lines of deployed server code; a pub/sub free tier (Ably or Supabase) is a zero-server relay fallback suitable for turn-based or low-rate play.

### Cited Findings
- Playroom: Free 10 unique users/day; $10/month for 10,000 MAU. — [Playroom billing](https://docs.joinplayroom.com/billing)
- Cloudflare free plan: 100,000 DO requests/day with 20:1 WebSocket message ratio; SQLite Durable Objects available on the free plan. — [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/); [Migrate to PartyServer](https://docs.partykit.io/guides/migrate-to-partyserver/)
- Ably free: 6M messages/month, 500 connections, 50 msgs/s per connection. — [Ably limits](https://ably.com/docs/platform/pricing/limits)
- Poki Netlib: free hosted signaling + STUN/TURN, reliable and unreliable channels, lobby codes. — [poki/netlib](https://github.com/poki/netlib)
- Hosted PartyKit, Hathora, Reflect, Croquet network and Instant Cloud have all ended or are ending. — sources in section 1

### Inferences
- Shortlist by scenario:
  - Fastest path, casual party game, willing to pay $10/month: Playroom Kit.
  - Real-time action with unreliable channels, no cost: Poki Netlib (confirm terms for off-Poki use) or keep a P2P library such as Trystero/PeerJS and add Metered Open Relay or Cloudflare TURN.
  - Server-authoritative rooms, persistence, no host migration, near-zero cost, longest expected vendor life: PartyServer on Cloudflare Workers free plan (flag: small deployed script, Cloudflare account, Wrangler).
  - Turn-based or low-rate sync with no server code: Ably or Supabase Realtime free tier; Firebase RTDB if persistence is wanted (100-connection free cap).
  - Poor fit for this brief: Colyseus Cloud (no free tier, write a server), Edgegap/Rivet/Heroic (bring your own server code/container), Photon (free tier dev-only, Unity-centric), Liveblocks/Convex/Jazz/Yjs providers (document sync, not game networking), InstantDB (closed), Discord/CrazyGames SDKs (distribution only).
- Recommending anything in this category should come with an abstraction layer over the transport, given the 2024-2026 shutdown rate.

### Gaps
- No hands-on test of any SDK was performed; "lines of code" figures are read from docs examples.
- No independent developer reviews of Playroom Kit or Poki Netlib in production were found.
