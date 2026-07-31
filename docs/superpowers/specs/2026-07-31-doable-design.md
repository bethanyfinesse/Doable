# Doable — Design Spec

**Date:** 2026-07-31
**Status:** Approved for implementation planning
**Target:** Expo Go demo app for a company-wide hackathon

---

## 1. What Doable is

Doable helps people volunteer with whatever time they have, alone or with friends. A
user tells the app how much time they have, what they are good at, and what they care
about; Doable returns three concrete opportunities they can accept immediately. Groups
("Crews") get the same matching plus a vote to pick together.

Two mascots carry the two core values:

- **Dooey** (orange) — *the Time Hero.* Answers "when can I help?" Energetic,
  encouraging, action-oriented. Speaks on solo and time-selection surfaces.
- **Belle** (purple) — *the Crew Captain.* Answers "who can I help with?" Warm,
  welcoming, community-driven. Speaks on crew and social surfaces.

> **Naming decision.** The brand sheet labels the purple mascot "Abby"; the persona
> document calls her "Belle." **Belle is canonical.** "Abby" is treated as a stale
> draft label and appears nowhere in code, copy, or asset names.

### Voice of the Customer → feature mapping

Every feature traces to a stated customer problem. This table is the spec's north star;
if a proposed feature maps to no row, it is out of scope.

| Customer said | Doable answers with |
|---|---|
| "I want to help, but I don't know where I'm needed." | Top 3 matches — no browsing, no search |
| "I don't always have money to donate, but I'd gladly volunteer." | Time is the only currency in the product; no donation flow |
| "I have skills that could help nonprofits, I just don't know who needs them." | Skill selection feeding the matching score |
| "I'd love to volunteer with my family or friends." | Crew creation, invite links, crew matching |
| "I only have a few hours each month." | Time slider as the primary input: 15 min → half day |
| "I care about mentoring kids, but I don't know which organizations need mentors." | Cause selection; seeded catalog covers mentoring/tutoring |
| "I wish volunteering were as easy to discover as making a donation." | Home is the fast path — open app, one tap to matches |
| "I don't know if my skills are valuable enough to make a difference." | "Just time" is a first-class skill; `'anyone'` opportunities always score above zero |

---

## 2. Hard constraints

**Expo Go on SDK 57 is a requirement, not a preference.** SDK 57 pairs with React
Native 0.86 and React 19.2.3, and requires Node 22.13+.

Verified against `https://docs.expo.dev/versions/v57.0.0/`:

| Capability the flow needs | Module | Expo Go status | Consequence |
|---|---|---|---|
| Connect calendar, add event, crew calendar hold | `expo-calendar` | **Unavailable.** Docs: *"currently unsupported in Expo Go and Snack. To use it, create a development build."* | Calendar is simulated in-app. Forced, not chosen. |
| Crew poll notification | `expo-notifications` | Local notifications available. Remote push works on iOS; unavailable on Android since SDK 53. | **Local notifications only.** No push. |
| Invite contacts | `expo-contacts` | Included in Expo Go | Available but unused — invites are mocked |
| Apple login | `expo-apple-authentication` | Included in Expo Go (iOS) | Available but unused — auth is mocked |
| Local persistence | `@react-native-async-storage/async-storage` | Included in Expo Go | Used for all persistence |

### Decisions taken

| Decision | Choice | Rationale |
|---|---|---|
| Data layer | All local, mock/seeded. No backend. | Hackathon demo; nothing can fail mid-presentation |
| Architecture | Expo Router + Zustand | File-based routes make "one component per page" structural; deep linking is automatic, which the crew invite-link flow requires |
| Mascot assets | Style A only (7 flat-sticker files) | Matches the mockups and brand sheet; mixed art styles read as unfinished |
| Display font | Nunito (ExtraBold/Black) via `@expo-google-fonts` | Closest free match to the headline face — double-story `a`, geometric heft. Alternate: Plus Jakarta Sans ExtraBold. Lives in one theme constant, so switching is a one-line change after seeing it on device. |
| Native depth | Simulated calendar + **real** local notifications | Calendar is forced; the lock-screen notification is a genuine demo beat that works in Expo Go on both platforms |
| Crew votes | Simulated, streaming in live, with a fixed outcome | Audience watches the mechanic work; a random winner means rehearsing an unpredictable demo |
| Unmocked onboarding screens | Designed from the existing system | Reuses primitives built for mocked screens, so consistency is guaranteed |

