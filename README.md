# Learn the Seerah

A free app for learning the life of the Prophet, peace be upon him, at https://seerah.ummahapps.ai/

## What it does

- **The Seerah Song** by Zain Bikha: hear each line, repeat it, change the speed, star the lines you know, and test yourself with the words hidden.
- **Today's practice**: a few new lines each day, with recent and older lines to revise, and a streak.
- **Sahaba Timeline**: 212 lives on one timeline, each drawn beside the person's name. Search, sort, zoom in on the years, see who was alive in any year and how old they were (on a phone, arrows move from event to event and each life has its own bar), or see someone with their teachers and students. The Companions go in the order they became Muslim (the year in `ISLAM`, then `ORDER`, both in `sahaba/people.js`). Tap a person to see their story's scenes along their line. The "Wavy timeline" button shows everyone, in the same order and with the same names, as wavy lines on one sheet that you swipe sideways, with no menus (`/sahaba/?view=wavy`). Each has a story for little ones and one for grown-ups, with a quiz.
- **Today's story**: one story each day from those not read yet, with the days in a row.
- **Learning paths**: 12 short sets of stories to read in order (`sahaba/paths.js`). `build.mjs` checks the ids in them.
- **Bookmarks**: a button in each story keeps your place. The bookmarks are on the home page.
- **Do you remember?**: up to 5 quiz questions a day from stories already read. A right answer waits longer before it comes back (3, 7, 16, 35, then 90 days), and a wrong one comes back the next day.
- Works offline, can be installed like an app, and has light and dark looks.

## Run it on your computer

    npx serve .

## What each file is for

| File | What it is |
| --- | --- |
| `index.html`, `app.css`, `app.js` | Home, the song, daily practice and the player |
| `stories.js`, `sahaba/paths.js` | Today's story, the learning paths and the questions that come back |
| `lyrics.js`, `clips/` | The words and the recordings. They must match |
| `shell.css`, `shell.js`, `theme.js`, `icons.svg` | Shared by every page: colours, menu, settings, backup, icons |
| `sahaba/index.html`, `timeline.css`, `timeline.js` | The timeline and the story reader |
| `sahaba/wavy.js` | The wavy timeline, a simple view of its own. It opens the same cards and stories |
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
| `sahabaToday`, `sahabaDays` | Today's story, and the stories finished each day |
| `sahabaMarks` | Bookmarked pages of stories |
| `sahabaPath` | The learning path opened last |
| `sahabaQuiz` | When each question comes back (`q`: step and day), and how many were answered today (`day`, `n`) |
| `sahabaView`, `sahabaPane`, `sahabaProphetBlue` | How the timeline is shown (`sahabaPane` is from the older two-part page and is no longer read) |

Never rename or remove one without code that moves the old data across.
