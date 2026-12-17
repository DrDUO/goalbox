# 01 · Product Overview and Unique Features

![GoalBox Quick Match landing interface](images/landing-quick-match.png)

## 1. Elevator pitch

**GoalBox is a full 3D, 11-a-side football game that opens in a browser tab.** It combines the look of a television broadcast with arcade-friendly controls, real clubs and nations, authentic stadium atmospheres and a season mode that keeps players coming back for the next trophy.

## 2. The problem it solves

Most browser football games force a choice: they are either quick but flat (2D, few teams, no rules), or deep but heavy (downloads, installs, consoles). GoalBox targets the gap between them: a **console-style match experience with zero installation**, playable on a laptop, tablet or phone.

## 3. Who it is for

| Audience | Why GoalBox fits |
|---|---|
| Casual football fans | Pick a team and play within seconds; 2, 3 or 5 minute matches |
| Competitive players | Three difficulty levels up to *Legend*, tactical formations, line-up and substitution control |
| Mobile and low-friction users | Works in the browser with touch controls; nothing to install |
| Events, demos and education | Easily shown on any screen; a good example of real-time 3D on the web |

## 4. Game modes

### 4.1 Quick Match
A friendly between any two teams, configured on a single landing screen:

- Your team and the opponent (with a one-click **Swap**)
- Formation, difficulty (Amateur · Professional · Legend), match length (2 · 3 · 5 minutes) and camera
- Stadium and time of day
- Press **KICK OFF**

### 4.2 Competitions
A four-step setup (**Competition → Team → Line-up → Match settings**) leads into a season:

| Competition | Type | Teams |
|---|---|---|
| Premier League | League (round-robin) | 12 |
| La Liga | League (round-robin) | 12 |
| Serie A | League (round-robin) | 12 |
| Ligue 1 | League (round-robin) | 12 |
| Bundesliga | League (round-robin) | 12 |
| Champions League | Knockout | 16 |
| World Cup | Knockout | 16 |
| Africa Cup of Nations | Knockout | 16 |

- **Leagues** are played as a round-robin with a live table (points, goal difference, goals scored).
- **Knockouts** eliminate the losing side each round until one champion remains.
- Results of the other fixtures are simulated from team ratings, so every round feels alive.
- Seasons are **saved automatically** and can be resumed later.

## 5. Unique features

### 5.1 A broadcast-quality camera, not a fixed view
GoalBox offers **11 camera views** and an **Auto director** that behaves like a TV production team: a high wide "tele" shot for open play, a camera behind the goal for shots and penalties, a pitch-level camera for celebrations, and close cameras for cards and throw-ins. It uses hard cuts rather than gliding, exactly as broadcasts do.

### 5.2 Stadiums with personality
Fourteen venues, from the GoalBox Arena to Wembley, Anfield, Santiago Bernabéu, Old Trafford, Signal Iduna Park, FNB Stadium and more. Each venue changes the colour of the stands and adds its own landmark. *Auto* picks your team's home ground. Combined with **Night, Dusk and Day**, this gives every match a different mood; floodlights and light beams only appear when it is dark enough.

### 5.3 A crowd that reacts
The crowd is made of thousands of animated spectators who sit, jump, clap and sway, wave flags and occasionally perform a Mexican wave. Crowd noise rises with the excitement of the match.

### 5.4 Real rules, real consequences
Offside, fouls, yellow and red cards, free kicks, penalties and throw-ins are all enforced. A slide tackle from behind is likely to be a foul. The referee follows play at a distance, signals decisions, walks over to show cards and can send a player off. Penalties let you aim left or right, hold to charge and release.

### 5.5 Instant replays and goal celebrations
When a goal goes in, the scorer runs to the corner, teammates pile on, and the action is replayed in slow motion. A replay can be skipped with a single button.

### 5.6 Skill-based shooting and control
Shots are **charged** by holding the shoot button and aimed up or down. Players have **stamina** for sprinting, and you can switch the controlled player at any time. Accuracy and opponent pace scale with the difficulty level.

### 5.7 Squad and line-up management
Each team has an 18-player squad with ratings and shirt numbers. In competition mode you build your own **Starting XI** by tapping two players to swap them, then make up to **three substitutions** during the match.

### 5.8 Live commentary and procedural sound
On-screen commentary lines ("V. Gyökeres finds L. Trossard.") can be spoken aloud with the browser's built-in voice. Sounds such as the whistle and crowd are synthesised in the browser, so there are no audio files to download.

### 5.9 In-match tactical aids
A **radar mini-map** shows all 22 players and the ball. Player name tags follow the controlled player and the nearest opponent. Stamina and shot-power bars sit on screen.

### 5.10 A career that persists
GoalBox keeps your **career record** (played, wins, draws, losses, goals), a **trophy cabinet**, your saved season and your settings between visits.

### 5.11 Built-in sponsor boards
Perimeter advertising boards are drawn live on the 3D pitch edge and rotate through sponsor messages, showing how the game could carry partner branding.

### 5.12 Lightweight by design
Players, stadiums, crowd and boards are generated by code, with no 3D model files to download. The whole game is a single web page with a small set of files and needs no server or backend (an internet connection is used to load the 3D library and web font).

## 6. By the numbers

| | |
|---|---|
| Teams | **92** (clubs and nations) |
| Squads with player data | **87**, 18 players each |
| Competitions | **8** (5 leagues, 3 knockout cups) |
| Stadiums | **14** + Auto |
| Camera views | **11** |
| Formations | **8** |
| Times of day | **3** |
| Difficulty levels | **3** |
| Match lengths | **3** (2, 3, 5 minutes) |
| Sponsor board slides | **9** |
| Pitch size | 66 × 46 world units |

## 7. How GoalBox differs

| Typical browser football game | GoalBox |
|---|---|
| Flat 2D or fixed camera | Full 3D with 11 views and an Auto director |
| A handful of generic teams | 92 real clubs and nations with crests and ratings |
| Simplified rules | Offside, fouls, cards, penalties, free kicks, throw-ins |
| One-off matches only | Leagues, cup knockouts, career record and trophies |
| One look | 14 stadiums × 3 times of day |
| Desktop only | Keyboard and touch controls, responsive layout |
| Large download | A single web page that generates its 3D content |

## 8. Suggested talking points for a presentation

1. **Zero friction:** from link to kick-off in seconds, on any device.
2. **Broadcast feel:** the Auto director is the signature feature.
3. **Depth with simplicity:** real rules and competitions, simple controls.
4. **Atmosphere:** stadiums, floodlights, a living crowd and live commentary.
5. **Efficient engineering:** procedural 3D, instancing and a layered architecture ([see architecture](03-system-architecture.md)).

## 9. Opportunities (suggestions, not current features)

- Online or local two-player matches
- Corner kicks and goal kicks (currently the ball bounces back off the end line)
- More leagues, club kits and licensed content
- Sponsor integration and analytics for partner campaigns
- Installable web app (offline play) packaging
