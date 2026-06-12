# Code Quality & Maintainability Review
_Generated: 2026-06-12_

---

## Summary

| Category | Issues Found |
|---|---|
| Dead code / unused files | 10 |
| Duplicate logic | 5 |
| Overly complex implementations | 3 |
| Legacy / abandoned code | 5 |
| Bugs found during review | 4 |

---

## 1. Dead Code

### 1.1 `Backend/controllers/pokemonController.js` — Empty file
**Why unnecessary:** The file is 0 bytes. It is a placeholder that was never implemented.  
**Impact:** No functional impact, but misleads readers about a missing implementation.  
**Risk:** None.  
**Cleanup:** Delete the file.

---

### 1.2 `frontend/src/components/GameComponent.js` — Fully disconnected component
**Why unnecessary:** Never imported anywhere in the application. Calls `http://localhost:3001/game` which is a commented-out route (`//router.post('/game', createGame)` in `gameRoutes.js`).  
**Impact:** Dead file — no user ever reaches this component.  
**Risk:** None.  
**Cleanup:** Delete the file.

---

### 1.3 `frontend/src/reportWebVitals.js` — CRA boilerplate, never configured
**Why unnecessary:** `index.js` calls `reportWebVitals()` with no callback, so metrics are never reported anywhere. This is pure Create React App scaffolding that was never wired up.  
**Impact:** Adds `web-vitals` to the bundle for zero benefit.  
**Risk:** None.  
**Cleanup:** Remove `reportWebVitals` import and call from `index.js`, then delete the file.

---

### 1.4 `Backend/db/pokimon.sqlite` — Legacy database (52 KB)
**Why unnecessary:** Every controller opens `pokimon2.sqlite`. `pokimon.sqlite` is never referenced anywhere in the code.  
**Impact:** 52 KB of unused data checked into the repo.  
**Risk:** Low — verify schema before deleting in case it's needed as a reference.  
**Cleanup:** Archive externally, then delete from the repo.

---

### 1.5 `Game.endWildBattle()` — Unreachable method
**Location:** `Backend/models/Game.js:142-145`  
**Why unnecessary:** Never called from any controller, route, or test. Also has an internal inconsistency — sets `this.WildBattle = false` but the constructor uses `this.battleOn`.  
**Risk:** None.  
**Cleanup:** Remove the method.

---

### 1.6 `Game.setRival()` — Unreachable method
**Location:** `Backend/models/Game.js:147-150`  
**Why unnecessary:** Never called anywhere. `wildBattleOn()` already handles assigning the current rival.  
**Risk:** None.  
**Cleanup:** Remove the method.

---

### 1.7 `Player.battleFrontier()` — Unreachable method with a bug
**Location:** `Backend/models/Player.js:79-104`  
**Why unnecessary:** Never called from any controller, route, or anywhere in the application. Also contains a logic bug: the `'yellow'` branch sets `this.frontierPink = true` instead of `this.frontierYellow = true`.  
**Risk:** None to removing it. If Battle Frontier features are planned, fix the bug and wire it up.  
**Cleanup:** Remove the method (or fix the bug and expose it via a route).

---

### 1.8 `playerController.js:wildBattle` export (lines 495-545) — Dead + broken
**Why unnecessary:** `gameRoutes.js` imports `wildBattle` from `gameController.js`, not `playerController.js`. This export is never used. It also has two undefined variable references (`WildPokemon` on line 515, `player` on line 541) that would crash at runtime.  
**Impact:** Dead code that would throw if somehow reached.  
**Risk:** None to deleting it.  
**Cleanup:** Delete lines 495–545 from `playerController.js`.

---

### 1.9 `App.js:startBattle` — Calls a nonexistent route
**Location:** `frontend/src/App.js:89-106`  
**Why unnecessary:** Calls `/start-battle`, which is not registered in `gameRoutes.js` (the exported `startBattle` from `gameController.js` is never added to the router). It is passed as `onStartBattle` prop to `Player`, but `Player.js` never uses that prop.  
**Impact:** Would always return 404. Currently unreachable from the UI anyway.  
**Cleanup:** Remove the function from `App.js` and stop passing `onStartBattle` as a prop.

