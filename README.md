# Vesper — The Drowned Court

A single-player, third-person action RPG built with Three.js. Defeat four wardens in the flooded courtyard, climb the cathedral stairs and face the Ash Cantor.

![The Ash Cantor in phase two](rage.jpg)

## Play

[Play in your browser](https://virendra0817.github.io/vesper-rpg/) on a desktop with WebGL 2. For offline play, download the repository and open game.html. Click inside the game to capture the mouse.

| Control | Action |
| --- | --- |
| WASD / mouse | Move / look |
| E or middle click | Toggle target lock |
| F or left click | Sword attack |
| C or right click | Parry |
| Space | Roll |
| Q | Heal |
| Esc / click | Pause / resume |
| R after defeat or victory | Retry or restart |

The green bar shows stamina. Parry when the attack ring turns pale, then slash for double damage. Roll through the red shockwave in phase two. Defeat inside the cathedral lets you retry the boss until you reload the page.

## Build

Edit game.js for the world and combat or shell.html for the HUD. With Bun installed, run the following from the repository root.

    bun install --frozen-lockfile
    bun run build

The build produces a standalone game.html. Three.js is bundled under the MIT license included in THREE-LICENSE.txt.
