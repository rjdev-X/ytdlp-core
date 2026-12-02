# CLI

```bash
npm i -g @rjdev-x/ytdlp-core   # or: npx @rjdev-x/ytdlp-core …
```

The first run downloads a verified standalone [yt-dlp](https://github.com/yt-dlp/yt-dlp) into ytdlp-core's cache (see
`ytdlp-core engine`). Every site yt-dlp supports works with the same flags.

## Commands

| Invocation                          | Behaviour                                                                                            |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `ytdlp-core`                        | Interactive wizard: link → video or audio → quality → container/format → folder → extras → download  |
| `ytdlp-core <url>…`                 | Wizard from the quality step onward                                                                  |
| `ytdlp-core <url> -q 1080p -o ./dl` | No prompts. Any selection flag turns the wizard off.                                                 |
| `ytdlp-core <url> --yes`            | No prompts; defaults for anything not given                                                          |
| `ytdlp-core <url> --list`           | Print qualities, formats (id, protocol, codec, size) and subtitles, then exit                        |
| `ytdlp-core <url> --json`           | Print ytdlp-core's normalized info as JSON, then exit                                                |
| `ytdlp-core <url> --raw`            | Print yt-dlp's complete info dict as JSON, then exit                                                 |
| `ytdlp-core <playlist/channel-url>` | Download everything in it (asks once for shared settings)                                            |
| `ytdlp-core search <words…>`        | Search a site and list results (`-n 10`, `--site youtube\|soundcloud\|niconico\|bilibili\|bandcamp`) |
| `ytdlp-core sites [filter]`         | List every supported site (`--json` for scripts)                                                     |
| `ytdlp-core engine`                 | Show the yt-dlp in use; `--update` fetches the latest release, `--force` reinstalls                  |
| `ytdlp-core doctor`                 | Environment report for bug reports (`--offline` skips the network checks)                            |

Inputs can be page URLs, a bare YouTube video or playlist ID, or yt-dlp search expressions (`ytsearch5:lofi`,
`scsearch3:ambient`). Without a TTY (CI, pipes) the CLI never prompts, and progress is printed as plain lines.
The saved file path goes to stdout; everything else goes to stderr, so `path=$(ytdlp-core <url> -q 720p)` works.

## Selection

| Flag                                               | Description                                                                                                                            |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `-q, --quality <q>`                                | `best` (default), `worst`, `4320p`/`8k`, `2160p`/`4k`, `1440p`, `1080p`, `720p60`, `1080p120`, `144p`. Falls back downward             |
| `--hdr`                                            | Prefer HDR streams (HDR10, HLG, Dolby Vision)                                                                                          |
| `--strict`                                         | Fail instead of falling back to a lower quality                                                                                        |
| `-a, --audio`                                      | Audio only                                                                                                                             |
| `-f, --format <fmt>`                               | Audio format: `mp3`, `m4a`, `aac`, `opus`, `ogg`, `flac`, `wav`, `original` (implies `--audio`)                                        |
| `-b, --audio-bitrate <rate>`                       | Bitrate when converting, e.g. `128k`, `192k` (default), `320k`                                                                         |
| `-c, --container <c>`                              | `mp4` (default), `mkv`, `webm`                                                                                                         |
| `--allow-transcode`                                | Re-encode instead of switching to mkv when codecs don't fit                                                                            |
| `--format-id-video <id>`, `--format-id-audio <id>` | Exact formats from `--list` (`--itag-video`/`--itag-audio` still work)                                                                 |
| `--lang <code>`                                    | Audio track for multi-language videos, e.g. `en`, `de`                                                                                 |
| `--start <t>`, `--end <t>`                         | Trim, e.g. `90`, `1:30`, `01:02:03.5`                                                                                                  |
| `--subs <langs>`                                   | Subtitles: `en,de`, `en.*` or `all`. Saved as `<name>.<lang>.srt`                                                                      |
| `--auto-subs`, `--subs-mode file\|embed\|both`     | Include machine captions; save as files (default), embed in the video, or both                                                         |
| `-o, --output <dir>`                               | Output folder (default: current folder)                                                                                                |
| `-n, --filename <template>`                        | Default `{title} [{id}]`. Tokens: `{title} {id} {author} {channel} {extractor} {height} {fps} {quality} {formatId} {date} {container}` |
| `--overwrite` / `--skip-existing`                  | When the output exists (default: stop with an error)                                                                                   |
| `--no-embed` / `--no-thumbnail`                    | Don't embed metadata and thumbnail / don't embed the thumbnail only                                                                    |

## Playlists

| Flag                      | Description                                                                    |
| ------------------------- | ------------------------------------------------------------------------------ |
| `--playlist`              | For links with both a video and a playlist, download the playlist              |
| `--playlist-items <spec>` | Only these items, yt-dlp syntax: `1:10`, `1,3,5`, `-5:` (implies `--playlist`) |
| `--concurrency <n>`       | Parallel downloads (default 2, max 16)                                         |

## Access: accounts and network

