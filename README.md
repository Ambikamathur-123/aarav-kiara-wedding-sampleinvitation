# Aarav & Aadhya – A Royal Celebration
Needs Node 18+.

    npm install
    npm run dev          # local preview
    npm run build        # production site in dist/ (upload to Netlify, Vercel, etc.)

- Photos: put files in public/photos and change `src` in the `gallery` list in src/data.js. All text for events and story is there too.
- RSVP: without a backend the form is a demo. Create `.env` with `VITE_RSVP_ENDPOINT=https://your-form-endpoint` (any endpoint accepting JSON POST, e.g. Formspree), then rebuild.
- Music: replace public/music.mp3 with a track you have rights to use.
- Artwork is illustrated and original (scripts/art.py is the generator; you do not need to run it).
