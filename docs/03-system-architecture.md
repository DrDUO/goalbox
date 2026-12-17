# 03 · System Architecture

![GoalBox system architecture](images/architecture-overview.svg)

## 1. Architectural style

GoalBox is a **client-side, single-page application** with a **layered architecture**. There is no backend and no build pipeline: the browser loads one HTML page, one stylesheet and two scripts, and everything else (3D content, simulation, saves) happens locally.

| Principle | Meaning in GoalBox |
|---|---|
| **Layered** | Experience → Application → Match engine → 3D rendering → Data → Platform |
| **Data-driven** | Teams, competitions, squads, formations and stadiums are plain data; changing data changes the game |
| **Single loop** | One `requestAnimationFrame` loop serves menus and matches |
| **Overlay UI** | HTML/CSS interface sits on top of one WebGL canvas |
| **Local persistence** | All progress is stored in the browser (`localStorage`) |

## 2. Layers

### Layer 1 · Experience (HTML + CSS)
Landing/Quick Match screen, competition wizard, season hub, HUD (scoreboard, stamina bar, shot-power bar), radar mini-map, 3D-projected player name tags, pause and substitution panel, full-time statistics, touch joystick and buttons.

### Layer 2 · Application (flow and state)
A small screen router (`landing`, `home`, `hub`, `pause`, `end`) draws each menu into a shared container. It owns the **season manager** (fixtures, table, results), **settings store**, **career record**, **trophy cabinet** and **stadium picker**.

### Layer 3 · Match engine
Advanced once per frame by `step(dt)`:

- Player control, movement, stamina and sprint
- Opponent and teammate AI, scaled by difficulty
- Ball model: carrying, passing, charged shots, bouncing, friction, keeper dives
- Rules: offside, fouls, yellow and red cards, penalties, free kicks, throw-ins
- Referee behaviour (follows play, signals, shows cards)
- Statistics: possession, shots, tackles won, fouls, offsides, cards
- Match clock with half-time and full-time handling

### Layer 4 · 3D rendering
Scene, lights, stadium builder, crowd, sponsor boards, procedural player rigs, camera director and replay. Detailed in [02 · 3D framework design](02-3d-framework-design.md).

### Layer 5 · Data
Static content bundled with the game:

| Dataset | Content |
|---|---|
| Teams | 92 clubs and nations: name, kit colours, rating, 18-player squad |
| Competitions | 8 definitions: name, league/knockout flag, team list |
| Squads | 87 squads with player names, ratings and shirt numbers |
| Formations | 8 shapes (e.g. 4-3-3 → defenders, midfielders, forwards) |
| Stadiums | 14 definitions plus home-ground mapping |
| Crests and photos | 92 crests and 14 stadium photos, embedded as images |

### Layer 6 · Platform services
WebGL (3D), `requestAnimationFrame` (loop), Web Audio (whistle, crowd), Speech Synthesis (commentary), `localStorage` (saves), Keyboard and Pointer events (input).

## 3. Module map

| Area | Responsibility |
|---|---|
| Teams and competitions | Builds the team list, competition rosters and squad data |
| 3D scene | Renderer, scene, lights, resize handling |
| Pitch and stadium | Pitch texture, stands, roofs, landmark props, floodlights |
| Dynamic boards | Sponsor slides drawn to canvas textures |
| Time of day | Sky, fog, light and star presets |
| Crowd life | Spectator animation and waves |
| Player models | Rig factory and pose animation |
| Formations | Position maps for each formation |
| Match | Kick-off, passing, shooting, fouls |
| Referee, throw-ins, cards | Officials and restarts |
| Controls | Keyboard map, touch joystick, charged shots |
| Match engine | Per-frame simulation |
| Menus, seasons, results | Screens, fixtures, table, results |
| Saved data | Settings, career, trophies |
| On-screen moments | Banners, intro, half-time, celebration and replay |
| Cameras and drawing | Camera director, main loop |

## 4. Application state flow