---

## 3. Architecture

Expo Router file-based routing, Zustand for state, AsyncStorage for persistence,
matching as a pure function outside the store layer. TypeScript strict mode, `@/` path
alias to `src/`.

```
app/                      route files — one page per file
src/
  theme/tokens.ts         colors, spacing, radii, type scale
  components/ui/          design-system primitives
  components/mascot/      Mascot component + pose registry
  domain/types.ts         plain TS types, no classes
  domain/matching.ts      pure ranking function
  domain/pollSimulation.ts fixed vote script + timing
  store/                  three Zustand stores
  content/voice.ts        Dooey and Belle copy, keyed by moment
  data/                   seeded catalog, orgs, crew members
assets/mascots/           7 trimmed, semantically named PNGs
assets/fonts/             Nunito weights
scripts/prep-assets.mjs   trim + rename source art
```

**Why the layers split this way.** `domain/` has no React imports and no store
imports, so matching and the poll script are testable as plain functions. `store/`
depends on `domain/` types but never calls matching. Screens call matching directly
with values read from stores. This keeps the one piece of real logic — ranking —
free of framework entanglement.

---

## 4. Route map

38 route files. Each page is its own component; the file system enforces it.

**Routes live in `src/app/`,** matching the existing scaffold — not the repository root.
Paths below are relative to `src/`.

```
src/app/
  _layout.tsx              root stack · font load · store hydration · splash gate
  index.tsx                redirect gate → onboarding or home

  (onboarding)/_layout.tsx        stack + step progress
    welcome.tsx            1   "Do good in the time you have"
    sign-up.tsx            2   name · email/phone · Google/Apple (mocked)
    skills.tsx             3   "What are you best at?"
    causes.tsx             4   "What do you care about?"
    crew-choice.tsx        5   Just me · Start a crew · Join a crew
    crew-create.tsx        6a  crew name · invite · share link
    crew-join.tsx          6b  enter code or link
    connect-calendar.tsx   7   optional, disconnectable

  (tabs)/_layout.tsx             5 slots · center pink + FAB
    home.tsx               8   Just Me / My Crew toggle
    impact.tsx                 My Impact
    crew.tsx                   My Crew hub
    profile.tsx            15  Profile / Impact

  solo/when.tsx            9A      solo/matches.tsx      10A
  solo/task/[id].tsx       11A     solo/confirm.tsx      12A
  solo/confirmed.tsx       13A

  crew/when.tsx            9B      crew/matches.tsx      10B
  crew/poll-sent.tsx       11B     crew/voting.tsx       12B
  crew/winner.tsx          13B     crew/confirmed.tsx    14B

  settings/_layout.tsx           stack
  settings/index.tsx       16
  settings/skills.tsx  causes.tsx  crews.tsx  calendar.tsx
  settings/availability.tsx  notifications.tsx  account.tsx

  agenda.tsx                   in-app calendar ("View in calendar")
  join/[code].tsx              deep-link target for crew invites
```

