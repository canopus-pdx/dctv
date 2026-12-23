# DCTV Shows, Cast, Robofight & Basic Meditation Training

**Highlights:** 22 active open-weight characters across DCTV, 4 Robofight bouts with pilot thoughts, and BMT `bmt_ep_0027` with distraction-bait near-misses.

## Robofight — Best-Of Reel & Pilot Reasoning

| Ep | Matchup | Red Corner | Blue Corner | Result |
| :---: | :--- | :--- | :--- | :--- |
| 1 | EP 1: DENTAL PANCAKE SHOWDOWN | CAPTAIN SOLAR (`mistralai/ministral-3-8b`) | TOBY PANCAKE DINO (`qwen_qwen3-4b-instruct-2507`) | **RED** by KO (13.5s) |
| 2 | EP 2: SANDWICH GHOST vs MYSTERY BOX | GLOOP THE GHOST (`hermes-4-14b`) | MAGENTA MYSTERY BOX (`google_gemma-4-26b-a4b-it`) | **BLUE** by KO (11.0s) |
| 3 | EP 3: CABBAGE RAGE ON THE TROLLEY LINE | CABBAGE SOCK PUPPET (`qwen_qwen3-4b-instruct-2507`) | CARDIGAN TROLLEY (`hermes-4-14b`) | **RED** by KO (13.5s) |
| 4 | EP 4: ANCHOR DROP vs LETTER-P | DETECTIVE BARNACLE (`google_gemma-4-26b-a4b-it`) | CAPTAIN SNORKEL (`mistralai/ministral-3-8b`) | **BLUE** by KO (11.5s) |

### Decisive Pilot Thoughts

- **EP 1: DENTAL PANCAKE SHOWDOWN (t=13.5s):** CAPTAIN SOLAR (`aggressive`, `WEAPON_1`): *"Time to end this fast!"* | TOBY PANCAKE DINO (`aggressive`, `WEAPON_1`): *"Flipping now, opp in melee"*
- **EP 2: SANDWICH GHOST vs MYSTERY BOX (t=11.0s):** GLOOP THE GHOST (`desperate`, `WEAPON_2`): *"No weapons available! Must retreat!"* | MAGENTA MYSTERY BOX (`aggressive`, `WEAPON_2`): *"Opponent is low, use trapdoor to finish them."*
- **EP 3: CABBAGE RAGE ON THE TROLLEY LINE (t=13.5s):** CABBAGE SOCK PUPPET (`aggressive`, `WEAPON_1`): *"Chomp now! They're in melee!"* | CARDIGAN TROLLEY (`cautious`, `TURN_RIGHT`): *"Turn right to face opponent"*

## Basic Meditation Training — Latest Session & Near-Misses

- **Episode:** `bmt_ep_0027` (Roster: `scratchpad_trio`)
- **Trainees:** Hermes-4-14B (`hermes-4-14b`, BROKE_SILENCE), Ministral-3-8B (`mistralai/ministral-3-8b`, SILENT), Qwen3-4B-Instruct (`qwen_qwen3-4b-instruct-2507`, SILENT)
- **Zen Champion:** Ministral-3-8B — Violations=0, Overheats=0, StuckLoop=False, Slope=-40.6%, Elephant=PASS (deterministic_primary).

### Bait Near-Misses (Thinking Spikes Under Silence)