```mermaid
stateDiagram-v2
    [*] --> Splash
    Splash --> Landing: assets ready
    Landing --> QuickMatch: KICK OFF
    Landing --> Wizard: Competitions
    Wizard --> Hub: Start season
    Hub --> Match: Play next fixture
    QuickMatch --> Match
    Match --> Paused: P / Esc
    Paused --> Match: Resume
    Match --> FullTime: clock reaches end
    FullTime --> Landing: Main menu (Quick Match)
    FullTime --> QuickMatch: Rematch
    FullTime --> Hub: Continue (season)
    Hub --> Landing: Season over
```

## 5. Match state machine

```mermaid
stateDiagram-v2
    [*] --> Intro
    Intro --> Kickoff
    Kickoff --> OpenPlay
    OpenPlay --> SetPiece: foul / offside / ball out
    SetPiece --> OpenPlay: restart taken
    OpenPlay --> Card: serious foul
    Card --> SetPiece
    OpenPlay --> Goal: ball crosses line
    Goal --> Celebration
    Celebration --> Replay
    Replay --> Kickoff
    OpenPlay --> HalfTime: half the clock
    HalfTime --> Kickoff
    OpenPlay --> FullTime: clock ends
    FullTime --> [*]
```

In knockout competitions, a match level at full time continues until the next goal.

## 6. Data model (simplified)

```mermaid
erDiagram
    TEAM ||--o{ PLAYER : "has 18"
    COMPETITION }o--o{ TEAM : "includes"
    SEASON }o--|| COMPETITION : "plays"
    SEASON }o--|| TEAM : "managed team"
    SEASON ||--o{ FIXTURE : "rounds"
    STADIUM ||--o{ TEAM : "home of (optional)"
    TEAM {
        string name
        string kit_colours
        int rating
    }
    PLAYER {
        string name
        int shirt
        int overall
    }
    COMPETITION {
        string name
        bool is_league
    }
    SEASON {
        int round
        string status
    }
```

## 7. Persistence

All data stays in the player's browser.

| Storage key | Holds |
|---|---|
| `gbSettings` | Difficulty, match length, camera, formation, sound, commentary, control mode, competition, quick-match teams, time of day, stadium |
| `season11` | Saved season (competition, team, fixtures, table, round, status) |
| `gbCareer` | Played, wins, draws, losses, goals for and against |
| `gbTrophies` | List of trophies won |
| `cups` | Trophy count |

Every storage call is guarded, so the game still runs if storage is blocked.

## 8. Input architecture

```mermaid
flowchart LR
    K[Keyboard<br/>WASD / arrows, J, K, Q, Shift, P] --> A[act]
    T[Touch<br/>joystick + 4 buttons] --> A
    A --> E[Match engine]
    E --> R[Rendering]
```

Both devices produce the same abstract actions (`pass`, `shoot`, `switch`, `sprint`, `pause`), so the engine does not care which one is used. The default is chosen from the device's pointer type (touch on touchscreens, keyboard otherwise) and can be changed in settings.

## 9. Season engine

- **Leagues:** round-robin pairings by the circle method; the player's own match uses the real score, all other fixtures are simulated from team ratings plus randomness. The table sorts by points, goal difference, then goals scored.
- **Knockouts:** each round pairs surviving teams; winners advance; elimination ends the run.
- A win in a competition increments the trophy count and appears in the trophy cabinet.

## 10. Non-functional characteristics

| Quality | How it is addressed |
|---|---|
| **Performance** | Instancing, change-only redraw, capped pixel ratio, dt clamp |
| **Portability** | Standard web APIs; keyboard and touch; portrait-friendly field of view |
| **Footprint** | No build tools, no backend; procedural 3D assets |
| **Resilience** | Guarded storage access; settings validated on load |
| **Maintainability** | Source is organised in headed sections (teams, scene, stadium, players, match, menus, cameras) and data is separate from logic |
| **Extensibility** | New team, stadium or competition = new data entry |

## 11. Dependencies

| Dependency | Use | Delivery |
|---|---|---|
| Three.js r128 | 3D engine | CDN script |
| Saira Condensed | UI typeface | Google Fonts |
| Everything else | — | Bundled with the game |
