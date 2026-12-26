# Cue Scroll

A teleprompter that times your script, marks your breaths and scrolls at the speed you actually talk.

**Live site:** https://vadym-rogynskyi.github.io/cue-scroll/

![Screenshot of Cue Scroll](cover.jpg)

## What it does

- Full-screen prompter with mirror mode for glass rigs
- Scroll speed set in words per minute
- Breath, slow and stress marks typed inline
- Rehearsal log that compares your runs with the target
- Keyboard and foot-pedal friendly

## How it is built

Plain HTML, CSS and JavaScript with no framework, no build step and no tracking. Fonts are open source and hosted in this repository. To run it locally, serve the folder (for example `python3 -m http.server`) and open `index.html`.

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and text |
| `style.css` | Layout, type and color |
| `app.js` | All the behaviour specific to this site |
| `kit.js` | Small helper functions |

Built by Vadym Rogynskyi with Claude.
