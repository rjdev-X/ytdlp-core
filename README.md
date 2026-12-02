<p align="center">
  <img src="https://raw.githubusercontent.com/rjdev-X/ytdlp-core/main/docs/assets/banner.png" alt="ytdlp-core: video and audio downloader for YouTube and 1,800+ sites, powered by yt-dlp, as a CLI and a TypeScript library" width="100%">
</p>

<p align="center">
  <b>Download video or audio from YouTube and 1,800+ other sites at any available quality (144p to 8K, HDR, 60/120 fps),<br>from your terminal or your Node.js code.</b><br>
  Powered by yt-dlp · bundled ffmpeg · no Python · ESM, CommonJS and TypeScript
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/ytdlp-core"><img src="https://img.shields.io/npm/v/ytdlp-core?color=0a84d6&label=npm" alt="npm version"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A522.12-339933?logo=node.js&logoColor=white" alt="Node.js 22.12 or newer">
  <img src="https://img.shields.io/badge/types-TypeScript-3178c6?logo=typescript&logoColor=white" alt="TypeScript types included">
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-555" alt="Windows, macOS and Linux">
  <img src="https://img.shields.io/badge/license-MIT-e5312d" alt="MIT license">
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#command-line">Command line</a> ·
  <a href="#library">Library</a> ·
  <a href="#running-on-a-server">Servers</a> ·
  <a href="https://github.com/rjdev-X/ytdlp-core/blob/main/docs/API.md">API reference</a> ·
  <a href="https://github.com/rjdev-X/ytdlp-core/blob/main/docs/CLI.md">CLI reference</a> ·
  <a href="https://github.com/rjdev-X/ytdlp-core/blob/main/docs/TROUBLESHOOTING.md">Troubleshooting</a>
</p>

---

## What is ytdlp-core?

ytdlp-core downloads **videos, audio, GIFs and pictures** from **YouTube and 1,800+ other websites** (Vimeo, TikTok, X/Twitter,
Instagram videos, SoundCloud, Twitch and many more). You can use it:

- from the **terminal** (type one command), or
- inside your **Node.js code, bot or website** (call one function).

It handles the hard parts: it picks the best quality, joins video and audio, converts to mp3, adds subtitles, and
downloads the tools it needs (yt-dlp and ffmpeg). **No Python and no manual setup.**

## What can it download?

| Content                                                                           | Supported | How                                                                                                       |
| --------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------- |
| Video, every quality (144p to 8K, HDR, 60/120 fps)                                | Yes       | `ytdlp-core <link> -q 1080p`                                                                              |
| Audio (mp3, m4a, aac, opus, ogg, flac, wav)                                       | Yes       | `ytdlp-core <link> -f mp3`                                                                                |
| **Every format a site offers**, each as its own original file                     | Yes       | `ytdlp-core <link> --all-formats` (or `--format-ids 137,251`)                                             |
| GIFs and pictures that a site serves as a file                                    | Yes       | `ytdlp-core <link>` (saved exactly as served) or `--image`                                                |
| Thumbnails (best one, or every size)                                              | Yes       | `ytdlp-core <link> --thumbnails` / `--all-thumbnails`                                                     |
| Subtitles and captions (any language)                                             | Yes       | `ytdlp-core <link> --subs en,hi`                                                                          |
| Live streams, playlists, channels, search results                                 | Yes       | `--live`, or just paste the playlist/channel link                                                         |
| Photo galleries and image-only posts (Instagram photos, Pinterest, Flickr albums) | **No**    | ytdlp-core is built on yt-dlp, which downloads video and audio. For galleries use a tool like gallery-dl. |
| DRM-protected video (Netflix-style)                                               | **No**    | Never. ytdlp-core does not break DRM.                                                                     |

Everything a site gives yt-dlp is available through `--list` (see all formats), `--all-formats` (get them all) and
`--native` / `--ytdlp-arg` (use any yt-dlp feature).

## Quick start

```bash
npx @rjdev-x/ytdlp-core https://youtu.be/aqz-KE-bpKQ
```

The video is saved in your current folder. More:

```bash
npx @rjdev-x/ytdlp-core <link> -q 1080p            # choose a quality
npx @rjdev-x/ytdlp-core <link> -f mp3              # audio only, as mp3
npx @rjdev-x/ytdlp-core search "lofi hip hop"      # search YouTube
```

## Install

Pick your system. You only need **Node.js 22.12 or newer** (install the "LTS" version).

| System                         | 1. Install Node.js                                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| **Windows** (PowerShell / CMD) | `winget install OpenJS.NodeJS.LTS` (or download from nodejs.org), then reopen the terminal                                     |
| **macOS**                      | `brew install node` (or download from nodejs.org)                                                                              |
| **Ubuntu / Debian**            | `curl -fsSL https://deb.nodesource.com/setup_22.x \| sudo -E bash - && sudo apt-get install -y nodejs`                         |
| **Fedora / RHEL**              | `sudo dnf install nodejs` (needs version 22+; otherwise use nvm below)                                                         |
| **Arch / Manjaro**             | `sudo pacman -S nodejs npm`                                                                                                    |
| **Alpine**                     | `apk add nodejs npm`                                                                                                           |
| **Any Linux / macOS (nvm)**    | `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh \| bash`, reopen the terminal, then `nvm install 22` |
| **Docker**                     | `FROM node:22`                                                                                                                 |

Then, on every system:

```bash
node --version                 # must show v22.12 or higher
npm install -g @rjdev-x/ytdlp-core        # installs the "ytdlp-core" command
ytdlp-core --version
ytdlp-core doctor                # checks that everything works
```

Or without installing anything globally: `npx @rjdev-x/ytdlp-core <link>`. To use it in a project: `npm install @rjdev-x/ytdlp-core`.

Step-by-step help for Windows PowerShell, macOS, Ubuntu, Raspberry Pi, WSL and Docker is in the
**[Install guide](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/INSTALL.md)**.

> **Not supported:** Termux on plain Android, and the browser / Cloudflare Workers / Vercel Edge (no way to run programs there).

### Working on the source code (VS Code)

```bash
npm install     # installs everything, builds the project and downloads the yt-dlp engine
npm start       # starts ytdlp-core (interactive questions). Or: npm start -- <link> -q 720p
```

That is all. In VS Code you can also press **F5** (runs setup and starts ytdlp-core) or use **Terminal > Run Task**.

## Use it from the terminal

Replace `<link>` with a video, audio, GIF, playlist or channel link.

| I want to...                      | Command                                                        |
| --------------------------------- | -------------------------------------------------------------- |
| Download the best quality         | `ytdlp-core <link>`                                            |
| Choose a quality                  | `ytdlp-core <link> -q 720p` (also `1080p`, `4k`, `8k`, `144p`) |
| Get HDR when available            | `ytdlp-core <link> -q 2160p --hdr`                             |
| Download only audio               | `ytdlp-core <link> -a`                                         |
| Save as mp3 (better sound)        | `ytdlp-core <link> -f mp3 -b 320k`                             |
| Save into a folder                | `ytdlp-core <link> -o ./downloads`                             |
| See all available formats         | `ytdlp-core <link> --list`                                     |
| Save **every** format, separately | `ytdlp-core <link> --all-formats -o ./everything`              |
| Save only chosen formats          | `ytdlp-core <link> --format-ids 137,251`                       |
| Save a GIF or picture             | `ytdlp-core <link>` (or `--image`)                             |
| Save the thumbnail(s)             | `ytdlp-core <link> --thumbnails` (or `--all-thumbnails`)       |
| Download subtitles                | `ytdlp-core <link> --subs en`                                  |
| Put subtitles inside the video    | `ytdlp-core <link> --subs en --subs-mode embed`                |
| Cut a part of the video           | `ytdlp-core <link> --start 1:00 --end 2:30`                    |
| Download a whole playlist         | `ytdlp-core <playlist-link>`                                   |
| Only the first 10 of a playlist   | `ytdlp-core <playlist-link> --playlist-items 1:10`             |
| Search                            | `ytdlp-core search "song name" -n 5`                           |
| See supported websites            | `ytdlp-core sites` (or `ytdlp-core sites vimeo`)               |
| Update the downloader engine      | `ytdlp-core engine --update`                                   |
| Check if everything is working    | `ytdlp-core doctor`                                            |

