# Vignesh Go Classes

Go lessons for Vignesh, served by GitHub Pages at `/go/vignesh/`. Plain HTML, CSS and JavaScript. No build step.

## Add a lesson

1. Copy `lessons/_template` to `lessons/your-lesson-name`. Use lower case letters and hyphens.
2. Save the game in that folder as `game.sgf`. Its comments show beside the board.
3. Edit `index.html` in that folder and replace everything in CAPITALS.
4. Add an entry to the end of the list in `lessons.js`. Set `slug` to the folder name.

The home page list, lesson numbers, and previous and next links update from `lessons.js`.

- No game in the lesson? Delete the "Game review" and "Key moments" sections.
- `problem` in `lessons.js` is optional. The home page shows the newest one.
- A link ending in `#move-51` opens a lesson with the board at move 51.

## Preview on your computer

Run `python3 -m http.server` in the repository root, then open `http://localhost:8000/go/vignesh/`. Opening the files directly does not work, because browsers block loading the SGF that way.

## Files

- `lessons.js`: the lesson list.
- `lessons/first-game/`: lesson 1, OGS game 93551360, with coach notes.
- `practice/`: the empty practice board.
- `assets/`: styles, scripts, fonts (SIL Open Font License) and a copy of [BesoGo](https://github.com/yewang/besogo) (MIT License).
