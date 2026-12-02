# ytdlp-core

## Unreleased

### Added

- Cookie server: without a `cookies` option, YouTube sessions are fetched from a cookie server
  (`cookiesUrl`, `cookiesApiKey`, `YTDLP_CORE_COOKIES_URL`), cached for five minutes, rotated when refused and
  reported back to the server. The bundled sessions remain the fallback when the server is unreachable.

## 2.0.0 - 2026-11-29

**ytdlp-core now runs on yt-dlp instead of youtubei.js.** Every site yt-dlp supports (about 1,800) works with the same
API and flags, and YouTube fixes arrive with yt-dlp releases instead of a ytdlp-core release.

### Added

- yt-dlp engine: a verified standalone binary is installed on first use, kept fresh (weekly by default), and can be
  pinned (`ytdlpPath`, `YTDLP_CORE_YTDLP_PATH`) or moved to `nightly`/`master`. `ytdlp-core engine [--update]`.
- Every quality: 144p up to 8K (4320p), 24/25/30/48/50/60/120 fps, HDR10 / HLG / Dolby Vision (`dynamicRange`), HEVC
  and VP8 alongside H.264, VP9 and AV1; muxed and video-only streams compete on resolution.
- Any site: page URLs, search expressions (`ytsearch5:`, `scsearch:`), channels, albums and user pages.
  New `ytdlp-core search`, `ytdlp-core sites`, `resolve()`, `search()`, `sites()`, `getRawInfo()`.
- HLS, DASH and other fragmented protocols through yt-dlp; sources without resolution or codec info; audio-only sources.
- Subtitles (`--subs`, `--auto-subs`, `--subs-mode file|embed|both`), `aac` and `ogg` audio, HEVC `hvc1` tagging in mp4.
- Accounts and access: `--username/--password/--twofactor` (via a private config file, never argv), `--netrc`,
  `--video-password`, `--impersonate`, `--location`, SOCKS proxies, `--extractor-args`.
- `--native` / `formatSelector` / `--ytdlp-arg`: hand a whole download to yt-dlp and use any of its features
  (SponsorBlock, split chapters, sections, live streams with `--live`).
- Hosting robustness: read-only filesystems fall back to a temp cache dir; `YTDLP_CORE_TMPDIR` / `YTDLP_CORE_CACHE_DIR`.
- `close()` / `Symbol.asyncDispose` remove temporary files.

- GIFs and pictures: links that serve an image file are saved as served (`type: 'image'`, automatic for image-only links);
  `MediaFormat.kind` can be `'image'`.
- `downloadFormats()` / `--all-formats` / `--format-ids`: every format (or chosen ones) as separate original files.
- `downloadThumbnails()` / `--thumbnails` / `--all-thumbnails`.
- One-command setup: `npm install` builds the project and downloads the yt-dlp engine; `npm start` runs ytdlp-core;
  `npm run setup` repeats it. VS Code tasks and an F5 launch configuration are included.
- New docs: `docs/INSTALL.md` (every platform) and `docs/GUIDE.md` (projects and bots).

### Changed (breaking)

- `MediaFormat.itag` → `id` (yt-dlp `format_id`); `QualityOption.itags` → `formatIds`; `AudioQualityOption.itag` → `id`.
  `videoItag`/`audioItag`/`--itag-*` remain as aliases for numeric ids.
- `Extractor` takes URLs and returns raw yt-dlp info; `poTokenProvider` and the InnerTube client list are gone
  (`poToken`/`visitorData`/`clients` map to yt-dlp's YouTube extractor arguments).
- `getInfo()` rejects playlist links; use `resolve()`.
- HDR labels name the transfer function (`2160p60 HDR10`).

### Removed

- The `youtubei.js` dependency and its client, player, PO-token and playability code.

## 1.1.0 - 2026-10-25

- Add default playback sessions.
- Restore TV and WEB_EMBEDDED playback clients and fill missing TV metadata from WEB.
- Wait for required prerolls and preserve playback timing when refreshing stream URLs.
- Fix proxy requests that receive native Node.js `Request` objects.
- Minify distributed JavaScript while preserving public error names.
- Shorten documentation and code comments.

## 1.0.1 - 2026-10-25

- Normalize the CLI executable path in the npm package metadata.

## 1.0.0 - 2026-10-25

- Initial release: library (`YtdlpCore`) and CLI (`ytdlp-core`).
- Quality detection from real availability; `best` / `worst` / `NNNp[fps]` selectors with nearest-lower fallback.
- Video+audio merging by stream copy with codec ↔ container matching (mp4 → mkv switch, optional transcode).
- Audio to mp3 / m4a / opus / flac / wav / original; trimming; metadata, chapters and cover art.
- Chunked ranged downloads with retry, backoff, stall detection, URL refresh on 403, resume and cancellation.
- Bundled ffmpeg via ffmpeg-static with resolution chain and clear errors.
- Interactive wizard, scriptable flags, `--list`, `--json`, playlists with concurrency, `doctor`.
- ESM + CommonJS + TypeScript declarations.
- Extraction hardening: YouTube-issued visitor sessions (never cached), VISIONOS-first client order, fresh
  session after bot checks, one retry per client on network blips, 30 s request deadlines, throttled
  (unsolved `n`) URLs used only as a last resort, client switch + resume when a stream is refused (403),
  expired URLs refreshed before downloading.
- Request pacing (shared governor: 2 in flight, 300 ms apart, instance-wide pause on 429/Retry-After), extraction
  cache reused across getInfo/download/retries, session renewals capped at one a minute, `RATE_LIMITED` error.
- Audio sources ranked by codec efficiency (Opus preferred over AAC of similar bitrate).