| Flag                                      | Description                                                                                    |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `--username`, `--password`, `--twofactor` | Account login where the site supports it (`YTDLP_CORE_PASSWORD` also works). Never put on argv |
| `--video-password <pw>`                   | Password-protected videos (Vimeo, …)                                                           |
| `--netrc`                                 | Credentials from `~/.netrc`                                                                    |
| `--proxy <url>`                           | HTTP(S) or SOCKS proxy (default: `HTTPS_PROXY` / `HTTP_PROXY`)                                 |
| `--location <cc>`                         | Pretend to be in this country (geo-bypass), e.g. `US`                                          |
| `--impersonate <client>`                  | Browser TLS impersonation for sites that fingerprint clients, e.g. `chrome`                    |
| `--po-token <t>`, `--visitor-data <d>`    | YouTube Proof-of-Origin token (`web.gvs+TOKEN` or bare) and the visitor data it belongs to     |
| `--client <names>`                        | YouTube player clients, comma-separated: `tv`, `web_safari`, `mweb`, `ios`, …                  |
| `--extractor-args <IE:key=val;key=val>`   | Any yt-dlp extractor argument (repeatable)                                                     |

## Engine

| Flag                           | Description                                                                                                |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `--engine auto\|ytdlp\|direct` | Download path. `auto` = yt-dlp; `direct` uses ytdlp-core's own ranged HTTP downloader (plain https only)   |
| `--native`                     | yt-dlp does the whole download: selection, merge and post-processing                                       |
| `--format-selector <expr>`     | A raw yt-dlp `-f` expression such as `bv*[height<=1080]+ba/b` (implies `--native`)                         |
| `--ytdlp-arg <arg>`            | Pass one raw argument to yt-dlp (repeatable); with `--native` this unlocks SponsorBlock, split chapters, … |
| `--live`, `--live-from-start`  | Record a live stream (native mode). Without this, live streams are refused                                 |
| `--ytdlp-path <file>`          | Use this yt-dlp binary                                                                                     |
| `--ytdlp-channel <c>`          | `stable` (default), `nightly` or `master`                                                                  |
| `--no-auto-update`             | Don't refresh the managed yt-dlp automatically                                                             |
| `--js-runtime <name[:path]>`   | JavaScript runtime for YouTube challenges (default: the Node.js running ytdlp-core)                        |
| `--rate-limit <rate>`          | Cap each download, e.g. `2M`                                                                               |
| `--fragments <n>`              | Parallel fragments for HLS/DASH (default 4)                                                                |

## General

| Flag                      | Description                            |
| ------------------------- | -------------------------------------- |
| `-y, --yes`               | Never prompt                           |
| `-v, --verbose`           | Debug logs, yt-dlp output, full errors |
| `--version`, `-h, --help` |                                        |

## Exit codes

| Code | Meaning                                                                                                                    |
| ---- | -------------------------------------------------------------------------------------------------------------------------- |
| 0    | Success                                                                                                                    |
| 1    | Other error (file exists, extractor broke, yt-dlp failed, …)                                                               |
| 2    | Invalid arguments or URL                                                                                                   |
| 3    | Unavailable, private, age-restricted, region-blocked, members-only, login required, DRM, unsupported site, live, no format |
| 4    | Network error, rate limit, bot check, or PO token required                                                                 |
| 5    | ffmpeg missing or failed                                                                                                   |
| 6    | yt-dlp missing or could not be installed                                                                                   |
| 130  | Cancelled (Ctrl+C)                                                                                                         |

For playlists, the exit code is 0 only when every video succeeded. Otherwise it is the code of the first failure.

## Ctrl+C

The first Ctrl+C cancels: yt-dlp and ffmpeg (and their children) are stopped and temp files are deleted.
A second Ctrl+C exits immediately.

## Environment variables

| Variable                       | Effect                                                             |
| ------------------------------ | ------------------------------------------------------------------ |
| `YTDLP_CORE_YTDLP_PATH`        | Use this yt-dlp instead of the managed copy                        |
| `YTDLP_CORE_YTDLP_CHANNEL`     | `stable`, `nightly` or `master`                                    |
| `YTDLP_CORE_FFMPEG_PATH`       | Use this ffmpeg instead of the bundled one                         |
| `YTDLP_CORE_CACHE_DIR`         | Where yt-dlp and its cache live (default: per-OS cache folder)     |
| `YTDLP_CORE_TMPDIR`            | Temp folder for yt-dlp's self-extraction (for `noexec` `/tmp`)     |
| `YTDLP_CORE_PASSWORD`          | Account password (keeps it out of shell history)                   |
| `FFMPEG_BINARIES_URL`          | Mirror that ffmpeg-static downloads its binary from during install |
| `HTTPS_PROXY` / `HTTP_PROXY`   | Default proxy                                                      |
| `YTDLP_CORE_NO_UPDATE_CHECK=1` | Turn off the daily "newer version available" check                 |
| `NO_COLOR=1`                   | Plain output                                                       |