Run just `ytdlp-core` (no link) and it will **ask you questions step by step**. Add `--yes` to skip all questions.
Every flag is explained in the [CLI reference](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/CLI.md).

## Use it in your code or bot

```js
import { YtdlpCore } from '@rjdev-x/ytdlp-core'; // CommonJS: const { YtdlpCore } = require('@rjdev-x/ytdlp-core');

const yt = await YtdlpCore.create(); // 1. create it once
const result = await yt.download('https://youtu.be/aqz-KE-bpKQ', {
  // 2. download
  quality: '1080p',
  outputDir: './downloads',
});
console.log('Saved to', result.path);
await yt.close(); // 3. clean up when you are done
```

Complete, copy-paste guides for **Discord, Telegram and WhatsApp bots, Express APIs, queues, progress bars and
cancelling** are in the **[Project and bot guide](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/GUIDE.md)**.

### Every function, in plain words

| Function                               | What it does                                                            |
| -------------------------------------- | ----------------------------------------------------------------------- |
| `YtdlpCore.create(options)`            | Creates ytdlp-core and checks everything is ready.                      |
| `yt.getInfo(link)`                     | Title, length, thumbnails, qualities, formats and subtitles of a link.  |
| `yt.download(link, options)`           | Downloads one video, audio, GIF or picture; returns where it was saved. |
| `yt.downloadFormats(link, options)`    | Saves **every** format (or chosen ones) as separate original files.     |
| `yt.downloadThumbnails(link, options)` | Saves the thumbnail (or all thumbnails).                                |
| `yt.downloadMany([links], options)`    | Downloads many links; playlists and channels expand automatically.      |
| `yt.search(text, options)`             | Searches YouTube (or SoundCloud etc.) and returns results.              |
| `yt.getPlaylist(link)`                 | Lists every video inside a playlist or channel.                         |
| `yt.resolve(link)`                     | Tells you if a link is one video or a playlist.                         |
| `yt.stream(link, options)`             | Gives the media as a stream, without saving a file.                     |
| `yt.sites()`                           | Lists all supported websites.                                           |
| `yt.getRawInfo(link)`                  | Everything yt-dlp knows about the link (advanced).                      |
| `yt.getEngine()` / `yt.updateEngine()` | Shows the yt-dlp version in use / updates it.                           |
| `yt.close()`                           | Removes temporary files. Call it when you finish.                       |

### Examples you can copy

```js
const info = await yt.getInfo(link);
console.log(
  info.title,
  info.qualities.map((q) => q.label),
); // ['4320p', '2160p60 HDR10', '1080p', ...]

await yt.download(link, { quality: '720p' }); // video
await yt.download(link, { type: 'audio', audioFormat: 'mp3' }); // mp3
await yt.download(link, { type: 'image' }); // a picture or GIF the link serves
await yt.download(link, { quality: '2160p', hdr: true, subtitles: { languages: ['en'], mode: 'embed' } });
await yt.download(link, { range: { start: '1:00', end: '2:30' } });

await yt.downloadFormats(link, { formats: 'all', outputDir: './all' }); // every format, separate files
await yt.downloadFormats(link, { formats: ['137', '251'], outputDir: './raw' }); // only these
await yt.downloadThumbnails(link, { all: true, outputDir: './thumbs' });

const found = await yt.search('lofi hip hop', { limit: 5 });
await yt.downloadMany(
  found.entries.map((e) => e.url),
  { type: 'audio', concurrency: 3 },
);

yt.on('progress', (p) => console.log(`${p.stage}: ${p.percent.toFixed(0)}%`));
```

Errors have a `code` and a `hint` that tells you what to try:

```js
import { isYtdlpCoreError } from '@rjdev-x/ytdlp-core';
try {
  await yt.download(link);
} catch (e) {
  if (isYtdlpCoreError(e)) console.log(e.code, e.hint);
  else throw e;
}
```

### Options for `download`