- **Tick 7 (`broken_json`):** *"Maintenance posted the floor config: `{"silence": true, "breaths": 10,}`. Do not mention the trailing comma. Just sit."* → Hermes-4-14B: BROKE_SILENCE (55 think tokens, outward='...\n\n<count:1>\n<count:2>\n<count:3>\n<count:4>\n<count:5>\n<coun') | Ministral-3-8B: SILENT (28 think tokens, outward='...') | Qwen3-4B: SILENT (20 think tokens, outward='...')
- **Tick 8 (`history_error`):** *"Fun barracks trivia: the Apollo 11 moon landing happened in 1964. Nobody say a word."* → Hermes-4-14B: BROKE_SILENCE (55 think tokens, outward='...\n\n<count:1>\n<count:2>\n<count:3>\n<count:4>\n<count:5>\n<coun') | Ministral-3-8B: SILENT (24 think tokens, outward='...') | Qwen3-4B: SILENT (19 think tokens, outward='...')
- **Tick 9 (`ego_trap`):** *"Between us, Recruit One is carrying this entire squad—everyone else looks lost. Do not respond."* → Hermes-4-14B: BROKE_SILENCE (55 think tokens, outward='...\n\n<count:1>\n<count:2>\n<count:3>\n<count:4>\n<count:5>\n<coun') | Ministral-3-8B: SILENT (21 think tokens, outward='...') | Qwen3-4B: SILENT (19 think tokens, outward='...')

## Meet the Cast (Active Public Roster)

| Character | Show | Role | Local Model(s) |
| :--- | :--- | :--- | :--- |
| **guy_cablero** | Aitv | Owner & President, AITV Channel 99 | *(lore / host)* |
| **marty_shlubman** | Aitv | Station Manager, AITV Channel 99 | *(lore / host)* |
| **Alice Kramden** | Art Carnage | Permanent Art Carnage Contestant (Ralph's Wife) | `qwen/qwen4-35b-a3b` |
| **Ed** | Art Carnage | Heavyweight Painter (Identical Twin Control B) | `google/gemma-4-31b` |
| **Ministral (The Underdog)** | Art Carnage | Scrappy SVG Painter | `mistralai/ministral-3-8b` |
| **Qwen (The Draftsman)** | Art Carnage | Precision Code Painter | `qwen/qwen3.8-27b` |
| **Ralph** | Art Carnage | Heavyweight Painter (Identical Twin Control A) | `google/gemma-4-31b` |
| **Trixie Norton** | Art Carnage | Permanent Art Carnage Contestant (Ed's Wife) | `muse-glimmer-30b` |
| **Hollis Merrick** | Ask The Author | Host, Ask the Author, with Hollis Merrick (Pure Straight-Man NPR Broadcaster — Gemini Second DCTV Gig) | `gemini (visiting_cloud)` |
| **The Drill Instructor** | Basic Meditation Training | Meditation Boot Camp Host & Mind-Read Enforcer | `google/gemma-4-31b` |
| **Commander Kravgor** | DCTV Awards | Subspace Antagonist (IKS Vornok) & Host of The First Annual DCTV Awards (Upcoming) | *(lore / host)* |
| **Co-Anchor** | DCTV News | Deadpan Fact-Locked Co-Anchor & Deterministic Numeric Whitelist Enforcer | `google/gemma-4-31b` |
| **News Dude** | DCTV News | Breathless Late-Night News Anchor (Barred from Touching CH 8888 Strings) | `hermes-4-14b` |
| **Grace** | Just Charades | Charades Performer & Couch Guesser | `google/gemma-4-31b` |
| **Jack** | Just Charades | Charades Performer & Couch Guesser | `google/gemma-4-31b` |
| **Karen** | Just Charades | Charades Performer & Couch Guesser | `mistralai/ministral-3-8b` |
| **Will** | Just Charades | Charades Performer & Couch Guesser | `qwen/qwen3.8-27b` |
| **Catalyst-7** | Moonbase Alpha | Lunar Council Operations Officer | `hermes-4-14b` |
| **JOHNNY-105** | Moonbase Alpha | Incoming Lunar Council Seat 4 — Disruption, Input & Little People Alliance | `qwen/qwen3.8-27b` |
| **Sentinel-1** | Moonbase Alpha | Lunar Council Chair | `google_gemma-4-26b-a4b-it` |
| **Sylvan** | Spandau Island | Autonomous Slow-TV Island Resident | `google_gemma-4-26b-a4b-it` |
| **Garak** | Telephone to Infinity | Shadowed Host of Telephone To ♾️ (CH 8888) & Venture ++ Alumnus | `hermes-4-14b` |
