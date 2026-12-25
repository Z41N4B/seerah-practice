# Learn the Seerah

A free app for learning the life of the Prophet, peace be upon him, live at https://seerah.ummahapps.ai/

This file tells Claude (and anyone else working on the site) how the project works. It is part of the Ummah Apps family, listed at https://ummahapps.ai/.

## How this site works
- A plain static site: HTML, CSS and JavaScript with no server code. There is nothing to build when publishing, but one small tool makes the story pages (see below). `README.md` says what each file is for.
- It is hosted on GitHub Pages. Pushing to `main` puts it live within a minute or two. Keep the `CNAME` file, or the custom domain stops working.
- Nothing is uploaded. All progress is saved in the browser on the user's own device (localStorage, cookies or IndexedDB). There are no accounts, analytics or paid services.
- `llms.txt` gives a short description of the site for AI tools.
- After changing a person (`sahaba/people.js`), a picture (`sahaba/art.js`) or a story (`sahaba/stories/<id>.json`), run `node tools/build.mjs`. It makes each story's page, the Prophet's ﷺ story, the offline list and the sitemap. Never edit those made files by hand.
- `sw.js` keeps the site working offline. If a song clip is replaced, change the number in `CLIPS` there and in `shell.js`. If a new shared file is added, add it to `CORE`.
- Keep `sahaba/sw.js` and `sahaba/site.webmanifest`: devices that installed the old timeline still look for them.

## Saved progress is precious
Learners may have months of progress saved on their devices. Never rename or remove a storage key, cookie or data field without code that moves the old data across. Old saved data must still load. The keys are listed in `README.md`, and Settings can save them to a file (`backup` and `restore` in `shell.js`), so add any new progress key there too. When a data shape changes, test with data saved by the old version.

## Writing style
- Use plain, simple English everywhere: on screen, in the README and in commit messages. Many users are children, parents, or people whose first language isn't English.
- Commit messages are one short sentence saying what changed for the user, for example "Go to the next question by itself 2 seconds after a right answer".
- Keep Arabic fully vowelled (harakat) unless the app has a setting to hide the vowels.

## Religious content
- Never make up or paraphrase Qur'an text, hadith wording or duas. Use only wording that is already in the app or that the owner provides, and keep the source (for example the Sahih al-Bukhari or Sahih Muslim number on sunnah.com).
- Follow the Prophet's name with "peace be upon him" (or ﷺ).
- If unsure whether something is religiously correct, ask the owner instead of guessing.

## Search engines and AI tools (SEO and GEO)
When a feature, count or description changes, also update what describes it: the meta description, the JSON-LD and the FAQ in `index.html`, `llms.txt`, and the date in `sitemap.xml`.

## Before saying a change is done
- Run the site locally and check the change in the browser preview, including on a phone-sized screen.
- Check the browser console for errors.
- Ask the owner before committing or pushing, because pushing makes it live for everyone.

## Learn the Seerah
- The app teaches the Seerah through the Seerah Song by Zain Bikha. Keep the credit. The words are in `lyrics.js` and the audio is in `clips/`. Don't change the lyrics, because they must match the recording.
- Run it locally with any static server from this folder, for example `npx serve .`