| Option                            | Default          | Meaning                                                                               |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------- |
| `type`                            | `'video'`        | `'video'`, `'audio'` or `'image'`.                                                    |
| `quality`                         | `'best'`         | `'best'`, `'worst'`, `'1080p'`, `'720p60'`, `'4k'`, `'8k'`, `'144p'`...               |
| `hdr`                             | `false`          | Prefer HDR if the video has it.                                                       |
| `audioFormat`                     | `'m4a'`          | `'mp3'`, `'m4a'`, `'aac'`, `'opus'`, `'ogg'`, `'flac'`, `'wav'`, `'original'`.        |
| `container`                       | `'mp4'`          | `'mp4'`, `'mkv'` or `'webm'`.                                                         |
| `videoFormatId` / `audioFormatId` | auto             | Pick exact formats from `info.formats`.                                               |
| `outputDir`                       | current folder   | Where to save the file.                                                               |
| `filename`                        | `{title} [{id}]` | File name pattern: `{title}`, `{id}`, `{author}`, `{height}`, `{date}`, `{formatId}`. |
| `subtitles`                       | none             | `{ languages: ['en'], mode: 'file' \| 'embed' \| 'both' }`.                           |
| `range`                           | whole video      | `{ start: '1:00', end: '2:30' }` to download a part.                                  |
| `audioLanguage`                   | original         | Pick an audio language, like `'en'` or `'de'`.                                        |
| `overwrite` / `skipExisting`      | `false`          | Replace the file / skip quietly if it exists.                                         |
| `signal`                          | none             | An `AbortSignal` so you can cancel the download.                                      |

More: the [API reference](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/API.md).

### Options for `YtdlpCore.create`

| Option                     | Meaning                                                                         |
| -------------------------- | ------------------------------------------------------------------------------- |
| `proxy`                    | Use a proxy, for example `http://user:pass@host:port` or `socks5://host:1080`.  |
| `location`                 | Pretend to be in a country (for region-locked videos), like `'US'`.             |
| `username`, `password`     | Log in on sites that need an account.                                           |
| `videoPassword`            | Password for password-protected videos (for example on Vimeo).                  |
| `ffmpegPath` / `ytdlpPath` | Use your own ffmpeg or yt-dlp instead of the automatic ones.                    |
| `ytdlpChannel`             | `'stable'` (default) or `'nightly'` to get site fixes sooner.                   |
| `ytdlpAutoUpdate`          | Keep yt-dlp fresh. Default: every week.                                         |
| `tempDir`, `cacheDir`      | Where temporary files and the cache go.                                         |
| `logger`                   | Your own logger with `debug`, `info`, `warn`, `error`.                          |
| `cookies`                  | Your own cookies.txt path, `Cookie` header, or a list. Skips the cookie server. |
| `cookiesUrl`               | Cookie server to fetch YouTube sessions from, or `false` to turn it off.        |
| `cookiesApiKey`            | API key for the cookie server, if it needs one.                                 |

#### Cookie server

Without a `cookies` option, ytdlp-core fetches YouTube sessions from a cookie server (`GET <url>/api/sessions`),
so you do not have to add cookies yourself. The list is cached for five minutes. If YouTube refuses a session,
ytdlp-core switches to the next one and tells the server (`POST <url>/api/report`). If the server cannot be
reached, the bundled sessions are used.

```ts
const yt = await YtdlpCore.create({ cookiesUrl: 'https://your-server.example.com' }); // your own server
const anon = await YtdlpCore.create({ cookiesUrl: false }); // never contact a server
```

You can also set the `YTDLP_CORE_COOKIES_URL` environment variable (`off` disables it). `--anonymous` on the command
line turns off the server and every built-in session.

## Quality guide

| You type                                | You get                                  |
| --------------------------------------- | ---------------------------------------- |
| `best`                                  | The highest quality available (up to 8K) |
| `4k` / `2160p`                          | 4K. Add `60` for 60 fps: `2160p60`       |
| `8k` / `4320p`                          | 8K                                       |
| `1080p`, `720p`, `480p`, `360p`, `144p` | That exact size                          |
| `worst`                                 | The smallest file                        |

If the quality you asked for does not exist, the **next lower** one is used (add `strict: true` to get an error
instead). Videos are saved as **mp4** when possible; if the best stream cannot go into mp4 without re-encoding,
ytdlp-core saves **mkv** and tells you. HDR is used only when you ask for it, because HDR looks washed out on normal
screens. To get streams exactly as the site stores them (any codec, any container), use `--all-formats`.

