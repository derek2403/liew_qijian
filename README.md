# Derek Liew's portfolio

A late-1990s Mac desktop holding every hackathon win, each with a recorded demo.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Deploying

The site runs at https://derek2403.win as a Docker Compose project behind Traefik and a Cloudflare Tunnel. It stores nothing, so there is nothing to back up: this repository is the whole site. `.env` on the server holds only `APP_DOMAIN`.

**Push to `main` and it goes live within about two minutes.** Cron on the server runs [scripts/deploy.sh](scripts/deploy.sh) every minute. A build that fails leaves the running site alone, and a version that does not start is replaced by the previous one.

```bash
tail /mnt/Storage1/app-data/portfolio/deploy/deploy.log    # what happened
/srv/projects/portfolio/scripts/deploy.sh --force          # deploy again now
```

To undo a change, run `git revert <commit>` and push. The server always matches `main`, so edits made there are overwritten.

## Adding a win

1. Add a line to the top of `entries` in [data/wins.js](data/wins.js): slug, event, year, rank and awards. The totals, sorting and page at `/wins/<slug>` follow from it.
2. Add an entry with the same slug to [data/projects.json](data/projects.json).
3. Put the clip and its poster in `public/demos/` as `<slug>.mp4` and `<slug>.jpg`. Clips are 1600x1000 H.264 with no audio, ideally under 3 MB:

   ```bash
   ffmpeg -i input.mov -vf "fps=30,scale=1600:1000:force_original_aspect_ratio=decrease,pad=1600:1000:-1:-1,format=yuv420p" \
     -c:v libx264 -preset slow -crf 27 -an -movflags +faststart public/demos/<slug>.mp4
   ffmpeg -ss 8 -i public/demos/<slug>.mp4 -frames:v 1 -vf scale=960:-2 -q:v 4 public/demos/<slug>.jpg
   ```

Text about Derek lives in [data/profile.js](data/profile.js) and [components/ReadMe.js](components/ReadMe.js). The two bitmap typefaces, Corgi and Corgi Text, are original and built by [tools/build-fonts.py](tools/build-fonts.py).
