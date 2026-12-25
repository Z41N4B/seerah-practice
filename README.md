# Learn the Seerah

A free app for learning the life of the Prophet, peace be upon him, at https://seerah.ummahapps.ai/

## What it does

- **The Seerah Song** by Zain Bikha: hear each line, repeat it, change the speed, star the lines you know, and test yourself with the words hidden.
- **Today's practice**: a few new lines each day, with recent and older lines to revise, and a streak.
- **Sahaba Timeline**: 179 lives on one timeline, and in a list you can search. Each has a story for little ones and one for grown-ups, with a quiz.
- Works offline, can be installed like an app, and has light and dark looks.

## Run it on your computer

    npx serve .

## What each file is for

| File | What it is |
| --- | --- |
| `index.html`, `app.css`, `app.js` | Home, the song, daily practice and the player |
| `lyrics.js`, `clips/` | The words and the recordings. They must match |
| `shell.css`, `shell.js`, `theme.js`, `icons.svg` | Shared by every page: colours, menu, settings, backup, icons |
| `sahaba/index.html`, `timeline.css`, `timeline.js` | The timeline, the list of people and the story reader |
| `sahaba/people.js` | Who each person is, their dates, fathers, teachers and students |
| `sahaba/art.js` | The pictures. They show places and things, never people |
| `sahaba/stories/<id>.json` | One story each, loaded when it is opened |
| `sw.js`, `manifest.webmanifest` | Offline use and installing |
| `tools/build.mjs`, `tools/prophet.mjs` | Makes the story pages and lists. `prophet.mjs` picks the scenes for the Prophet's ﷺ story |

## Change or add a story

1. Edit the person in `sahaba/people.js` and the story in `sahaba/stories/<id>.json`.
2. Run `node tools/build.mjs`. If you also changed the home page or the timeline page, run `node tools/build.mjs --main` so their dates in the sitemap change too.

The tool writes `sahaba/<name>/index.html`, `sahaba/stories/index.html`, `sahaba/stories/prophet.json`, `sahaba/people.json`, `offline.json` and `sitemap.xml`. Do not edit those by hand.
Changing a person's `en` name changes the address of their page.

## Saved progress (kept in the browser)

| Key | What it holds |
| --- | --- |
| `seerahLearntAt`, `seerahLearnt` | Lines learnt, and the day each was learnt |
| `seerahLog`, `seerahPlan` | Practice done each day, and new lines a day |
| `seerahLast`, `sahabaLast` | Where to carry on |
| `seerahPlayer`, `seerahTheme` | Player choices, and light or dark |
| `sahabaRead`, `sahabaLevel` | Stories read, and reading level |
| `sahabaView`, `sahabaPane`, `sahabaProphetBlue` | How the timeline is shown |

Never rename or remove one without code that moves the old data across.
