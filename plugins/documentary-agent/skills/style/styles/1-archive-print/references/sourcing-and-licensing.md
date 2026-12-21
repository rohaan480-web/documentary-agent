# Sourcing images (any topic) and licensing

## What to look for per beat
- **The subject itself**, from an official source: press kit or media page, product page, official key art, official logo files (often transparent PNGs; check the site's `_next/static/media` or `/press` folders), official screenshots.
- **The record-holders and comparisons:** the actual movie poster, album cover, product box, company logo, or a person's photo. Real things make the comparison credible.
- **People for cut-outs:** full head and shoulders inside the frame, ideally with some space above the head. If the head touches the top edge, pick another image; a cut-out cannot recover a cropped head.
- **Context or location plates:** cities, offices, crowds, objects. Archive or public-domain photos work best because they already feel documentary.
- **Walls:** 16–24 items of the same kind (covers, logos, faces, headlines).

## Where to find them
| Source | Good for | Licence notes |
|---|---|---|
| Official press kits and media pages | Products, games, films, companies, logos | Press use; editorial and commentary context |
| Store art (Steam, App Store, Apple Music or iTunes artwork, TMDB posters) | Covers and posters for comparisons and walls | Copyrighted; commentary use |
| Wikimedia Commons (filter: public domain, CC0, CC BY, CC BY-SA) | Cities, people, objects, archive, money | Free with attribution (BY / BY-SA); keep credits |
| Library of Congress, NASA, US government | Archive, history, space, money | Mostly public domain |
| Unsplash, Pexels | Generic textures and places | Free licence; check for people and brands in the shot |
| Your own screenshots and captures | Apps, websites, social posts | Fine for commentary; blur private data |

Tips:
- iTunes Search API: `https://itunes.apple.com/search?term=<album>&entity=album`, then swap `100x100bb` for `1200x1200bb` in the artwork URL.
- Steam covers: `https://cdn.cloudflare.steamstatic.com/steam/apps/<appid>/library_600x900.jpg`.
- TMDB posters: `https://image.tmdb.org/t/p/w780/<poster_path>`.
- Wikimedia rate-limits bursts, so space out requests and retry on HTTP 429.
- YouTube downloads are usually blocked from servers. Use official stills, or ask the user to supply footage.

## Licensing reality check (tell the user)
- Copyrighted posters, covers, screenshots and logos used **for commentary or news** are standard practice for this genre, and the treatments add transformation. That is **not a licence**: platforms can still claim or flag the video. Keep the use short, transformed and clearly commentary.
- **Credit sources** in the description (template below). Commons BY and BY-SA images **require** attribution.
- **Don't** use someone's likeness to imply endorsement, or fake documents or quotes.
- **Numbers:** on-screen stats need a real source. If a figure is projected or unverified, say so in the voice ("estimated") or don't show it.

## Credits template (video description)
```
Sources: [stat 1 — source], [stat 2 — source] …
Images: [subject] © [owner] (official press kit); [poster/cover] © [owner];
[photo title] — [author], [licence], Wikimedia Commons.
Sound: [library]. Voice: [voice tool].
```
