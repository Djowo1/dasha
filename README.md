# For Dasha, my Moon 🌙
React (JavaScript) + CSS Modules + Vite. No TypeScript, no Tailwind.

## Run locally
1. Install Node.js 18+ from nodejs.org
2. In this folder: `npm install` then `npm run dev`
3. Open the address it prints (usually http://localhost:5173)

## Edit your details
Open `src/config.js` and set: passcode, startDate, letters, captions.
Music is `public/music/song.mp3` (an original soft jazz loop). Replace it with any song you like, same file name.
Videos are `public/videos/v01.mp4 ... v15.mp4` (+ `.jpg` posters); photos are `public/photos/p01.jpg ... p05.jpg`.

## Deploy to Netlify
- Option A (git): push to GitHub, then Netlify → Add new site → Import. Settings are already in `netlify.toml`.
- Option B (drag and drop): run `npm run build`, then drag the `dist` folder onto app.netlify.com/drop.
