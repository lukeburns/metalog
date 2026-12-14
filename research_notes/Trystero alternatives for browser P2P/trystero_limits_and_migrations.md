# Trystero: real-world limitations and what developers migrated to (state as of 13 Dec 2026)

Evidence labels used below: **[measured]** = a number someone measured; **[maintainer]** = statement by dmotz (Trystero author) or official docs/release notes; **[relay operator]** = statement by an operator of public infrastructure Trystero uses; **[anecdote]** = single-developer report, not independently verified; **[vendor]** = unaudited vendor claim; **[secondary]** = blog/aggregator, not primary.

Method caveat: pages were read through a summarising fetch tool, so wording is paraphrased unless in quotation marks; short quotes are as returned by the tool. Release years are not printed on the releases page; I inferred 2026 for 0.23.0-0.27.0 by matching release days to issue close dates (e.g. #165 closed 21 Apr 2026 = 0.23.1; #141/#207/#208 closed 11 Nov 2026 = 0.27.0).

## 1. What are Trystero's documented problems?

### Takeaway
The recurring, documented problems are (a) dependence on free public signaling infrastructure that is flaky and whose operators have twice complained of being overloaded by Trystero traffic, (b) no TURN by default, so a share of peer pairs never connect, and (c) full-mesh scaling. Join latency and the torrent/IPFS strategies have had specific regressions or been abandoned; I found no Trystero-specific Safari/iOS/Firefox bug reports.

### Cited Findings

**Public BitTorrent (WebTorrent) trackers**
- [maintainer, 21 Apr 2026] dmotz discourages the torrent strategy in favour of Nostr; he knows of only four public WebTorrent trackers and says all have "spotty reliability" — [Issue #165](https://github.com/dmotz/trystero/issues/165)
- [anecdote, 18 Apr 2026] Reporter robinplace saw three public trackers each fail differently under 0.23.0: btorrent.xyz connection kept closing/reopening; webtorrent.dev answered every message `{"failure reason":"Invalid request"}`; openwebtorrent.com exchanged announces but no offer/answer ever arrived. Partly a regression from 0.22.0, fixed for webtorrent.dev in 0.23.1 — [Issue #165](https://github.com/dmotz/trystero/issues/165)
- [maintainer] 0.25.3 added a new default tracker (`open.ftorrent.com`); 0.25.4 made torrent honour tracker-requested announce intervals; 0.26.0 fixed "slow Torrent setup" — [Releases](https://github.com/dmotz/trystero/releases)
- [maintainer] Trickle ICE defaults to `false` on BitTorrent (true elsewhere), which implies slower setup on that strategy — [docs/troubleshooting.md](https://raw.githubusercontent.com/dmotz/trystero/main/docs/troubleshooting.md)
- A downstream project (Remnant Chat, a Chitchatter fork) has an issue titled "Partial network connection - Trystero public bittorrent streams availability"; only the title was seen, content not read — [githaven.org](https://githaven.org/Shiloh/remnantchat/issues/2)

**Nostr relays (the default strategy): blocking, rate limiting, operator complaints**
- [relay operator, 11 Oct 2024] aljazceru (relay.nostr.net) opened "BUG: stop spamming nostr relays": after blocking event kind 29333 the relay blocked more than 1.2 million Trystero events in about 20 hours; called it "abusing public good infrastructure" and suggested the maintainer run his own relays. dmotz replied four months later (16 Feb 2025) that the relay had been removed from defaults and load spread more evenly; "Only initial handshakes occur on relays" — [Issue #91](https://github.com/dmotz/trystero/issues/91)
- [relay operator, 8 Dec 2026, OPEN] staab (Coracle) opened "DoS bucket.coracle.social": Trystero traffic dominates and overloads his single-CPU ephemeral relay; he cannot rate limit by IP and does not want to block by kind/tag. dmotz said the design is roughly one message per minute per user, that a given app name always maps to the same relay subset (so one popular app can hammer specific relays), and offered to remove the relay. staab asked instead for better relay selection or a way to fund relays, noting overload costs operators real money — [Issue #217](https://github.com/dmotz/trystero/issues/217)
- [anecdote, Jun 2025] A specific relay (nostr.grooveix.com) was rejecting Trystero's requests — [Issue #126 (title/date from issue list)](https://github.com/dmotz/trystero/issues?q=is%3Aissue+safari+OR+firefox+OR+ios+OR+tracker+OR+relay+OR+mqtt+OR+ipfs)
- [maintainer] 0.23.1 "removed dead default relays"; 0.25.4 "backs off rate-limited relays, drops incompatible ones, and has a pruned default relay list"; 0.26.0 updated default relays again — i.e. the default relay list needs maintenance roughly every release, and apps pinned to old versions keep dialling dead/blocked relays — [Releases](https://github.com/dmotz/trystero/releases)
- [anecdote, Jul 2026] Nostr strategy console-warned on every relay NOTICE / OK-false, described by the reporter as "expected multi-relay rejection noise"; 0.25.3 added `warnOnRelayFailure` to silence it — [Issue #187 (title from list)](https://github.com/dmotz/trystero/issues?q=is%3Aissue+safari+OR+firefox+OR+ios+OR+tracker+OR+relay+OR+mqtt+OR+ipfs); [Releases](https://github.com/dmotz/trystero/releases)
- [maintainer/bugs fixed Nov 2026] "A relay socket that fails for about a minute is retired for good, and every later room silently reuses it" (#208) and "Rooms joined while another room is open ignore their own relay config" (#207), both closed with 0.27.0 — [issue list](https://github.com/dmotz/trystero/issues?q=is%3Aissue+safari+OR+firefox+OR+ios+OR+tracker+OR+relay+OR+mqtt+OR+ipfs)
- [measured, academic, 2024, general Nostr not Trystero] An empirical Nostr study found 95% of free-to-use relays cannot cover operating costs from donations — [arXiv 2402.05709](https://arxiv.org/html/2402.05709v2)

**IPFS strategy: removed**
- [maintainer, 8 May 2026] The "IPFS" strategy had actually been Waku since the original IPFS library stopped working; dmotz said Waku is unreliable in the browser, "the strategy rarely works", and he has not got libp2p working in the browser either — [Issue #175](https://github.com/dmotz/trystero/issues/175)
- [maintainer, Dec 2023] IPFS "is usually the slowest strategy" and its bootstrap nodes produce expected console errors — [Issue #61](https://github.com/dmotz/trystero/issues/61)
- [maintainer] `@trystero-p2p/ipfs` was removed in 0.27.0 (11 Nov 2026) — [Releases](https://github.com/dmotz/trystero/releases)

**MQTT**
- [maintainer] MQTT is the heaviest bundle (~122 KB Brotli vs ~46 KB Nostr, ~43 KB torrent, ~42 KB ws-relay, ~86 KB Supabase, ~82 KB Firebase); default redundancy 4 public brokers. 0.26.0 batched subscriptions and updated the default broker list — [docs/signaling.md](https://raw.githubusercontent.com/dmotz/trystero/main/docs/signaling.md); [Releases](https://github.com/dmotz/trystero/releases)

**Slow peer discovery / join time**
- [anecdote, Dec 2023] Peer messages arriving ~10 s late across IPFS, BitTorrent and Firebase strategies in Edge/Safari/LibreWolf/Chrome on home, work and 4G networks; same-browser tabs connected in ~1 s. Never root-caused; closed in Mar 2025 when the `simple-peer-light` dependency was dropped — [Issue #61](https://github.com/dmotz/trystero/issues/61)
- [anecdote, contributor, Apr 2025] jeremyckahn (Chitchatter author): "peer connections can take a few dozen seconds sometimes" and browser WebRTC implementations can be flaky — [Issue #118](https://github.com/dmotz/trystero/issues/118)
- [anecdote, Sep 2026] 0.25.4's reduction of announce traffic (done to stop spamming relays) made Nostr joins noticeably slower than 0.25.2; fixed per maintainer in 0.26.0 — [Issue #196](https://github.com/dmotz/trystero/issues/196). This is a direct, documented tension: less relay load = slower joins.
- [measured by one dev, Nov 2026, local test] Join took 8-10 s with Trystero over public Nostr relays versus ~1.5 s after moving to a Cloudflare Durable Object WebSocket relay — [malte9799/games PR #13](https://github.com/malte9799/games/pull/13) (PR text was generated with Claude Code; numbers are the author's own test, no methodology)
- [maintainer] Current announce burst fires at 233 ms, 533 ms and 1,333 ms after room open; the docs publish no time-to-connect measurements — [docs/signaling.md](https://raw.githubusercontent.com/dmotz/trystero/main/docs/signaling.md)
- [maintainer bug, fixed Oct 2026] "Offers older than offerTtl are ICE-restarted, then go out with no candidates, so peers never connect" (#204); rejoin-after-leave hang (#203) — [issue list](https://github.com/dmotz/trystero/issues?q=is%3Aissue+safari+OR+firefox+OR+ios+OR+tracker+OR+relay+OR+mqtt+OR+ipfs)

**Connection failures without TURN**
- [maintainer, Dec 2023] Defaults are two STUN servers (Google, Twilio) and no TURN — [Issue #61](https://github.com/dmotz/trystero/issues/61)
- [anecdote, Apr 2025] dnish: in a production app with ~50 users, about 60% of two-peer rooms never established (both peers visible, `onPeerJoin` never fired); raising timeout to 20 s did not help. Maintainer's hypothesis was NAT; never confirmed, closed without resolution — [Issue #118](https://github.com/dmotz/trystero/issues/118)
- [anecdote, HN, 2025] evbogue (long-time Trystero user): NAT traversal sometimes fails, works well when it does not — [HN 45060614](https://news.ycombinator.com/item?id=45060614), [HN 44151396](https://news.ycombinator.com/item?id=44151396)
- [anecdote, Nov 2026] Game dev using Trystero+Nostr with no TURN: "some strict networks just can't connect"; also "Everyone in a lobby can see everyone else's IP address" — [dev.to flirtworks](https://dev.to/flirtworks/we-made-a-multiplayer-browser-game-with-no-game-server-p5a)

**Mesh scaling**
- [maintainer, Mar 2024] No partial mesh at that time; no official max peer count ever stated. Contributor cited Chrome's hard limit of ~500 RTCPeerConnections — [Issue #40](https://github.com/dmotz/trystero/issues/40)
- [anecdote] "Cannot create so many PeerConnections" reported twice, including one peer in 4 rooms — [Issues #81, #92 (titles from list)](https://github.com/dmotz/trystero/issues?q=is%3Aissue+sort%3Acomments-desc)
- [anecdote, Nov 2026] "Ab 3 Spielern wurde es sehr schlecht" (from 3 players on it got very bad) on Trystero/Nostr full mesh without TURN — [malte9799/games PR #13](https://github.com/malte9799/games/pull/13)
- [maintainer] 0.27.0 added `scale()` (multi-hop network for large rooms; small rooms stay direct mesh) and `maxUsers` — [Releases](https://github.com/dmotz/trystero/releases); [README](https://github.com/dmotz/trystero)

**API churn (a practical migration trigger)**
- [maintainer] Every minor release from 0.23 to 0.27 in 2026 had breaking changes; 0.26.0 and 0.27.0 changed the wire protocol so all clients in a room must upgrade together (0.27 is incompatible with 0.26.x peers) — [Releases](https://github.com/dmotz/trystero/releases)

**Corporate/dependency concerns**
- [anecdote, 2023, dated] A commenter liked Trystero but could not use its dependencies at their company — [HN 37940016](https://news.ycombinator.com/item?id=37940016)

### Inferences
- The structural problem is a commons problem: the library's zero-config promise depends on volunteers' relays/trackers; two operators in two years (Oct 2024, Dec 2026) publicly asked it to stop. Any app popular enough to matter becomes the app that overloads its hash-assigned relay subset.
- Mitigating relay load (0.25.4) directly degraded join latency (#196), so the two goals trade off.
- Apps that vendor or pin an old Trystero build (common in single-file games) inherit a stale relay list and will degrade over time without code changes.

### Gaps
- No Trystero-specific Safari/iOS/Firefox/Brave issues were found; the troubleshooting doc has no browser-specific section. The issue search for those keywords returned only relay/tracker issues on page 1 (pages 2-3 of 62 results not read).
- No documented MQTT public-broker rate limits or shutdowns specific to Trystero were found.
- `scale()` has no published peer-count benchmarks that I saw (docs/api.md not read).
- No time-to-connect benchmark per strategy exists in the docs.

## 2. Which strategy is most reliable, and what changed in 2025-2026?

### Takeaway
Per the maintainer, Nostr is the recommended zero-config strategy (default since the 2024 rewrite) and torrent is discouraged; for "control and predictability" the docs now point to a self-hosted WebSocket relay (added Apr 2026) or Supabase/Firebase. IPFS/Waku is gone.

### Cited Findings
- [maintainer, Apr 2024] Default switched from WebTorrent to Nostr because Nostr "has more public relays than WebTorrent" — [Issue #40](https://github.com/dmotz/trystero/issues/40)
- [maintainer, Apr 2026] Discourages torrent in favour of Nostr — [Issue #165](https://github.com/dmotz/trystero/issues/165)
- [maintainer] Docs do not rank strategies by reliability; guidance is Nostr/MQTT/torrent for zero-config prototyping, self-hosted `ws-relay` or own Supabase/Firebase project for control and predictability. Default redundancy: Nostr 5 relays, MQTT 4, torrent 3 — [docs/signaling.md](https://raw.githubusercontent.com/dmotz/trystero/main/docs/signaling.md)
- [maintainer] Timeline (years inferred, see caveat at top) — [Releases](https://github.com/dmotz/trystero/releases):
  - Mar 2025: dropped `simple-peer-light` dependency ([Issue #61](https://github.com/dmotz/trystero/issues/61)); Node/Bun/Deno support landed around Apr 2025 ([#24 closed 17 Apr 2025](https://github.com/dmotz/trystero/issues?q=is%3Aissue+sort%3Acomments-desc)).
  - 0.23.0 (23 Mar 2026): internals rewritten; split into `@trystero-p2p/*` packages; peer connections reused across rooms; `trickleIce` option; `createStrategy` for custom signaling.
  - 0.23.1 (21 Apr 2026): torrent fix; dead Nostr relays removed.
  - 0.24.0 (27 Apr 2026): **self-hosted WebSocket relay package `@trystero-p2p/ws-relay`**; more proactive announce cycle.
  - 0.25.0 (25 May 2026): `onJoinError` reports SDP-exchanged-but-not-connected cases ("often means TURN servers are needed or misconfigured"); passive rooms; `createTopicStrategy()`.
  - 0.25.1-0.25.4 (May-Aug 2026): relay reconnect backoff, new default tracker, reduced signaling traffic, Nostr rate-limit backoff and pruned relay list.
  - 0.26.0 (4 Oct 2026): recovery from missed signaling, stale-peer fixes, on-demand offers, updated Nostr/MQTT lists, wire format change.
  - 0.27.0 (11 Nov 2026): persistent identities, synced room state, roles/bans, `scale()`, `maxUsers`, structured errors (`peer-connect-failed`, `relay-failed`); **IPFS removed**; new incompatible wire protocol.
- [anecdote] One contributor (tionis, 2025) ran the WebTorrent backend self-hosted "which is easy to self-host" with public relays as fallback — [Issue #91](https://github.com/dmotz/trystero/issues/91)
- [anecdote, 2026] HN users still report using default Nostr happily for hobby projects — [HN 50602293](https://news.ycombinator.com/item?id=50602293), [HN 49429529](https://news.ycombinator.com/item?id=49429529), [HN 48568686](https://news.ycombinator.com/item?id=48568686)
- Repo: ~2.9k stars, 1,424 commits on main, actively maintained through Nov-Dec 2026 — [README](https://github.com/dmotz/trystero)

### Inferences
- The project's own trajectory (ws-relay in 0.24, "control and predictability" wording, operator complaints) concedes that production apps should bring their own signaling; at that point Trystero is a WebRTC mesh library with a self-hosted server, and the "serverless" advantage over a plain WebSocket relay disappears.
- Firebase/Supabase strategies are likely the most reliable *signaling* options without running a server (hosted, SLA-backed), but they do not fix NAT failures.

### Gaps
- No user-side comparative reliability measurement across strategies exists that I could find.
- Whether bucket.coracle.social is still in the default list in the next release is undecided (issue open as of 9 Dec 2026).

## 3. What share of connections fail without TURN, and what do people do?

### Takeaway
The best public measurements put relay-needed connections at roughly 15-25% overall (Trystero's docs say 10-15%), worse on cellular/CGNAT and corporate networks; the only large WebRTC measurement is from 2015-16. In a mesh the failure compounds per pair. People either add TURN (Cloudflare, Metered, coturn) or abandon P2P for a WebSocket relay on 443.

### Cited Findings
- [maintainer estimate, unsourced] "roughly 10-15% of real-world internet connections" block direct hole-punching (corporate firewalls, dorms, carrier-grade NAT, some VPNs); direct STUN succeeds for "~85-90% of connections" — [docs/troubleshooting.md](https://raw.githubusercontent.com/dmotz/trystero/main/docs/troubleshooting.md)
- [measured, dated 2015-16] callstats.io: ~22% of sessions needed a TURN relay; ~12% never set up. Large sample ("billions of minutes"), conferencing population. Note the denominator is reported inconsistently across write-ups (of all conferences vs. of failed calls) — [summary table](https://sover-docs.pages.dev/annex-webrtc-p2p-direct-connection-rates-mobile-home-nat); [nojitter](https://www.nojitter.com/know-where-turn-when-deploying-webrtc)
- [measured, Oct 2025, not WebRTC] Large hole-punching study (libp2p-style): ~70% +/- 7.1% success over 4.4M attempts, 85k networks, 167 countries — cited in [sover-docs annex](https://sover-docs.pages.dev/annex-webrtc-p2p-direct-connection-rates-mobile-home-nat) (original arXiv paper not opened by me)
- [measured, small, 2021] 77 of 90 home-to-home links (85.6%) established, 10 nodes in Japan — same [annex](https://sover-docs.pages.dev/annex-webrtc-p2p-direct-connection-rates-mobile-home-nat)
- [vendor, undated] Twilio: ~85% direct with STUN only; no methodology — same [annex](https://sover-docs.pages.dev/annex-webrtc-p2p-direct-connection-rates-mobile-home-nat)
- [anecdote, 2018] discuss-webrtc: large vendors report ~20% TURN traffic, sometimes >30% — [discuss-webrtc](https://groups.google.com/g/discuss-webrtc/c/5d_EJwM6iJM)
- [measured context] Carrier-grade NAT present on >90% of cellular ASes (IMC 2016) — cited in the [annex](https://sover-docs.pages.dev/annex-webrtc-p2p-direct-connection-rates-mobile-home-nat)
- [anecdote, outlier] ~60% of two-peer Trystero rooms failed in one production app (cause undetermined) — [Issue #118](https://github.com/dmotz/trystero/issues/118)
- What people do:
  - [maintainer] Pass `turnConfig`; hosted options named are Cloudflare Realtime TURN and Metered Open Relay; self-hosted coturn, eturnal, Pion TURN, Violet. Do not ship long-lived TURN credentials in frontend code; mint short-lived ones from a serverless function. Setting `iceTransportPolicy: 'relay'` alone does not add a TURN server — [docs/troubleshooting.md](https://raw.githubusercontent.com/dmotz/trystero/main/docs/troubleshooting.md); [Issue #118](https://github.com/dmotz/trystero/issues/118)
  - [anecdote, Oct 2026] wmaps: `GET /ice` on a Cloudflare Worker returns Cloudflare STUN + short-lived Cloudflare TURN credentials — [wmaps PR #9](https://github.com/ayahohner/wmaps/pull/9)
  - [anecdote, Nov 2026] Others drop WebRTC entirely for one WebSocket on port 443 "so it works on cellular and locked-down networks" — [chaotic-games README](https://github.com/DragonKyro/chaotic-games)

### Inferences
- Minting TURN credentials requires a server-side function, so "no server" is already lost once you want >85-90% reachability.
- Compounding: if each pair fails independently with probability p, a full mesh of n players has n(n-1)/2 pairs; at p = 0.15, a 4-player room has only about 0.85^6 = 38% chance that every pair connects directly (8 players: ~1%). Independence is a simplification (failures cluster on particular bad-NAT players), but it matches the "from 3 players on it got very bad" report. Host-star topology cuts the pair count to n-1.

### Gaps
- No recent (2023-2026) large-scale published measurement of TURN share for consumer WebRTC data-channel apps or games was found. The 10-15% in Trystero's docs has no cited source.
- Cloudflare TURN pricing/free allowance not verified here.

## 4. What do developers report switching to, and why?

### Takeaway
First-hand migrations found (all Oct-Nov 2026, all small hobby/browser-game projects) went to a Cloudflare Durable Object WebSocket room relay or Firebase Realtime Database, citing NAT failures on phones/strict networks, slow joins and mesh degradation. One project kept WebRTC but replaced Trystero's public-relay signaling with its own Durable Object plus Cloudflare TURN. No HN commenter reported leaving Trystero; sentiment there is mostly positive for hobby use.

### Cited Findings
- [first-hand, 9 Nov 2026] malte9799/games: "The WebRTC mesh over public Nostr relays was unreliable"; NAT'd players without TURN often failed; bad from 3 players. Replaced with a Cloudflare Worker + one Durable Object per room code that assigns IDs, reports join/leave and forwards messages (broadcast or targeted), max 8 connections; same game-facing message API kept. Join ~1.5 s vs 8-10 s — [PR #13](https://github.com/malte9799/games/pull/13)
- [first-hand, 18 Nov 2026] DragonKyro/chaotic-games (card games): Firebase Realtime Database rooms "replaced peer-to-peer WebRTC (Trystero), which never connected reliably on strict NATs and phones." Tradeoffs accepted: state fully replicated so a player can inspect deck order in devtools (friends-only assumption), "no anti-cheat" is a stated non-goal — [README](https://github.com/DragonKyro/chaotic-games)
- [first-hand, 7 Oct 2026] ayahohner/wmaps (collaborative maps, Yjs): the original breakage was that "every y-webrtc signaling server is gone." First attempt used Trystero over public Nostr relays; final design keeps a native WebRTC full mesh for edits/cursors but signals through a Cloudflare Durable Object (which also persists the doc to SQLite and "never forwards edits"), with Cloudflare TURN credentials. The PR does not state why Trystero was dropped — [PR #9](https://github.com/ayahohner/wmaps/pull/9)
- [first-hand design note, 2026] swarm-game planned Trystero/Nostr but deliberately kept the transport swappable (ws-relay, Durable Object) behind a Lobby interface — [Issue #162](https://github.com/fourthcontact/swarm-game/issues/162) (search-snippet level only)
- [first-hand design note, 2026] Operation-REBIRTH planned Trystero multiplayer "with mandatory local fallback"; a Dec 2026 HN poster shipped Trystero P2P "with an AI fallback" — i.e. builders treat connection failure as expected — [Operation-REBIRTH #1](https://github.com/kobrabro12/Operation-REBIRTH/issues/1); [HN 50828560](https://news.ycombinator.com/item?id=50828560)
- [first-hand, staying, 28 Nov (2026 presumed)] flirtworks shipped an 8-player game on Trystero+Nostr from a single static `index.html`; lists as known problems: clients self-report hits so "cheating is easy", no TURN so strict networks fail, IPs visible to lobby members — [dev.to](https://dev.to/flirtworks/we-made-a-multiplayer-browser-game-with-no-game-server-p5a)
- [maintainer, Aug 2025] vs PeerJS: PeerJS relies on one central signaling server, Trystero uses several in parallel — [HN 45066072](https://news.ycombinator.com/item?id=45066072). In 2024 a contributor rejected PeerJS as an internal replacement because it is ~10x the size of simple-peer-light — [Issue #61](https://github.com/dmotz/trystero/issues/61)
- [anecdote] Long-running positive users: Chitchatter and Farmhand (jckahn), GenosDB, BomberPengu revival — [HN 45062286](https://news.ycombinator.com/item?id=45062286), [HN 44762973](https://news.ycombinator.com/item?id=44762973), [HN 40653709](https://news.ycombinator.com/item?id=40653709)
- [secondary, single source] Hosted PartyKit (`*.partykit.dev`) is reported shut down on 23 Oct 2026; replacement is PartyServer, "a thin layer over Durable Objects: one object per room, in your own account", `partysocket` client still usable — [kimdontdoit.com](https://www.kimdontdoit.com/articles/partykit-is-dead-long-live-partyserver). No official Cloudflare announcement was located; verify before citing as fact. (Cloudflare acquired PartyKit in Apr 2024 — [HN thread](https://news.ycombinator.com/item?id=39948582).)

### Inferences
- The observed migration pattern is not "Trystero to another P2P library" but "P2P to a tiny relay": Durable Object room (most common), Firebase RTDB (when the dev already has it). PeerJS did not appear as a destination in any 2025-2026 account I found.
- Several of these repos' PRs are AI-agent-authored (explicitly so for malte9799), which may bias toward the Cloudflare DO pattern; treat counts as weak evidence, the stated failure reasons as the useful part.

### Gaps
- Reddit (r/webdev, r/gamedev, r/WebRTC, r/javascript), Lobsters and game-jam postmortems were not searched successfully within budget; no first-hand Reddit accounts are included.
- No migration report from a large/commercial Trystero deployment was found.
- No account of someone leaving Trystero for PeerJS, Colyseus, Liveblocks, Supabase Realtime, or Iroh was found.

## 5. Browser games: P2P mesh vs host-authoritative P2P vs cheap WebSocket relay

### Takeaway
Practitioner evidence favours a cheap WebSocket room relay (Cloudflare Durable Objects / PartyServer) as the default for small browser games: one outbound TCP/443 connection always works, joins are ~1-2 s, and cost is near zero at hobby scale. P2P mesh is kept only when unreliable/unordered UDP latency or zero-infrastructure hosting is the priority, and then needs TURN plus an offline/AI fallback.

### Cited Findings
- **WebSocket relay (Durable Object per room)**
  - [first-hand] Reliability on phones/strict NATs and join time 8-10 s to ~1.5 s — [malte9799 PR #13](https://github.com/malte9799/games/pull/13); "One WebSocket on port 443, so it works on cellular and locked-down networks" — [chaotic-games](https://github.com/DragonKyro/chaotic-games)
  - [official pricing] Durable Objects are on the Workers Free plan (SQLite-backed only): 100,000 requests/day and 13,000 GB-s/day. Paid: 1M requests/month included then $0.15/M; 400,000 GB-s included then $12.50/M GB-s. Incoming WebSocket messages bill at 20:1 (100 messages = 5 requests); outgoing messages free; with the Hibernation API idle connected rooms incur no duration charge. Cloudflare's worked example: 100 objects x 100 hibernatable sockets, 100 msgs/min per object = ~$20.65/month — [Cloudflare DO pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/)
  - [secondary] Each room is a single-threaded object, which removes most concurrency problems; guides call WebSocket + authoritative server the 2026 default and WebRTC only when truly needed — [cinevva guide](https://app.cinevva.com/guides/multiplayer-browser-game); [kolbeypruitt.com](https://kolbeypruitt.com/blog/wealth-flow-realtime) (listicle-grade, low weight)
  - [secondary] WebSocket is reliable-ordered only (TCP head-of-line blocking); WebRTC data channels can be unreliable/unordered — [tech-insider](https://tech-insider.org/websocket-vs-webrtc-multiplayer-games-2026/) (low weight)
- **Full P2P mesh, no host**
  - [first-hand] flirtworks: design ties round transitions to round number so "There's no host to lose", but each client adjudicates its own hits so "cheating is easy"; no TURN; IP exposure to all lobby members — [dev.to](https://dev.to/flirtworks/we-made-a-multiplayer-browser-game-with-no-game-server-p5a)
  - [first-hand] Mesh degraded from 3 players — [malte9799 PR #13](https://github.com/malte9799/games/pull/13)
- **Host-authoritative P2P**
  - [secondary] Peer-host design: if the host leaves, the match ends unless host migration is implemented — [dinogame.gg](https://dinogame.gg/blog/webrtc-for-multiplayer-games/) (low weight)
  - [maintainer] Trystero 0.27 adds building blocks relevant here: room admins/roles/bans, synced shared room state, `maxUsers`, passive standby peers — [Releases](https://github.com/dmotz/trystero/releases)
- **Cheating under a dumb relay**
  - [first-hand] A relay or replicated DB that only forwards state does not prevent cheating: full state replication lets players read hidden info (deck order) in devtools — [chaotic-games](https://github.com/DragonKyro/chaotic-games)

### Inferences
- A forwarding-only Durable Object gives the connectivity and join-time win but the same trust model as P2P; anti-cheat/hidden information requires moving rules into the DO (server-authoritative), which the DO model permits incrementally without changing transport. That upgrade path does not exist for pure P2P.
- A relay also hides player IPs from each other, removing the IP-disclosure issue flirtworks had to warn about.
- Cost at hobby scale: a 4-player room sending 20 inputs/s each is 80 incoming msgs/s = 4 billed requests/s; the free 100k requests/day covers roughly 7 room-hours/day of that traffic, and paid is ~$0.15 per further ~70 room-hours of requests (duration extra while the object is awake, since an actively messaging room does not hibernate). Derived from the pricing above, not measured.
- Latency: a relay adds one edge hop and TCP head-of-line blocking; acceptable for turn-based/casual/co-op, a real cost for twitch action where unreliable datagrams matter (see WebTransport below as the server-based fix).
- Host-authoritative P2P reduces mesh pairs to n-1 and gives one arbiter, but the host can cheat, host NAT quality gates everyone, and migration must be hand-built.

### Gaps
- No first-hand postmortem was found that implemented host migration in a browser P2P game, nor one quantifying relay vs P2P latency in a browser game.
- Cheating/host-trust tradeoff statements beyond the two first-hand projects are general knowledge, not sourced practitioner reports.
- PartyKit-specific practitioner reports from 2026 were not found beyond the shutdown post.

## 6. Emerging browser transports that avoid running a server

### Takeaway
None removes the need for some always-on infrastructure for browser-to-browser play. WebTransport became cross-browser in March 2026 but is client-server only; Iroh in the browser is relay-only (no hole punching); libp2p WebRTC-direct lets a browser dial a server without signaling but browsers cannot be dialled; Trystero's own maintainer could not get libp2p/Waku working reliably in browsers. Nostr-relay signaling (i.e. Trystero) remains the only widely used truly zero-server option, with the sustainability problems above.

### Cited Findings
- **WebTransport**: shipped in Safari 26.4 (released 24 Mar 2026; requires iOS/macOS 26.4), making it Baseline across major browsers — [caniuse](https://caniuse.com/mdn-api_webtransport); [Safari 26.4 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-26_4-release-notes.md); [webrtc.ventures, Apr 2026](https://webrtc.ventures/2026/04/webtransport-is-now-baseline-what-it-means-for-real-time-media/). [secondary] Chrome and Safari still send the legacy `webtransport` protocol token, so servers strictly enforcing draft-15's `webtransport-h3` reject current browsers — same webrtc.ventures post. It is client-to-server (HTTP/3) only; it gives unreliable datagrams to a server, not P2P.
- **Iroh**: [secondary, consistent across several project threads] browser/WASM endpoints cannot send raw UDP so cannot hole-punch; all traffic goes via an iroh relay over WebSocket ("relay-only"), end-to-end encrypted; no npm package for the browser build; iroh docs say "we can't provide you with the full magic of iroh just yet". Iroh reached 1.0.0 on 15 Jun 2026 per a secondary card; n0 runs public relays — [FastTrackStudios/drive #184](https://github.com/FastTrackStudios/drive/issues/184); [ghostly PR #225](https://github.com/MiguelMedeiros/ghostly/pull/225); [Niach/exponential PR #1343](https://github.com/Niach/exponential/pull/1343); [hivebook](https://hivebook.wiki/wiki/iroh-v1-0-0-rc-0-rust-quic-peer-to-peer-networking-library-noq-quic-fork-qnt-nat-traversal-quic-multipath-custom-transports-tor-nym-ble-pluggable-crypto-backends-4-public-n0-relays-and-what-changed-v0-94-v1-0-0-rc-0). Official iroh docs were not opened by me.
- **libp2p WebRTC-direct**: signaling is removed for browser-to-server: the server's certificate fingerprint is in the multiaddr; but "Browsers cannot listen on WebRTC Direct addresses since they cannot open ports". Browser-to-browser libp2p WebRTC still needs a circuit-relay node for the SDP exchange — [libp2p blog](https://blog.libp2p.io/libp2p-webrtc-browser-to-server); [libp2p WebRTC guide](https://docs.libp2p.io/guides/getting-started/webrtc). The npm page still describes parts of browser-to-server as in progress (status unclear) — [@libp2p/webrtc](https://npmjs.com/package/@libp2p/webrtc)
- **Waku/libp2p in practice**: [maintainer, May 2026] Waku "rarely works" in the browser; dmotz had not got libp2p working in the browser; a user's LLM-assisted attempts at IPFS-based browser strategies also failed — [Issue #175](https://github.com/dmotz/trystero/issues/175)
- **Nostr-based signaling**: works with zero setup today via Trystero (5 relays in parallel, ephemeral events), but subject to relay operators' rate limits and goodwill — [docs/signaling.md](https://raw.githubusercontent.com/dmotz/trystero/main/docs/signaling.md); [Issue #217](https://github.com/dmotz/trystero/issues/217). A proposed "Peer Assisted Signalling" feature (#161) was closed Nov 2026 — [issue list](https://github.com/dmotz/trystero/issues?q=is%3Aissue+safari+OR+firefox+OR+ios+OR+tracker+OR+relay+OR+mqtt+OR+ipfs) (content not read; may relate to `scale()`).

### Inferences
- For a browser game wanting UDP-like semantics, WebTransport datagrams to a server are now viable on all major browsers (from Safari 26.4), but Cloudflare Durable Objects speak WebSocket, so WebTransport implies running/renting a QUIC-capable server; I did not verify Workers/DO WebTransport support.
- Iroh-in-browser is functionally "a WebSocket relay someone else runs" plus E2E encryption; attractive if n0's public relays suffice, but latency equals relay latency and rate limits/terms of the public relays were not checked.

### Gaps
- No reports of shipped browser games on Iroh WASM or js-libp2p were found.
- Official iroh browser documentation, n0 public-relay usage limits, and current js-libp2p WebRTC-direct status were not verified from primary sources.
- Cloudflare Workers/Durable Objects support for WebTransport: not researched.
- An evbogue.com post ("What If iroh Is the Network I Bring?") by a long-time Trystero user appeared in search but returned 404; its content is unverified.
