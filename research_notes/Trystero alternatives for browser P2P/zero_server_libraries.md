# Zero-backend Trystero alternatives for browser P2P (state as of 2026-12-13)

Method notes for the report writer:
- Repo stats (stars, open-issue counts, last push, archived flag) were read from the GitHub API on 2026-12-13; npm versions/dates from the npm registry the same day. "Open issues" counts from the GitHub API include open PRs.
- "Probe" means a plain HTTPS GET I ran on 2026-12-13 against the endpoint's hostname. It shows whether DNS resolves and something answers; it is NOT a WebSocket/signaling handshake test, so "answers" does not prove signaling works, and a 404 on `/` is normal for a WebSocket-only service.
- Anything marked "from prior knowledge, not verified this session" should be treated as unverified.

## Baseline: Trystero's current state (strategies, version, known relay/tracker issues)

### Takeaway
Trystero is very actively maintained (0.27.0, 11 Nov 2026; five breaking releases in 2026) and remains the only library found that is simultaneously open source, popular, zero-setup and room-based; three of its six strategies need no server or account (Nostr default, MQTT, BitTorrent). Its weak points are structural: dependence on volunteer public relays (a relay operator filed a "DoS" complaint in Dec 2026), STUN-only by default, and a single reliable/ordered data channel with no documented unreliable mode.

