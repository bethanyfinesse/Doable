# Local Setup — React Native (Expo) + iOS Simulator

This guide gets you from a fresh Mac to running the **hackathon-404** app in the
iOS Simulator. It's written for teammates who have never set up React Native before.

> **Stack:** Expo SDK 57 · React Native 0.86 · React 19 · TypeScript · Expo Router
> (file-based navigation). No Xcode project files are checked in — Expo generates
> the native iOS app for you.

---

## TL;DR (if your machine is already set up)

```bash
git clone https://github.com/Givelify/hackathon-404.git
cd hackathon-404
npm install
npm run ios          # builds + launches the iOS Simulator
```

First run downloads and installs a dev build into the simulator, so give it a few
minutes. After that, edits hot-reload instantly.

If any command above fails, do the **one-time setup** below first.

---

## Prerequisites

| Tool | Why | Version we use |
|------|-----|----------------|
| **macOS** | iOS Simulator only runs on macOS | 15.x (Sequoia) |
| **Xcode** (full app) | Provides the iOS Simulator + build tools | Latest from App Store |
| **Homebrew** | Installs `watchman` | any recent |
| **Node.js** (via nvm) | Runs Metro + the Expo CLI | **v22.x LTS** |
| **Watchman** | Fast file watcher Metro relies on | latest |

> ⚠️ **The single most common blocker:** the iOS Simulator needs the **full Xcode
> app** from the Mac App Store, *not* just the "Command Line Tools." Installing this
> is a 12–16 GB download — **start it first** so it downloads while you do everything
> else.

---

## One-time machine setup

Do these once per machine. If a step is already done, skip it.

### 1. Install the full Xcode (do this first — it's the slow one)

1. Open the **App Store** → search **"Xcode"** → **Get / Install** (~12–16 GB).
2. When it finishes, **open Xcode once** and accept the license prompt so it can
   finish installing its components.
3. Point the command-line tools at the full Xcode and finish first-launch setup:

   ```bash
   sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
   sudo xcodebuild -runFirstLaunch
   sudo xcodebuild -license accept
   ```

4. Make sure an iOS simulator runtime is installed (Xcode usually installs one by
   default). If you have none, add one in Xcode:
   **Xcode → Settings → Components → iOS Simulator runtime → Get**.

5. Verify:

   ```bash
   xcodebuild -version              # should print Xcode <version>
   xcrun simctl list devices        # should list iPhone simulators
   ```

   If `xcodebuild` still complains about "Command Line Tools," re-run step 3.

### 2. Install Homebrew (if you don't have it)

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Check: `brew --version`

### 3. Install Node.js via nvm

We use **nvm** (Node Version Manager) so everyone runs the same Node version.

```bash
# install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# restart your terminal (or `source ~/.zshrc`), then:
nvm install 22
nvm alias default 22
node -v            # -> v22.x
npm -v
```

> Already have Node from somewhere else? Anything **v20+** works, but v22 LTS is what
> the team is on.

### 4. Install Watchman

```bash
brew install watchman
watchman --version
```

---

## Project setup

```bash
git clone https://github.com/Givelify/hackathon-404.git
cd hackathon-404
npm install          # installs all JS dependencies (~1–2 min)
```

That's it — there's no separate "native install" step. Expo handles the iOS build
when you run the app.

---

## Running the app on the iOS Simulator

From the project root:

```bash
npm run ios
```

What happens:
1. Metro (the JS bundler) starts.
2. Expo builds the native iOS app and boots the Simulator automatically.
3. The app installs and launches. **First build takes a few minutes**; later runs are fast.

### Alternative: start Metro, then choose a target

```bash
npm start
```

This opens the Expo dev server with an interactive menu. Press:

| Key | Action |
|-----|--------|
| `i` | open in **iOS Simulator** |
| `a` | open in **Android emulator** |
| `w` | open in a **web browser** |
| `r` | reload the app |
| `j` | open the debugger |
| `?` | show all commands |

### Pick a specific simulator device

```bash
# list available devices
xcrun simctl list devices

# open a particular one, e.g. iPhone 16 Pro
open -a Simulator
npm run ios -- --device "iPhone 16 Pro"
```

---

## Other ways to run (optional)

- **On your physical iPhone (no Xcode needed):** install **Expo Go** from the App
  Store, run `npm start`, and scan the QR code in the terminal with your camera.
  (Note: custom native modules may require a dev build rather than Expo Go.)
- **Web preview:** `npm run web`
- **Android:** `npm run android` (requires Android Studio + an emulator — not covered here).

---

## Project structure

```
hackathon-404/
├── src/
│   ├── app/                 # Screens & routes (Expo Router = file-based routing)
│   │   ├── _layout.tsx      # Root layout / navigation shell
│   │   ├── index.tsx        # Home screen  ("/")
│   │   └── explore.tsx      # Explore screen ("/explore")
│   ├── components/          # Reusable UI components
│   ├── constants/           # Theme + shared constants
│   └── hooks/               # Custom React hooks
├── assets/                  # Images, icons, fonts
├── app.json                 # Expo app config (name, icons, plugins)
├── package.json             # Dependencies + npm scripts
├── tsconfig.json            # TypeScript config
├── README.md                # Repo overview
├── CONTRIBUTING.md          # Branch & PR workflow — READ THIS before pushing
└── SETUP.md                 # (this file)
```

> **Routing tip:** to add a screen, create a new file under `src/app/`. The filename
> becomes the route. See the [Expo Router docs](https://docs.expo.dev/router/introduction/).

> The `/ios` and `/android` folders are **not** committed — they're generated on
> demand. If you ever need them locally, run `npx expo prebuild`.

---

## Common commands

| Command | What it does |
|---------|--------------|
| `npm install` | Install / update dependencies |
| `npm run ios` | Build + launch in the iOS Simulator |
| `npm start` | Start Metro with the interactive menu |
| `npm run web` | Run in a web browser |
| `npm run lint` | Lint the code |
| `npx expo install <pkg>` | Add a package at the version Expo expects (use this instead of plain `npm install <pkg>`) |
| `npx expo-doctor` | Diagnose common setup/dependency issues |
| `npx expo start -c` | Start with a cleared Metro cache (fixes weird bundling errors) |

---

## Troubleshooting

**`xcodebuild requires Xcode, but active developer directory is Command Line Tools`**
You installed only the CLI tools, not the full Xcode. Do step 1.3:
```bash
sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
```

**`command not found: node` / `npm`**
nvm isn't loaded in this shell. Restart the terminal, or run `source ~/.zshrc`.
Confirm with `node -v`.

**Simulator won't boot / "Unable to boot device"**
Open the **Simulator** app once manually (`open -a Simulator`), or reset it:
Simulator → **Device → Erase All Content and Settings**.

**Metro bundling errors after installing/removing packages**
Clear the cache and restart:
```bash
npx expo start -c
```

**Dependency version warnings**
Run `npx expo install --check` to align package versions with the current Expo SDK,
and `npx expo-doctor` for a full health check.

**Port 8081 already in use**
Another Metro is running. Kill it:
```bash
lsof -ti:8081 | xargs kill -9
```

**Still stuck?** Post in the team chat with the exact command you ran and the full
error output.

---

## Contributing

Before you push anything, read **[CONTRIBUTING.md](CONTRIBUTING.md)** — we use a
feature-branch + pull-request workflow and never commit directly to `main`.