`join/[code].tsx` is what makes Belle's invite links real — Expo Router deep-links
every route automatically (*"Every screen in your app is automatically deep
linkable"*), so no hand-written linking config is needed.

### Home is the fast path

The source flow document reads `HOME → SELECT TIME AMOUNT → WHEN DO YOU WANT TO HELP?
→ TOP 3`, but the Home mockup (screen 8) already contains the timing chips and a
"Show matches" button — so screen 9A duplicates controls Home has inline.

**Resolution:** Home's inline chips set both time and timing, and "Show matches" goes
straight to Top 3 — one tap from app-open to matches, which is the "as easy as making
a donation" promise. The destination follows the Just Me / My Crew toggle: `solo/matches`
when Just Me is active, `crew/matches` when My Crew is. Screen 9A survives as the
deliberate path: it is what the center **+** FAB opens, and where a user lands if they
arrive with no preferences set. Both screens ship; neither is redundant.

---

## 5. Design system

### Tokens (`src/theme/tokens.ts`)

Values are read from the mockup screenshots and are approximate. They are consolidated
in one file so correcting them against Figma is a single edit.

| Token | Value | Used for |
|---|---|---|
| `canvas` | `#F8F3E7` | every screen background |
| `ink` | `#1A1A1A` | all text, all 1.5px outlines |
| `dooey` | `#E9652B` | orange — Dooey, active time chip |
| `belle` | `#AC8DE2` | purple — Belle, lavender surfaces |
| `action` | `#EF97B8` | pink pill CTAs, primary card fill |
| `grow` | `#C6DCB0` | green cards, success states |
| `deep` | `#2C6B3E` | welcome footer band, confirmation check |
| `sun` | `#F7E9A8` | yellow highlight, custom chip |

Radii `12 / 18 / 999`. Spacing on a 4pt scale. Type scale `12 / 14 / 16 / 20 / 28 / 36`,
display leading `1.05`.

### Primitives (`src/components/ui/`)

Eight recurring devices in the mockups, each one component:

- **`HighlightHeadline`** — the marker-block treatment behind single words ("Do good in
  the **time** you have", "What are you **best** at?"). Takes a string with delimited
  spans plus a color: `<HighlightHeadline>Do good in the {time} you have</HighlightHeadline>`.
  This single component carries most of the brand personality.
- **`Card`** — outlined pastel surface, radius 18, 1.5px `ink` border
- **`Chip`** / **`ChipGroup`** — pill, icon + label; selected renders filled with a ✓
- **`PillButton`** — pink, black text, circled right arrow
- **`SegmentedToggle`** — Just Me / My Crew
- **`OptionRow`** — the radio rows on screens 9A and 9B
- **`OpportunityCard`** — reused across seven screens (10A, 11A, 12A, 13A, 10B, 13B, 14B)
- **`VoteBar`**, **`StatTile`**, **`SettingsRow`**, **`Sticker`**

`Sticker` draws the sparkles, hearts, flags, and confetti as inline SVG rather than
imported files — they are simple shapes, and it keeps the asset list to mascots only.

---

## 6. Mascot system

One component reads from a pose registry:

```tsx
<Mascot character="dooey" pose="wave" size={140} />
```

Missing or renamed files fall back to a colored blob placeholder — never a red screen
over an asset-path typo. "Peek" placements (mascot half-hidden behind a card edge) need
no separate crops; the full asset is positioned inside an `overflow: hidden` container.

### Asset manifest

Source: `/Users/deshawntaylor/Documents/Hackathon-Dooey` — 18 files, 14 unique, all
480×720 RGBA. 17 of 18 have fully transparent backgrounds and composite directly onto
the cream canvas with no keying.

`scripts/prep-assets.mjs` trims each to its content bounding box and renames it. The
untrimmed 480×720 frames carry large transparent margins that make precise placement
impossible.

**Style A — the 7 files in scope:**

| Source file | Renamed to | Pose | Primary placement |
|---|---|---|---|
| `…12_48_43_pm_720.png` | `dooey-wave.png` | Dooey waving | Home hero, corner peeks |
| `…12_49_01_pm_720.png` | `dooey-flag.png` | Dooey with heart flag | 13A Confirmation, 13B Winner |
| `…12_49_12_pm_720.png` | `dooey-tagline.png` | Dooey + "Small time. Big impact." starburst | 1 Welcome |
| `…12_49_37_pm_720.png` | `belle-sign.png` | Belle + "Everyone can help ♥" sign | 1 Welcome, 12B Crew Voting |
| `…12_48_03_pm_720.png` | `together-wave.png` | Dooey + Belle waving | 11B Poll Sent, 14B Crew Confirmation |
| `…12_54_25_pm__7__720.png` | `together-flag.png` | Dooey + Belle with flag | 13B Winner celebration |
| `…12_54_23_pm__1__720-1.png` | `dooey-wave-alt.png` | Dooey waving, shading variant | Profile, Settings |
| `ChatGPT Image Jul 31, 2026, 01_26_56 PM.png` | `doable-wordmark.png` | DOABLE lockup | Every screen header, Welcome |

`dooey-tagline.png` and `belle-sign.png` are the exact assets already composited into
the Welcome mockup, so screen 1 will match the design pixel for pixel.

**Excluded and why.** Four soft-gradient Belle renders (`12_49_24`, `12_49_51`,
`12_54_25__4__`, `12_54_25__6__`) use a body gradient, thinner smile, and cast shadow
that read as a different art style. Three outlined-illustrative files — Dooey with a
stopwatch (`12_54_23__2__`), Dooey running past a clock (`12_54_25__3__`), and Belle
ringed by three small blobs (`12_54_25__5__`) — are the strongest persona storytellers
in the whole set but carry dark strokes the mockups do not use. **Style consistency was
chosen over storytelling.** If Style A versions of the stopwatch and Belle-with-crew
concepts are generated later, they drop into the registry with no code change.

### Wordmark

Source is 1536×1024 with the mark occupying a 994×186 bounding box — **aspect ratio
5.34:1**, which the `Wordmark` component hard-codes so it can be sized by width alone.

Two properties matter. First, the **"A" contains a smiling face** knocked out as
transparent cutouts — eyes and a grin. Setting the wordmark as rendered type instead of
this image would silently drop that detail, so the header must use the asset.

Second, every opaque pixel is pure `#000000` over transparency, making the file a clean
alpha mask. React Native's `Image` `tintColor` can therefore recolor it to any brand
value from this single file, covering dark-background and accent treatments with no
additional export. Default usage is untinted black on `canvas`, matching every
appearance in the mockups.

### Voice

`src/content/voice.ts` keys copy by the five moments the brand sheet already names:
**onboarding, empty states, progress & reminders, celebrations, encouragement.**

Dooey speaks to time on solo surfaces ("Got 15 minutes? Let's make them count"). Belle
speaks to people on crew surfaces ("Kindness is better together"). Both appear together
on celebration screens, as the mockups draw them. Centralizing copy keeps the two voices
from drifting screen by screen.

---

## 7. Domain model

Plain TypeScript in `src/domain/types.ts`. No classes.

```ts
type SkillId =
  | 'tutoring' | 'organizing' | 'design' | 'tech' | 'driving' | 'cooking'
  | 'cleanup'  | 'listening'  | 'hands-on' | 'encouragement' | 'just-time'

type CauseId =
  | 'kids' | 'hunger' | 'seniors' | 'animals' | 'environment'
  | 'community' | 'faith' | 'mental-health' | 'education'

type TimeBucket = 15 | 30 | 60 | 240        // minutes; 240 = half day

// The "Custom …" chip yields an arbitrary duration, so selection is a union
// rather than a bare bucket. Matching only ever reads `.minutes`.
type TimeSelection =
  | { kind: 'preset'; minutes: TimeBucket }
  | { kind: 'custom'; minutes: number }

type SoloTiming = 'now' | 'today' | 'this-week' | 'custom'
type CrewTiming = 'this-week' | 'next-week' | 'next-month' | 'custom'

interface Opportunity {
  id: string
  title: string
  orgId: string
  durationMinutes: number
  skill: SkillId | 'anyone'              // 'anyone' renders the "Anyone Can" tag
  causes: CauseId[]
  location: { mode: 'in-person' | 'remote'; address?: string; city?: string }
  startsAt: string                       // ISO
  capacity: { min: number; max: number }
  crewFriendly: boolean
  description: string
  whoItHelps: string
  instructions: string
  iconKey: string                         // bag | book | plant | box | …
}
```

Plus `Organization`, `UserProfile` (name, contact, `skills[]`, `causes[]`,
`availability`, `calendarConnected`, `onboardingComplete`), `CrewMember`, `Crew` (with
`code` and `members[]`), `Booking`, and `Poll` (`optionIds`, `votes`, `closesAt`,
`status`).

### Seeded catalog

~28 opportunities across 10 organizations, covering all eleven skills plus `'anyone'`,
every cause, durations from 15 minutes to half-day, and both remote and in-person.

The six opportunities named in the mockups are seeded verbatim so the running app
matches the designs card for card: **Pack food bags** / City Harvest, **Tutor a
student** / Bright Futures, **Sort donations** / Neighbor Up, **Beach Cleanup** /
Coastal Guardians, **Community Garden Day** / Green Thumb Project, **Food Bank Shift** /
Local Food Hub.

---

## 8. Matching

One pure function in `src/domain/matching.ts`:

```ts
function rankOpportunities(catalog: Opportunity[], criteria: MatchCriteria): Scored[]
```

Hard-filters on time fit (`durationMinutes` ≤ selected bucket) and date window, then
scores on:

1. **Skill overlap** — opportunity `skill` is in the user's `skills[]`
2. **Cause overlap** — weighted per matching cause
3. **Duration snugness** — filling the slot scores above leaving most of it unused

Opportunities tagged `'anyone'` carry a **baseline score that never reaches zero.** This
is the mechanism answering *"I don't know if my skills are valuable enough to make a
difference"* — a user who selects only "Just time" still receives three real matches.

Crew mode adds `capacity.max >= crew.size` and `crewFriendly` filters, and scores
against the union of members' skills and causes.

**No randomness anywhere in matching.** Identical inputs always produce identical
output, which makes it exhaustively unit-testable and means nothing surprises the
presenter. Rank 1 receives the `⭐ Best match` badge. "View more matches" returns
ranks 4–9.

---

## 9. Crew poll simulation

The demo's centerpiece, in `src/domain/pollSimulation.ts` plus a `usePollSimulation`
hook.

1. "Send crew poll" creates the `Poll` with the three ranked options
2. A **real local notification** fires ("Your crew is voting — cast your vote")
3. Navigate to `crew/voting.tsx`; the user casts their vote
4. The hook plays the other five members' votes on staggered ~1.2s intervals, with
   Reanimated bars filling and the count climbing to 6 of 6
5. An 800ms beat, then auto-navigate to `crew/winner.tsx`
6. Tapping anywhere skips immediately to the final state

**The vote script is fixed, not random** — it always lands Pack food bags at 4 of 6,
exactly as the mockup shows. A random winner would mean rehearsing a demo whose outcome
cannot be predicted.

Timers are cleared on unmount, so navigating away mid-vote cannot fire a callback into
an unmounted screen.

---

## 10. Persistence and demo safety

Three Zustand stores under `src/store/` — `useProfileStore`, `useCrewStore`,
`useBookingStore` — each wrapped in `persist` writing to AsyncStorage, with
`partialize` keeping transient poll-animation state out of storage.

The root `_layout.tsx` holds the splash screen until **both** fonts and store
rehydration complete, then redirects. Without that gate, every warm start shows a
visible flash of the Welcome screen before jumping to Home.

**Reset demo** — available in Settings → Account and via a hidden long-press on the
wordmark — clears storage and returns to Welcome, so the full flow can be re-run
between judging rounds without reinstalling.

### Seeded impact history

The Profile mockup shows *"Jordan Lee · Member since May 2024 · 24.5 total hours ·
18 tasks completed."* That depicts a returning user, but someone who just completed
onboarding has done nothing.

**Decision:** seed that history — using the name the user actually entered, with the
stats and join date pre-populated. New bookings increment on top of the seeded totals.
This is mildly artificial and is the right call for a demo: an empty Impact screen is
weak, and the design clearly depicts a returning user.

---

## 11. Failure modes

| Failure | Handling |
|---|---|
| Font load fails or hangs | Timeout, fall back to system faces rather than blocking on splash forever |
| Corrupt / unreadable AsyncStorage | Catch, wipe the bad key, start clean at Welcome — never crash |
| Missing or renamed mascot file | `Mascot` renders the blob placeholder |
| Notification permission denied | Poll still simulates in-app; the notification is enhancement, not dependency |
| **Empty match results** | Real empty state with Belle and a "widen your time" action |
| Unknown crew code from a deep link | Friendly "we couldn't find that crew" screen |
| Back-navigation into a completed booking | Guard so `confirmed.tsx` cannot be re-entered with stale state |

The empty-result path is the genuinely likely one: 15 minutes + remote + a narrow cause
against a 28-item catalog can legitimately return nothing. The brand sheet already lists
empty states as a mascot moment, so the design anticipated it.

---

## 12. Testing

`jest-expo` plus React Native Testing Library. Coverage is concentrated where a silent
bug would wreck the demo, not spread evenly.

- **`matching.ts`** — heaviest coverage. Table-driven across every time bucket, skill
  and cause overlap, the `'anyone'` baseline never scoring zero, crew capacity
  filtering, deterministic ordering, and the empty-result path.
- **`pollSimulation`** — the fixed vote sequence yields the expected winner at 4 of 6;
  timers are cleared on unmount (fake timers).
- **Stores** — onboarding completion, booking creation incrementing impact totals,
  reset clearing everything.
- **Smoke renders** — `home.tsx` and `crew/voting.tsx` only.

Deliberately **not** tested: pixel layout and navigation choreography. Low return
against a hackathon clock.

---

## 13. Out of scope

Held back deliberately. Each would be a separate spec.

- Any backend, real authentication, or real user accounts
- Nonprofit-side experience (posting or managing opportunities) — Doable is
  volunteer-side only
- Real device calendar read/write — blocked by Expo Go on SDK 57
- Remote push notifications — unavailable in Expo Go on Android
- Real contact-list invites, despite `expo-contacts` being available
- Donations or payments of any kind — time is the only currency
- Badges, streaks, and gamification beyond the Profile stat tiles
- Search, browse, or filter UI — Top 3 is the product thesis
- Web or tablet layouts; phone portrait only
- Accessibility audit and localization

---

## 14. Open items

1. **Exact Figma color tokens** — the eight hexes above are read from screenshots.
   One-file correction when the real values are available.
2. **Font confirmation** — Nunito is the default; Plus Jakarta Sans ExtraBold is the
   documented alternate. Decide after seeing it rendered on a device. Note this affects
   body and headline type only; the wordmark is an image and is unaffected.

None block implementation.

---

## 15. Existing scaffold

The repository already contains a working Expo SDK 57 scaffold, and its versions match
this spec's targets exactly: `expo@57.0.9`, `react@19.2.3`, `react-native@0.86.2`,
`expo-router@57.0.9`, with `expo-router/entry` as `main`.

**Routes live in `src/app/`.** The `@/` alias maps to `src/`, and `@/assets/*` to
`assets/`.

Two `app.json` experiments are already enabled and both are kept:

- **`typedRoutes`** — route strings are type-checked, so an `href` typo is a compile
  error rather than a runtime 404. This materially de-risks a 37-route tree.
- **`reactCompiler`** — memoization is automatic. **Do not add `useMemo` or
  `useCallback`;** they are redundant here and add noise.

### Already installed

`expo-router`, `expo-font`, `expo-image`, `expo-linking`, `expo-splash-screen`,
`expo-status-bar`, `expo-system-ui`, `expo-constants`, `react-native-reanimated@4.5.1`,
`react-native-worklets@0.10.1`, `react-native-gesture-handler`,
`react-native-safe-area-context`, `react-native-screens`.

### To install

Runtime: `zustand`, `@react-native-async-storage/async-storage`, `expo-notifications`,
`@expo-google-fonts/nunito`, `react-native-svg`.

Dev: `jest`, `jest-expo`, `@testing-library/react-native`, `@types/jest`,
`react-test-renderer`.

Use **`npx expo install`**, not `npm install`, so resolved versions match the SDK.

### Unused but retained

`@expo/ui`, `expo-glass-effect`, `expo-symbols`, `expo-web-browser`, `expo-device`,
`react-dom`, `react-native-web`. Doable uses none of them, but `react-dom` and
`react-native-web` back the `web.output: "static"` config, and uninstalling packages to
save nothing risks breaking a working build on a hackathon clock. Left in place.

### Template files removed

Route `src/app/explore.tsx`; components `animated-icon*`, `app-tabs*`, `external-link`,
`hint-row`, `themed-text`, `themed-view`, `web-badge`, `ui/collapsible`;
`src/constants/theme.ts`; `src/hooks/use-color-scheme*`, `src/hooks/use-theme.ts`;
`src/global.css`; and template art `expo-logo`, `react-logo*`, `tutorial-web`,
`expo-badge*`, `logo-glow`, `tabIcons/`.

`assets/images/icon.png`, `splash-icon.png`, `favicon.png`, and the `android-icon-*`
set are referenced by `app.json` and are retained.

### app.json changes

`name` and `slug` → Doable. `scheme` → `doable`, so crew invites deep-link as
`doable://join/<CODE>`. Splash `backgroundColor` → `#F8F3E7` from the template's blue
`#208AEF`.

### Expo Go vs development build

`SETUP.md` documents `npm run ios` (`expo run:ios`), which produces a **development
build** — not Expo Go. Doable targets Expo Go, so the workflow is `npm start` and
scanning the QR code with the Expo Go app.

This distinction is the whole reason `expo-calendar` is excluded. A development build
would support it; that is recorded as the upgrade path if real calendar integration is
ever wanted, and is out of scope here.

The leftover `ios/` directory from a failed `xcodebuild` and the stale `.expo/` cache
are gitignored and regenerable via `npx expo prebuild`. Both are deleted to keep tooling
on the managed path.