### Cited Findings
- Stars 2,902; 8 open issues+PRs (3 true issues); last push 2026-11-13; MIT; not archived — [GitHub repo](https://github.com/dmotz/trystero)
- Latest npm version 0.27.0 published 2026-11-11; 81 versions since 2020-10-26; scoped `@trystero-p2p/core` first published 2026-03-19 — [npm trystero](https://www.npmjs.com/package/trystero), [npm @trystero-p2p/core](https://www.npmjs.com/package/@trystero-p2p/core)
- Six strategies: `trystero` / `@trystero-p2p/nostr` (default, no setup, redundancy 5), `@trystero-p2p/mqtt` (no setup, redundancy 4), `@trystero-p2p/torrent` (no setup, redundancy 3), `@trystero-p2p/supabase` (project URL + anon key), `@trystero-p2p/firebase` (Realtime DB URL), `@trystero-p2p/ws-relay` (self-hosted Node WebSocket server) — [docs/signaling.md](https://github.com/dmotz/trystero/blob/main/docs/signaling.md)
- The IPFS strategy (`@trystero-p2p/ipfs`) has been removed — [CHANGELOG.md](https://github.com/dmotz/trystero/blob/main/CHANGELOG.md)
- Brotli bundle sizes for `joinRoom`: ws-relay ~41.5 KB, torrent ~42.6 KB, nostr ~46.3 KB, firebase ~81.6 KB, supabase ~85.8 KB, mqtt ~122.0 KB; `roles()` adds ~5.2 KB, `scale()` ~12.5 KB — [docs/signaling.md](https://github.com/dmotz/trystero/blob/main/docs/signaling.md)
- Relay behaviour is configurable through `relayConfig` (`urls`, `redundancy`, `warnOnRelayFailure`), with `defaultRelayUrls`, `getRelaySockets()` and `setRelayConnectivity()` exported — [docs/signaling.md](https://github.com/dmotz/trystero/blob/main/docs/signaling.md)
- Default relay lists in source on main (extracted by regex, so a commented-out entry could be included): Nostr — 30 relays including `bucket.coracle.social`, `relay.primal.net`, `relay.snort.social`, `relay.nostr.net`; MQTT — `broker.emqx.io:8084`, `public.cloud.shiftr.io`, `broker.hivemq.com:8884`, `test.mosquitto.org:8081`; Torrent — `open.ftorrent.com`, `tracker.webtorrent.dev`, `tracker.openwebtorrent.com`, `tracker.btorrent.xyz`, `tracker.files.fm:7073` — [packages/nostr](https://github.com/dmotz/trystero/blob/main/packages/nostr/src/index.ts), [packages/mqtt](https://github.com/dmotz/trystero/blob/main/packages/mqtt/src/index.ts), [packages/torrent](https://github.com/dmotz/trystero/blob/main/packages/torrent/src/index.ts)
- 2026 release history (dates from the releases page, year confirmed by npm): 0.23.0 (23 Mar) rewrite + split into scoped packages; 0.23.1 (21 Apr) "removed dead default Nostr relays", fixes for aquatic-based trackers; 0.24.0 (27 Apr) adds ws-relay; 0.25.0 (25 May) new action API, `passive` mode, `onJoinError`; 0.25.1 (26 May) Nostr resubscribe after reconnect, jittered backoff; 0.25.3 (13 Jul) new default tracker `open.ftorrent.com`, `warnOnRelayFailure`; 0.25.4 (30 Aug) reduced signaling traffic, rate-limited Nostr relays backed off, default list pruned; 0.26.0 (4 Oct) receive limits, on-demand offers; 0.27.0 (11 Nov) persistent `userId`, synced state, `roles()`, `scale()`, `maxUsers`, typed errors, new wire protocol incompatible with 0.26.x — [Releases](https://github.com/dmotz/trystero/releases), [CHANGELOG.md](https://github.com/dmotz/trystero/blob/main/CHANGELOG.md)
- Open issue #217 (8 Dec 2026), filed by the operator of `bucket.coracle.social`: Trystero "is taking down my bucket.coracle.social relay, which runs on a single CPU ... trystero is dominating usage". Maintainer reply: relay selection is pseudo-random per app name, so "the same app name will always use the same set of relays", each user sends "about 1 message per minute", and the relay will be removed from the default list. The operator added that "the project does seem to be predicated on public relay infrastructure existing" and the load is "likely costing more ambitious relay operators significant amounts of money" — [Issue #217](https://github.com/dmotz/trystero/issues/217)
- Closed 2026 reliability bugs: #208 "A relay socket that fails for about a minute is retired for good, and every later room silently reuses it" (Oct); #196 "Slower room joining on Nostr after announcement changes" (Sep); #204 offers older than `offerTtl` sent with no candidates "so peers never connect" (Sep); #192 announcements continuing indefinitely (Aug); #187 Nostr console noise from multi-relay rejections (Jul) — [Issue list](https://github.com/dmotz/trystero/issues?q=is%3Aissue)
- Issue #100 "Allow using multiple strategies simultaneously to make an app more robust" has been open since Jan 2025 — [Issue #100](https://github.com/dmotz/trystero/issues/100)
- NAT traversal: default ICE servers are Google STUN (`stun.l.google.com`, `stun1`, `stun2`) plus `stun.cloudflare.com`; no TURN by default. Docs estimate "roughly 10–15%" of connections cannot hole-punch and fail with `peer-connect-failed` unless `turnConfig` is supplied; they suggest Cloudflare Realtime TURN or Metered Open Relay (both third-party accounts) or self-hosted coturn — [docs/troubleshooting.md](https://github.com/dmotz/trystero/blob/main/docs/troubleshooting.md), [packages/core/src/peer.ts](https://github.com/dmotz/trystero/blob/main/packages/core/src/peer.ts)
- Open PR #218 (10 Dec 2026) "Retry direct ICE failures with on-demand TURN credentials"; open PR #215 "Allow configuring peer connections before negotiation" — [Pull requests](https://github.com/dmotz/trystero/pulls)
- Data channel: the core creates it as `pc.createDataChannel('data')` with no options (i.e. browser default: reliable, ordered); a search of `docs/api.md` for ordered/unreliable/maxRetransmits found nothing — [packages/core/src/peer.ts](https://github.com/dmotz/trystero/blob/main/packages/core/src/peer.ts), [docs/api.md](https://github.com/dmotz/trystero/blob/main/docs/api.md)
- Scaling: full mesh is recommended for "2 to ~10 people"; with the `scale()` plugin rooms stay full mesh up to 7 peers (`maxDirectPeers` default 6, range 4–32), then switch to a multi-hop overlay with O(log N) diameter, aimed at rooms of "25, 40, or 60 people" — [docs/scaling.md](https://github.com/dmotz/trystero/blob/main/docs/scaling.md)
- Latency measurement is built in (`room.ping`) — [docs/troubleshooting.md](https://github.com/dmotz/trystero/blob/main/docs/troubleshooting.md)
- Security: SDP offers encrypted with AES-256-GCM before reaching relays; room password key via PBKDF2-SHA256, 600,000 iterations — [README](https://github.com/dmotz/trystero)
- Probes of the torrent defaults (2026-12-13): `open.ftorrent.com` 200, `tracker.webtorrent.dev` 302, `tracker.openwebtorrent.com` 404 (host answers), `tracker.btorrent.xyz` DNS does not resolve, `tracker.files.fm:7073` timed out. `relay.primal.net` 200, `broker.emqx.io:8084` 400 (host answers) — own probes; endpoints listed in [packages/torrent](https://github.com/dmotz/trystero/blob/main/packages/torrent/src/index.ts)
- A downstream app (remnantchat) reported connection problems with Trystero's default public BitTorrent trackers and noted public infrastructure availability cannot be guaranteed; seen only as a search-result summary, date not verified — [remnantchat issue #2](https://githaven.org/Shiloh/remnantchat/issues/2)
- Real-world adoption signal: Chitchatter (2,355 stars, pushed 2026-12-11) describes itself as serverless P2P chat — [chitchatter](https://github.com/jeremyckahn/chitchatter) (its use of Trystero is from prior knowledge, not re-verified this session)

### Inferences
- Two of five default torrent trackers look dead from my probes, so torrent redundancy 3 may in practice land on fewer live trackers; Nostr (30-relay pool, actively pruned by a script) is the most defensible zero-setup strategy.
- Because relay choice is deterministic per `appId`, a popular app concentrates load on the same few volunteer relays; issue #217 shows this already causes operator pushback. Expect default relay lists to keep churning, which means pinning an old Trystero version risks rotting relay lists.
- The wire protocol broke at 0.26 and again at 0.27, so all players must run the same build; a cached old client cannot join new clients.
- For fast-paced games, the reliable/ordered-only channel means head-of-line blocking under packet loss; fine for turn-based or low-rate state sync, a real limitation for twitch netcode unless PR #215 or a fork exposes channel options.

### Gaps
- Whether any Trystero API exposes unreliable/unordered channels was checked only by grep of `peer.ts` and `api.md`; a deeper code read could contradict it.
- No measured connection success rates or join-time statistics per strategy were found.
- No Hacker News/Reddit thread on Trystero relay reliability surfaced in searches this session.

## Which libraries exist, and are they truly zero-backend?

### Takeaway
Very few true zero-backend options exist beyond Trystero. The verified set is: PeerJS (free hosted broker, 1:1 IDs), P2PT and Bugout (WebTorrent trackers), webConnect.js (torrent+MQTT+Nostr at once), PeerPigeon (project-run federated relays), Artico and NetplayJS (author-run public servers), y-webrtc (Yjs-only), and GenosDB/GenosRTC (Nostr, but closed source). Everything else on the candidate list needs a server, an account, or is not WebRTC-in-browser.

### Cited Findings

Comparison table (stats as of 2026-12-13):

| Library | Signaling | Truly zero-backend? | Abstraction | Stars | Latest npm release | Last repo push |
| --- | --- | --- | --- | --- | --- | --- |
| Trystero | Public Nostr relays / MQTT brokers / WebTorrent trackers | Yes | Rooms, mesh, optional multi-hop | 2,902 | 0.27.0, 2026-11-11 | 2026-11-13 |
| PeerJS | Free hosted PeerServer `0.peerjs.com` | Yes (shared broker) | 1:1 peer IDs only | 13,533 | 1.5.5, 2025-06-07 | 2026-02-27 (last default-branch commit 2025-07-18) |
| P2PT | WebTorrent trackers you list yourself | Yes, but no default tracker list | Swarm per identifier | 653 | 1.6.2, 2025-09-08 | 2025-09-08 |
| Bugout | WebTorrent trackers (prior knowledge) | Yes | Browser-tab "server" + clients | 636 | 0.0.13, 2022-06-21 | 2024-05-08 |
| webConnect.js | Torrent + MQTT + Nostr | Yes | Channels, auto mesh | 26 | 0.0.12, 2025-11-13 | 2026-06-27 |
| PeerPigeon | Project-run federated FreeRTC relays (`wss://peer.ooo/ws`) | Yes (one project's relays) | Rooms, partial mesh, gossip | 9 | 1.2.48, 2026-12-13 | 2026-12-13 |
| Artico (`@rtco/client`) | Author-run Socket.io server `0.artico.dev` | Yes, but see outage | 1:1 calls and rooms | 116 | 0.3.7, 2026-08-21 | 2026-08-23 |
| NetplayJS | Author-run matchmaking server `netplayjs.varunramesh.net` | Yes | 2-player game framework | 577 | 0.4.1, 2023-04-02 | 2024-10-10 |
| y-webrtc | Public signaling `y-webrtc-eu.fly.dev` | Yes, Yjs documents only | Rooms, capped mesh | 594 | 10.3.0, 2023-12-28 | 2024-04-28 |
| GenosDB / GenosRTC | Nostr relays | Yes, but NOT open source | Rooms (`db.room`), mesh + "cellular mesh" | 79 | genosdb 0.38.1, 2026-12-13 | 2026-12-13 |

Sources for the table: [trystero](https://github.com/dmotz/trystero), [peerjs](https://github.com/peers/peerjs), [p2pt](https://github.com/subins2000/p2pt), [bugout](https://github.com/chr15m/bugout), [webConnect.js](https://github.com/nuzulul/webConnect.js), [PeerPigeon](https://github.com/PeerPigeon/PeerPigeon), [artico](https://github.com/matallui/artico), [netplayjs](https://github.com/rameshvarun/netplayjs), [y-webrtc](https://github.com/yjs/y-webrtc), [gdb](https://github.com/estebanrfp/gdb); npm pages for [peerjs](https://www.npmjs.com/package/peerjs), [p2pt](https://www.npmjs.com/package/p2pt), [bugout](https://www.npmjs.com/package/bugout), [webconnect](https://www.npmjs.com/package/webconnect), [peerpigeon](https://www.npmjs.com/package/peerpigeon), [@rtco/client](https://www.npmjs.com/package/@rtco/client), [netplayjs](https://www.npmjs.com/package/netplayjs), [y-webrtc](https://www.npmjs.com/package/y-webrtc), [genosdb](https://www.npmjs.com/package/genosdb)

Per-library detail:

- **PeerJS**: with no `host`/`key` options "you will automatically connect to PeerServer Cloud service ... you will be sharing it with other people and IDs may collide if you set them manually" (quoted in issue #1367, which also notes the public server has no privacy policy) — [peerjs issue #1367](https://github.com/peers/peerjs/issues/1367). Cloud host is `0.peerjs.com:443` — [lib/util.ts](https://github.com/peers/peerjs/blob/master/lib/util.ts). The docs page says only "By default, it connects to the free PeerJS Cloud server" and "For production, you can host your own"; no limits or uptime guarantees are stated — [peerjs.com/peerserver](https://peerjs.com/peerserver.html). No room/lobby concept: you connect to a known peer ID (issue #180 asking how to check whether an ID exists is from 2014 and still drawing comments in Dec 2026) — [peerjs issues](https://github.com/peers/peerjs/issues). 208 open issues+PRs — [peerjs](https://github.com/peers/peerjs)
- **P2PT**: "Use WebSocket Trackers as signalling servers"; constructor is `new P2PT(trackersAnnounceURLs, 'myApp')`, so the developer supplies the tracker list; includes chunked long messages and promise-based request/response — [P2PT README](https://github.com/subins2000/p2pt). Nearly all issues (including "TURN Server and ICE Candidates", "Issues connecting with Peers on Different Networks", "Usage limits", "Chrome and Spinoffs eg. Edge not working") were bulk-closed on 2025-09-09 — [P2PT issues](https://github.com/subins2000/p2pt/issues?q=is%3Aissue)
- **Bugout**: "Back end web app services over WebRTC" — a browser tab acts as server addressed by public-key hash; last npm release 2022, last push May 2024 — [Bugout](https://github.com/chr15m/bugout)
- **webConnect.js**: "auto WebRTC Mesh P2P Network without signaling server"; "works by leveraging already established public protocol, such as Torrent, MQTT and NOSTR for signaling"; options `appName, channelName, connectPassword, iceConfiguration, torrentTrackers, nostrRelays, mqttBrokers`; has latency query, file-transfer progress and media streaming; no issues filed at all — [webConnect.js README](https://github.com/nuzulul/webConnect.js)
- **PeerPigeon**: quick start uses `signalingServer: 'wss://peer.ooo/ws'` with `automaticSignalingServer: true` ("join the room's closest healthy relays"); peers meet when `networkId` + `sessionId` match; partial mesh between `minPeers` and `maxPeers`, `broadcast` by gossip, `sendDirect` routed hop by hop; relays ("FreeRTC") "federate with each other, on Workers or Node"; MIT — [PeerPigeon README](https://github.com/PeerPigeon/PeerPigeon). 71 npm versions since 2025-07-18; a large refactor ("TypeScript, Go, and persistent signaling") merged Aug 2026 — [npm peerpigeon](https://www.npmjs.com/package/peerpigeon), [PeerPigeon PRs](https://github.com/PeerPigeon/PeerPigeon/pulls?q=is%3Apr)
- **Artico**: "integrated signaling (via Socket.io)"; `@rtco/client` gives "integrated signaling out of the box" and "1-1 Calls or many-many Rooms"; there is an "artico-server — Artico's public Socket.io signaling server" — [Artico README](https://github.com/matallui/artico)
- **NetplayJS**: "no server hosting or network synchronization code required"; `netplayjs-server` is "the matchmaking and signaling server. You can host your own or use the public instance"; rollback netcode; issue #1 "Support >2 Players" open since 2019 — [NetplayJS README](https://github.com/rameshvarun/netplayjs), [issue #1](https://github.com/rameshvarun/netplayjs/issues/1). Default server URL `https://netplayjs.varunramesh.net` — [matchmaking/client.ts](https://github.com/rameshvarun/netplayjs/blob/master/netplayjs-client/src/matchmaking/client.ts)
- **y-webrtc**: "No setup required, public signaling servers are available"; source default is `['wss://y-webrtc-eu.fly.dev']`; `maxConns` default `20 + floor(rand*15)`; it syncs Yjs documents rather than exposing a general messaging API — [y-webrtc README](https://github.com/yjs/y-webrtc), [src/y-webrtc.js](https://github.com/yjs/y-webrtc/blob/master/src/y-webrtc.js)
- **GenosDB / GenosRTC**: "implementing peer-to-peer connections via WebRTC with signaling over the Nostr protocol"; exposed as `db.room` with `peer:join`/`peer:leave`, data channels, audio/video; optional `relayUrls` and `password`; optional Cellular Mesh for "100+ peers"; optional self-hosted "GenosSRV" superpeer. License: "the source code for GenosDB is proprietary and is not available under an open-source license" — [GenosDB README](https://github.com/estebanrfp/gdb), [GenosRTC API reference](https://github.com/estebanrfp/gdb/blob/main/docs/genosrtc-api-reference.md). There is no separate `genosrtc` npm package (registry lookup failed) — [npm genosdb](https://www.npmjs.com/package/genosdb)

Candidates that are NOT zero-backend (flagged):

- **simple-peer**: no signaling at all ("simple-peer doesn't provide signaling" per Artico's README); original package last released 9.11.1 on 2022-02-17, repo last pushed 2024-06; the maintained fork is `@thaunknown/simple-peer` 10.1.2 (2026-07-25) — [Artico README](https://github.com/matallui/artico), [npm simple-peer](https://www.npmjs.com/package/simple-peer), [npm @thaunknown/simple-peer](https://www.npmjs.com/package/@thaunknown/simple-peer)
- **bittorrent-tracker used directly**: actively maintained (11.2.3, 2026-05-25; pushed 2026-12-08; 1,938 stars) but it is a tracker client/server, not a room API; you build what P2PT/Trystero-torrent already provide — [bittorrent-tracker](https://github.com/webtorrent/bittorrent-tracker)
- **js-libp2p**: browser-to-browser WebRTC needs "a publicly reachable libp2p peer" acting as Circuit Relay V2 server to forward SDP; the official guide has you run that relay/bootstrapper yourself — [libp2p WebRTC guide](https://docs.libp2p.io/guides/getting-started/webrtc), [npm @libp2p/webrtc](https://www.npmjs.com/package/@libp2p/webrtc). Very active (libp2p 3.5.6, 2026-12-10; 2,591 stars; 147 open issues) — [js-libp2p](https://github.com/libp2p/js-libp2p)
- **Hyperswarm in browser**: `hyperswarm-web` last released 2022-02-15 and needs a proxy server; `holepunchto/hyperswarm-dht-relay` is archived on GitHub, README says "still experimental. Do not use it in production", last npm 0.4.3 (2023-10-30); it requires a relay process you run — [hyperswarm-web](https://github.com/RangerMauve/hyperswarm-web), [hyperswarm-dht-relay](https://github.com/holepunchto/hyperswarm-dht-relay)
- **Gun.js**: README tells you to "spin up a GUN relay peer" (Heroku, Docker, etc.); no default public relay is named in the README lines I searched; WebRTC is an add-on (`lib/webrtc.js`) with Google + Cloudflare STUN — [gun README](https://github.com/amark/gun), [lib/webrtc.js](https://github.com/amark/gun/blob/master/lib/webrtc.js). Last npm release 0.2020.1241 on 2025-07-01, 319 open issues — [npm gun](https://www.npmjs.com/package/gun)
- **Geckos.io**: "real-time client/server communication over UDP using WebRTC and Node.js" — requires your own Node server with UDP ports; not P2P between browsers — [geckos.io](https://github.com/geckosio/geckos.io)
- **Networked-Aframe**: needs a signalling/WebSocket server (`serverURL`, `adapter: wseasyrtc`, local server in the getting-started guide) — [NAF README](https://github.com/networked-aframe/networked-aframe)
- **rtc-switchboard**: "Node server side in memory signaller"; last push 2019, last npm 2016 — [rtc-switchboard](https://github.com/rtc-io/rtc-switchboard)
- **peer-lite**: "Lightweight WebRTC browser library"; last release 2.0.2 on 2022-07-21, last push 2022-08 — [peer-lite](https://github.com/skyllo/peer-lite)
- **P2PCF**: "serverless signalling using Cloudflare Workers" — needs a Cloudflare account and your own Worker; last push 2023-11 — [p2pcf](https://github.com/gfodor/p2pcf)
- **Trystero's own Supabase/Firebase strategies**: need an account and project keys — [docs/signaling.md](https://github.com/dmotz/trystero/blob/main/docs/signaling.md)

### Inferences
- The landscape splits into three dependency models: (a) third-party public commons (Nostr/MQTT/trackers: Trystero, webConnect.js, P2PT, Bugout, GenosRTC); (b) one project's free hosted broker (PeerJS, Artico, NetplayJS, PeerPigeon, y-webrtc); (c) bring-your-own. Model (b) is a single point of failure controlled by one maintainer; model (a) has redundancy but no one is obliged to keep it up.
- Only Trystero, webConnect.js, PeerPigeon and GenosRTC give a general-purpose room + mesh API with zero setup. Of those, only Trystero has meaningful adoption; webConnect.js (26 stars) and PeerPigeon (9 stars) are single-maintainer projects, and GenosRTC is closed source and tied to a database.
- PeerJS is the most popular option but would need a hand-rolled lobby (a host peer ID shared out of band, star topology) to act as a room system.
- webConnect.js already does what Trystero issue #100 asks for (several signaling networks in parallel), which is its one clear differentiator.

### Gaps
- **Matrix-based WebRTC signaling**, **standalone Nostr-only or MQTT-only signaling libraries** other than those above, and "Playroom-less options": not researched within the tool budget; no findings either way. Matrix would need a homeserver account by design (prior knowledge, unverified).
- **iroh** (13,320 stars, active) has browser/wasm relay client work in its issue tracker, but it is QUIC-over-relay rather than WebRTC and I did not verify whether browser peers can use n0's public relays for free — [iroh](https://github.com/n0-computer/iroh)
- **Peerbit** (279 stars, active) was seen but not evaluated — [peerbit](https://github.com/dao-xyz/peerbit)
- Bugout's use of WebTorrent trackers and peer-lite's lack of built-in signaling are from prior knowledge; the README extracts I pulled did not confirm them.
- Bundle sizes for the non-Trystero libraries were not collected.
- "Max practical peers" is documented only for Trystero (mesh to ~7–10, overlay beyond), y-webrtc (20–35 connections) and GenosRTC (claims 100+ with cells); no independent measurements were found for any library.

## Reliability of the public trackers/relays/brokers in 2026

### Takeaway
Every free signaling dependency showed evidence of decay or strain in 2025–2026: dead default trackers, a Nostr relay operator complaining of overload, a 6-minute connection delay report on PeerJS cloud, a 503 on Artico's server, and y-webrtc's default signaling failing to pair peers. None publishes an SLA or rate limits.

### Cited Findings
- PeerJS cloud: open issue #1350 (Oct 2025) "Extreme WebSocket connection delay (6+ minutes) on 0.peerjs.com"; open #1279 (May 2024) "Peerjs Taking too time, sometimes not able to make connection"; earlier outage reports #941 "0.peerjs.com server down" (Apr 2022), #851 (May 2021), #805 (Mar 2021) — [peerjs issues search](https://github.com/peers/peerjs/issues?q=0.peerjs.com). Probe on 2026-12-13: `https://0.peerjs.com/peerjs/id` returned HTTP 200 with a fresh ID — own probe of host named in [lib/util.ts](https://github.com/peers/peerjs/blob/master/lib/util.ts)
- PeerJS client bugs opened Oct 2026 and still open: #1373 signaling messages "silently dropped when Peer ID is pre-set before WebSocket is open", #1374 dropped early ICE candidates, #1345 "Peer.disconnected isn't reliable"; fix PRs from Dec 2026 are unmerged and the last default-branch commit is July 2025 — [peerjs issues](https://github.com/peers/peerjs/issues)
- PeerServer's default `concurrent_limit` is 5000 connections (self-host default; the cloud instance's setting is not published) — [peerjs-server README](https://github.com/peers/peerjs-server)
- Nostr: relay operator complaint of overload from Trystero traffic (Dec 2026); Trystero removed "dead default Nostr relays" in 0.23.1 and pruned the list again in 0.25.4, adding back-off for rate-limited relays — [Issue #217](https://github.com/dmotz/trystero/issues/217), [CHANGELOG.md](https://github.com/dmotz/trystero/blob/main/CHANGELOG.md)
- WebTorrent trackers: of Trystero's five defaults, `tracker.btorrent.xyz` no longer resolves and `tracker.files.fm:7073` timed out in my probes; `open.ftorrent.com` was added as a new default in Jul 2026 — own probes; [CHANGELOG.md](https://github.com/dmotz/trystero/blob/main/CHANGELOG.md)
- Artico: issue #39 (Aug 2026) "wss://0.artico.dev 503 error"; the reporter suspected their own app was overloading it and moved to a self-hosted server. Probe 2026-12-13: host answers (404 on `/`) — [artico issue #39](https://github.com/matallui/artico/issues/39)
- y-webrtc: issue #73 (Apr 2026, closed) reports that with the default `wss://y-webrtc-eu.fly.dev` signaling, two browsers show "Connected (0 peers) forever — never pairs", and cites three older open issues about cross-browser sync failure. The README still lists `wss://signaling.yjs.dev` (DNS no longer resolves in my probe) and two Heroku hosts (404). Last commit April 2024 — [y-webrtc issue #73](https://github.com/yjs/y-webrtc/issues/73), [y-webrtc README](https://github.com/yjs/y-webrtc)
- NetplayJS public server answered HTTP 200 on 2026-12-13, but the repo's last commit is Oct 2024 and issues since 2023 are unanswered — own probe; [netplayjs issues](https://github.com/rameshvarun/netplayjs/issues)
- PeerPigeon's `peer.ooo` answered HTTP 200 on 2026-12-13; no issues exist reporting outages (the project has almost no external users) — own probe; [PeerPigeon](https://github.com/PeerPigeon/PeerPigeon)
- `gun-manhattan.herokuapp.com/gun` (a historically used public Gun relay — prior knowledge) returned 404 in my probe — own probe

### Inferences
- The most durable signaling substrate is Nostr because the pool is large and independently operated, but it is a commons with rising friction; a prudent zero-backend design pins several relays and keeps a path to a self-hosted relay (`@trystero-p2p/ws-relay`, or a Nostr relay of one's own).
- Single-maintainer hosted brokers (Artico, NetplayJS, y-webrtc, PeerJS cloud) fail silently and without notice; issue trackers are the only status page.
- Libraries that ship a hard-coded endpoint list and then stop releasing (y-webrtc, Bugout, NetplayJS) degrade over time even if their code still works.

### Gaps
- No published rate limits were found for any public broker, tracker or relay; individual Nostr relays and MQTT brokers set their own policies, which I did not survey.
- My probes are HTTP-level only. I did not run an end-to-end two-browser connection test for any library.
- No independent 2025–2026 blog post or benchmark comparing serverless signaling reliability was found.

## TURN / NAT traversal

### Takeaway
STUN-only is the norm; only PeerJS ships TURN servers in its default config. Everyone else leaves roughly 10–15% of peer pairs unable to connect unless the developer brings TURN credentials, which in practice means an account with a TURN provider or a self-hosted coturn.

### Cited Findings
- PeerJS default config includes Google STUN plus `turn:eu-0.turn.peerjs.com:3478` and `turn:us-0.turn.peerjs.com:3478` — [lib/util.ts](https://github.com/peers/peerjs/blob/master/lib/util.ts). Yet issues "Works on wifi but fails over cellular" (#1287, open since Jun 2024) and "Works on WIFI but not in 4G" (#948) exist — [peerjs issues](https://github.com/peers/peerjs/issues?q=cellular)
- Trystero: Google + Cloudflare STUN by default; TURN only via `turnConfig`; docs put direct success at "~85-90% of connections" and recommend minting short-lived TURN credentials from a serverless function — [docs/troubleshooting.md](https://github.com/dmotz/trystero/blob/main/docs/troubleshooting.md)
- NetplayJS server hands out only `stun:stun.l.google.com:19302` unless the server operator sets `ICE_SERVERS` — [iceservers.ts](https://github.com/rameshvarun/netplayjs/blob/master/netplayjs-server/src/iceservers.ts)
- Gun's WebRTC add-on lists only STUN servers (Google, Cloudflare) — [lib/webrtc.js](https://github.com/amark/gun/blob/master/lib/webrtc.js)
- webConnect.js accepts a custom `iceConfiguration` (linking to TURN docs) — [webConnect.js README](https://github.com/nuzulul/webConnect.js)
- P2PT's `p2pt.js` contains no STUN/TURN/iceServers configuration (grep found none); issue #61 "TURN Server and ICE Candidates" was closed in the Sep 2025 bulk close — [p2pt.js](https://github.com/subins2000/p2pt/blob/master/p2pt.js), [P2PT issue #61](https://github.com/subins2000/p2pt/issues/61)
- y-webrtc issue #74 (Jul 2026) asked for "support turn with tcp" — [y-webrtc issues](https://github.com/yjs/y-webrtc/issues?q=is%3Aissue)

### Inferences
- A fully zero-account, zero-server stack cannot guarantee connectivity for all players; TURN is the one piece of infrastructure that no free commons provides reliably. PeerJS's bundled TURN is the exception, but its capacity and health are undocumented and field reports of cellular failures suggest it is not dependable.
- Trystero's open PR #218 (on-demand TURN credentials after ICE failure) suggests the project is moving toward making TURN fallback cheaper to wire up, not toward bundling a free relay.

### Gaps
- Whether PeerJS's TURN servers are currently operational, and their bandwidth limits, could not be verified.
- PeerPigeon and GenosRTC TURN/STUN defaults: no mention found in the README/API extracts searched.
- Whether Metered Open Relay still offers a no-signup tier in 2026 was not checked.

## Suitability for real-time browser games

### Takeaway
None of the zero-backend libraries is tuned for fast-action netcode: the ones whose source I checked open reliable, ordered channels by default, and only PeerJS exposes a switch. For small-lobby (2–8 player) games with modest update rates, Trystero is the strongest fit; NetplayJS is the only game-specific framework but is 2-player and unmaintained.

### Cited Findings
- Trystero creates its channel with default (reliable, ordered) settings and documents no alternative; it does provide `room.ping`, `maxUsers`, admin/roles, synced state and a full mesh for up to ~7–10 peers — [packages/core/src/peer.ts](https://github.com/dmotz/trystero/blob/main/packages/core/src/peer.ts), [docs/scaling.md](https://github.com/dmotz/trystero/blob/main/docs/scaling.md)
- PeerJS sets `ordered: !!options.reliable` when creating a data channel, so the `reliable` connect option toggles ordering; no `maxRetransmits` appeared in the lines found — [lib/negotiator.ts](https://github.com/peers/peerjs/blob/master/lib/negotiator.ts)
- NetplayJS creates its channel with `ordered: true`; offers rollback and lockstep netcode, host-authoritative state correction, "does not require game code to be deterministic"; 2 players only; open issues ask for documentation and a roadmap — [peerconnection.ts](https://github.com/rameshvarun/netplayjs/blob/master/netplayjs-client/src/matchmaking/peerconnection.ts), [NetplayJS README](https://github.com/rameshvarun/netplayjs)
- Geckos.io is the library built for unreliable UDP-style game traffic, but it is client/server and requires hosting a Node server — [geckos.io](https://github.com/geckosio/geckos.io)
- P2PT lists a Dots-and-Boxes game and a Rock Paper Scissors game among apps built with it (turn-based) — [P2PT README](https://github.com/subins2000/p2pt)
- webConnect.js lists "P2P Game" as an idea and exposes a per-connection latency call — [webConnect.js README](https://github.com/nuzulul/webConnect.js)
- PeerPigeon routes `sendDirect` "hop by hop" and broadcasts by gossip over a partial mesh — [PeerPigeon README](https://github.com/PeerPigeon/PeerPigeon)

### Inferences
- Join time matters for games: public-relay signaling (Nostr/tracker announce cycles) can take seconds, and Trystero issue #196 shows join latency regressing between releases. Lobby UX should tolerate multi-second discovery.
- Multi-hop/gossip topologies (Trystero `scale()`, PeerPigeon, GenosRTC cells) add latency per hop and suit presence/chat more than frame-critical state; keep action games in a direct mesh or a host-star.
- With PeerJS, a host-authoritative star (clients connect to the host's ID with `reliable: false`) is the closest zero-backend route to unordered delivery, at the cost of building rooms yourself and depending on one broker.
- If unreliable channels are essential and Trystero is otherwise preferred, the options are waiting on PR #215, patching `createDataChannel`, or using Trystero only for signaling-level discovery; none is documented as supported.

### Gaps
- No latency or throughput benchmarks for any of these libraries were found.
- Data-channel settings for webConnect.js, PeerPigeon, P2PT, Artico and GenosRTC were not inspected.
- No 2025–2026 write-ups of shipped browser games on these stacks were found in the searches run.