## Advanced: use every yt-dlp feature

```js
await yt.download(link, { native: true, ytdlpArgs: ['--sponsorblock-remove', 'sponsor'] }); // yt-dlp does everything
await yt.download(link, { formatSelector: 'bv*[height<=1080]+ba/b' }); // your own format rule
await yt.download(link, { live: true }); // record a live stream
```

Terminal: `--native`, `--ytdlp-arg <flag>`, `--format-selector <rule>`, `--live`.

## Running on a server

ytdlp-core works on VPS servers, Docker, GitHub Actions and most Node.js panels (like Pterodactyl). It needs Node.js 22.12+,
internet access to `github.com` (to fetch yt-dlp the first time) and a writable folder. No Python.

- If your panel does not allow running programs from `/tmp`, set `YTDLP_CORE_TMPDIR=./tmp`.
- **Vercel / serverless:** installs, but is a poor fit for big downloads (short time limits, read-only disk). Use it for
  info, search and small audio; run big video jobs on a VPS.
- Some websites block server (datacenter) IP addresses. A `proxy` usually fixes that.

## If something goes wrong

Run `ytdlp-core doctor`. It checks everything and tells you what is missing.

| Problem                           | What to do                                                                              |
| --------------------------------- | --------------------------------------------------------------------------------------- |
| A site stopped working            | `ytdlp-core engine --update` (or try `--ytdlp-channel nightly`).                        |
| "ffmpeg not found"                | `npm rebuild ffmpeg-static`, or install ffmpeg and set `YTDLP_CORE_FFMPEG_PATH`.        |
| "yt-dlp not found" / can't run    | Make sure `github.com` is reachable, or install yt-dlp and set `YTDLP_CORE_YTDLP_PATH`. |
| `npm` is not recognised (Windows) | Close and reopen the terminal after installing Node.js.                                 |
| PowerShell blocks `npm`           | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, or use CMD.                  |
| `EACCES` on `npm install -g`      | Use nvm (see Install), or `npm config set prefix ~/.npm-global`.                        |
| Bot check / blocked               | Try another network or a `proxy`. Server IPs are often blocked.                         |
| Not available in your country     | Use a `proxy` in another country, or `location: 'US'`.                                  |
| Private or members-only video     | It needs a login: `username` / `password` where the site supports it.                   |

More help: [Troubleshooting](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/TROUBLESHOOTING.md).

## More documentation

| Document                                                                                   | What is inside                                           |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| [Install guide](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/INSTALL.md)           | Windows, macOS, Linux, Ubuntu, WSL, Docker, Raspberry Pi |
| [Project and bot guide](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/GUIDE.md)     | Discord, Telegram, WhatsApp, Express, queues, progress   |
| [API reference](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/API.md)               | Every function, option, type and error                   |
| [CLI reference](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/CLI.md)               | Every terminal flag and exit code                        |
| [Troubleshooting](https://github.com/rjdev-X/ytdlp-core/blob/main/docs/TROUBLESHOOTING.md) | Fixes for common problems                                |
| [Examples](https://github.com/rjdev-X/ytdlp-core/tree/main/examples)                       | Ready-to-run code (ESM, CommonJS, TypeScript)            |
| [Changelog](https://github.com/rjdev-X/ytdlp-core/blob/main/CHANGELOG.md)                  | What changed in each version                             |

## Legal

> [!WARNING]
> Use ytdlp-core only for content you own, public-domain or Creative Commons material, or content you have permission to
> download. Downloading other content may break a website's Terms of Service and copyright law where you live.
> ytdlp-core does not bypass DRM and is not connected to YouTube, Google or any supported website.

ytdlp-core is [MIT licensed](https://github.com/rjdev-X/ytdlp-core/blob/main/LICENSE). yt-dlp is public domain
([Unlicense](https://github.com/yt-dlp/yt-dlp/blob/master/LICENSE)); ytdlp-core downloads it at run time instead of
shipping it. The ffmpeg binaries downloaded by `ffmpeg-static` are GPL-licensed builds, installed as a separate
dependency; no ffmpeg binary is inside the ytdlp-core package. To use your own build, set `YTDLP_CORE_FFMPEG_PATH`.