---

### 1.10 `/add-points` and `/change-position` routes — Never called from frontend
**Why unnecessary:** The backend routes `addPoints` and `changePosition` are registered, but `App.js` has no fetch functions for them. Points are recalculated automatically on every `updateGameAndNotify()` call via `calculatePoints()`. Position is updated via `updatePlayerPositions()`. These routes are unreachable from the UI.  
**Risk:** Medium — confirm these are truly unused before removing. They may be called from external tools.  
**Cleanup:** Either add frontend functions or remove the routes and their controller exports.

---

## 2. Duplicate Logic

### 2.1 `openDb()` — Duplicated in 3 controllers
**Locations:**
- `Backend/controllers/gameController.js:13-18`
- `Backend/controllers/playerController.js:8-13`
- `Backend/controllers/rivalController.js:~9`

All three functions are identical: open `pokimon2.sqlite`.  
**Cleanup:** Create `Backend/db/database.js` with a single exported `openDb()`. Import it in each controller.

---

### 2.2 `getAttack()` — Duplicated in 2 controllers
**Locations:**
- `Backend/controllers/gameController.js:20-42`
- `Backend/controllers/playerController.js:16-38`

Identical logic: query `attacks` table by ID, construct and return an `Attacks` instance.  
**Also a bug:** Both versions reference `res` (the HTTP response object) inside the function, but `res` is not in scope — only `db` is passed as a parameter. If an attack is not found, this throws a ReferenceError instead of returning a useful error.  
**Cleanup:** Move to a shared utility (e.g., `Backend/utils/attackUtils.js`). Fix the missing `res` scope bug at the same time — the function should `throw` or `return null` instead.

---

### 2.3 `checkBonusType()` — Type effectiveness chart duplicated twice
**Locations:**
- `frontend/src/components/modals/ModalStadium.js:52-152` (synchronous, several missing `else return 0` branches)
- `frontend/src/components/Stadium.js:61-~220` (async, more complete)

Same Pokémon type chart logic with subtle inconsistencies between the two versions.  
**Cleanup:** Extract to `frontend/src/utils/typeEffectiveness.js`. Import in both components. Standardize and fix the incomplete branches in `ModalStadium`.

---

### 2.4 Multiple independent Socket.io connections
**Locations:**
- `frontend/src/App.js` — creates one socket
- `frontend/src/components/AllPlayers.js` — creates a separate socket

Both listen to the same `gameUpdated` event, meaning the server maintains two WebSocket connections per browser tab.  
**Cleanup:** Use React Context (e.g., `SocketContext`) to share a single socket instance, or pass the `game` state down as props from `App.js` to `AllPlayers`.

---

### 2.5 Fetch boilerplate — 16+ near-identical functions in `App.js`
Every API call in `App.js` follows the same pattern:
```js
const response = await fetch(`${SERVER_IP}/endpoint`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload }),
});
```
This pattern is repeated ~16 times across ~300 lines.  
**Cleanup:** Extract a single helper:
```js
const apiPost = (endpoint, body) =>
    fetch(`${SERVER_IP}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
