# pokeUltimate2 - Claude Code Instructions

## Recurring Prompts

### Code Quality & Maintainability Review
Run this periodically alongside other prompts to keep the codebase clean.

> Act as a senior software engineer performing a code quality and maintainability review.
> Analyze the entire codebase and identify:
> 1. Dead code (unused functions, files, components, routes, APIs, variables, imports, and dependencies)
> 2. Duplicate logic that should be consolidated
> 3. Unused UI components
> 4. Overly complex implementations that can be simplified
> 5. Legacy code that is no longer needed
> 6. Redundant database queries or API calls
> 7. Files that appear abandoned or disconnected from the application
> 8. Opportunities to reduce technical debt
>
> For each issue:
> - Explain why it is unnecessary
> - Estimate the impact of removing it
> - Identify any risks before deletion
> - Provide a recommended cleanup plan
>
> Be aggressive but safe. Assume the goal is to simplify the codebase, improve maintainability,
> and remove anything that does not provide value.

## Project Overview
Full-stack Pokémon board game (React + Node.js/Express + SQLite + Socket.io).

- Backend: `Backend/` — Express REST API, Socket.io, SQLite via `pokimon2.sqlite`
- Frontend: `frontend/src/` — React, React Router, SASS

## Key Conventions
- Backend uses ES modules (`"type": "module"`)
- All game state lives in memory in `gameInstance.js`; clients sync via Socket.io `gameUpdated` events
- API calls are all POST to `http://<SERVER_IP>:3001/<endpoint>`
- Active database: `Backend/db/pokimon2.sqlite` (NOT `pokimon.sqlite`)