```
Reduces 300+ lines to ~30.

---

## 3. Overly Complex Implementations

### 3.1 `calculatePoints()` — 10 sequential if-statements
**Location:** `Backend/models/Game.js:83-117`  
**Problem:** Ten near-identical blocks: `if (player.badge1 === true) player.points += 10;`  
**Simplified:**
```js
const badgeValues = [0, 10, 20, 30, 40, 50, 60, 70, 80, 100, 1000];
for (let i = 1; i <= 10; i++) {
    if (player[`badge${i}`]) player.points += badgeValues[i];
}
```
**Cleanup:** Replace the 10-block section with the loop above.

---

### 3.2 `Stadium.js` — 840-line god component
**Problem:** Handles six distinct responsibilities: Pokémon selection, attack selection, type bonus calculation, dice rolls, status effect management, and final score display. All in one file.  
**Cleanup:** Break into focused sub-components:
- `PokemonSelector` — pick my/rival Pokémon
- `AttackSelector` — pick attacks after Pokémon are selected
- `BattleCalculator` — dice + totals display
- `StatusSelector` — status effect buttons

---

### 3.3 `Player` model — 10 separate badge booleans + 6 separate frontier booleans
**Location:** `Backend/models/Player.js:10-26`  
**Problem:** `badge1` through `badge10` and `frontierPink`, `frontierGreen`, etc. as flat properties make the model verbose and fragile. `BadgeWon`/`BadgeLost` already use dynamic key access (`this[badgeKey]`), so the flat structure provides no benefit.  
**Cleanup:**
```js
this.badges = {}; // { 1: false, 2: true, ... }
this.frontier = {};
```
And update `calculatePoints()` to iterate `player.badges`.

---

## 4. Legacy / Abandoned Code

### 4.1 Commented-out IP addresses in `app.js` (lines 10-17)
Four stale `SERVER_IP` values for different developers' home networks, left as comments.  
**Cleanup:** Use an environment variable: `process.env.SERVER_IP || 'http://localhost:3000'`. Remove all commented lines.

### 4.2 Old `updateGameAndNotify` version in `gameInstance.js` (lines 64-74)
Commented-out implementation that accepted a `newState` parameter.  
**Cleanup:** Delete the commented block.

### 4.3 `Blue1`, `Blue2`, `Blue3` rivals in `gameInstance.js`
Three separate rivals all named `"Blue"`. Appears to be test/placeholder data left over from development.  
**Cleanup:** Consolidate into one `Rival("Blue","Blue")` or clarify the intent (different battle phases?).

### 4.4 `ModalWildPokemon.js` — Stub component, never imported
**Why abandoned:** Only renders `<div>Wild Pokemon</div>` and a close button. Imports `SelectPokemonBattle1`, `SelectPokemonRival2`, and `ModalStadium` but uses none of them. Never imported by any other component.  
**Cleanup:** Either implement it or delete it.

### 4.5 `Modal.js` — Generic wrapper, never imported
**Why abandoned:** The file `frontend/src/components/modals/Modal.js` is never imported by any other file.  
**Cleanup:** Delete it.

---

## 5. Bugs Found During Review (Bonus)

These are not cleanup items — they are functional bugs discovered during the review.

| # | Location | Bug |
|---|---|---|
| B1 | `gameController.js:24`, `playerController.js:19` | `getAttack()` references `res` which is not in scope. Throws `ReferenceError` if an attack row is missing. |
| B2 | `gameController.js:170-175`, `gameController.js:262-265` | `pokemonData.ATK1` is accessed **before** the `if (!pokemonData)` null check. Crashes on missing Pokémon instead of returning a 404. |
| B3 | `Backend/models/Game.js:57` | `previousTurn()` calls `this.players[this.currentTurn].endTurn()` twice (lines 46 and 57), double-counting turn duration. |
| B4 | `Backend/models/Player.js:90` | `battleFrontier('yellow', ...)` sets `this.frontierPink = true` instead of `this.frontierYellow = true`. |

---

## Recommended Cleanup Order

1. **Safe deletions (no risk, immediate value):**
   - `pokemonController.js`, `GameComponent.js`, `reportWebVitals.js`, `Modal.js`, `ModalWildPokemon.js`
   - Commented-out code blocks in `app.js` and `gameInstance.js`
   - Dead methods: `endWildBattle`, `setRival`, `battleFrontier`, `playerController:wildBattle`

2. **Deduplication (medium effort, high long-term value):**
   - Shared `openDb()` module
   - Shared `getAttack()` utility (fix `res` scope bug at same time)
   - Shared `typeEffectiveness.js` utility
   - `apiPost()` helper in frontend

3. **Structural improvements (higher effort):**
   - Single shared Socket context
   - Simplify `calculatePoints()` loop
   - Refactor `Player` badge/frontier fields to objects
   - Split `Stadium.js` into sub-components

4. **Bug fixes (should be prioritized separately):**
   - Fix `getAttack()` error handling (B1)
   - Fix null check order in `wildBattle`/`leaderBattle` (B2)
   - Fix `previousTurn()` double `endTurn()` (B3)
   - Fix `battleFrontier` yellow typo (B4)
