# API

```ts
import { YtdlpCore } from '@rjdev-x/ytdlp-core';
const yt = await YtdlpCore.create(options);
// … use it …
await yt.close(); // removes temporary files; call it when you are done
```

## `YtdlpCore.create(options?)`

Creates an instance. It checks your settings, login details and the yt-dlp binary up front (installing yt-dlp on first
use), so a bad path fails here instead of on the first download. `new YtdlpCore(options)` skips that and does the
same work lazily. Every option is optional.

Nothing needs to be configured for normal use: `YtdlpCore.create()` works out of the box.

| Option                            | Type                                 | Description                                                                                                           |
| --------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `username` `password` `twoFactor` | `string`                             | Account login for sites that need one. Kept in a private temporary file, never on the command line.                   |
| `videoPassword` / `netrc`         | `string` / `boolean`                 | Password-protected videos; `~/.netrc` credentials.                                                                    |
| `proxy`                           | `string`                             | HTTP(S) or SOCKS proxy URL. yt-dlp honours both; ytdlp-core's own thumbnail fetches use HTTP(S) proxies via `undici`. |
| `location`                        | `string`                             | Country code (`'US'`) for geo-bypass via `X-Forwarded-For`.                                                           |
| `impersonate`                     | `string`                             | Browser impersonation (`'chrome'`, `''` for any) for TLS-fingerprinting sites.                                        |
| `ytdlpPath`                       | `string`                             | Explicit yt-dlp binary (never updated). Otherwise `YTDLP_CORE_YTDLP_PATH`, the managed copy, then `PATH`.             |
| `ytdlpAutoInstall`                | `boolean`                            | Download yt-dlp when none is found. Default `true`.                                                                   |
| `ytdlpAutoUpdate`                 | `boolean \| 'daily' \| 'weekly'`     | Refresh the managed copy. Default `'weekly'`.                                                                         |
| `ytdlpChannel`                    | `'stable' \| 'nightly' \| 'master'`  | Release channel. Default `stable` (or `YTDLP_CORE_YTDLP_CHANNEL`).                                                    |
| `engine`                          | `'auto' \| 'ytdlp' \| 'direct'`      | Download path; `auto` = yt-dlp, except with a custom `extractor`.                                                     |
| `extractorArgs`                   | `Record<ie, Record<key, value>>`     | Any yt-dlp extractor args: `{ youtube: { player_client: ['tv', 'web'] } }`.                                           |
| `clients` `poToken` `visitorData` | `string[]` / `string`                | YouTube shortcuts for the above (`po_token` accepts `web.gvs+TOKEN` or a bare web token).                             |
| `lang`                            | `string`                             | Interface language, e.g. `'en'` (YouTube).                                                                            |
| `jsRuntime`                       | `string`                             | `name[:path]`. Default: the runtime ytdlp-core runs on (Node, Bun or Deno).                                           |
| `remoteComponents`                | `string[]`                           | yt-dlp `--remote-components` (`ejs:github`). Default none; the standalone build bundles what it needs.                |
| `ytdlpArgs`                       | `string[]`                           | Extra yt-dlp arguments for every run. Unchecked.                                                                      |
| `useYtdlpConfig`                  | `boolean`                            | Also read the user's yt-dlp config files. Default `false` (reproducible runs).                                        |
| `concurrentFragments` `rateLimit` | `number` / `string`                  | Parallel HLS/DASH fragments (default 4); per-process rate cap such as `'2M'`.                                         |
| `ffmpegPath`                      | `string`                             | Explicit ffmpeg. Otherwise `YTDLP_CORE_FFMPEG_PATH`, then ffmpeg-static, then `PATH`.                                 |
| `requestPacing`                   | `{ maxConcurrent?, minIntervalMs? }` | Pacing of yt-dlp extractions. Default 2 in flight, 300 ms apart. A rate limit pauses the instance.                    |
| `cacheDir`                        | `string \| false`                    | Where yt-dlp's cache and the managed binary live. Default: per-OS cache directory.                                    |
| `tempDir`                         | `string`                             | Temporary download files and secrets. Default: the OS temp directory.                                                 |
| `fetch`                           | `typeof fetch`                       | Custom fetch for thumbnails, the direct engine and the yt-dlp download.                                               |
| `logger`                          | `Logger`                             | `{ debug, info, warn, error }`. The library never writes to the console itself.                                       |
| `extractor`                       | `Extractor`                          | Advanced: replaces the yt-dlp extraction engine (see below).                                                          |

## Methods

### `getInfo(urlOrId, { signal }?) → Promise<VideoInfo>`

Accepts any page URL yt-dlp understands, a bare 11-character YouTube ID, or a search expression. Returns metadata
(`id, title, author, durationSec, thumbnails, chapters, subtitles, extractor, …`) and the normalised `formats` list.
DRM formats and storyboards are already removed. It also returns:

- `qualities`: one entry per `(resolution, fps, dynamic range)`, best first, e.g.
  `{ label: '2160p60 HDR10', height: 2160, fps: 60, hdr: true, dynamicRange: 'HDR10', codecs: ['av01','vp9'], formatIds, estSizeBytes }`.
- `audioQualities`: audio streams, best first, e.g. `{ label: '133kbps opus', id: '251', … }`.

Each `MediaFormat` has `id` (yt-dlp `format_id`), `protocol` (`https`, `m3u8_native`, `http_dash_segments`, …),
`container`, `vcodec`/`acodec`, `width`/`height`/`fps`, `dynamicRange`, `bitrate`, `contentLength`, `audioTrack`, and
`httpHeaders`. Sources that omit resolution or codecs are still downloadable.

### `getRawInfo(urlOrId) → Promise<Record<string, unknown>>`

yt-dlp's complete info dict (every field the site offers: `formats`, `subtitles`, `heatmap`, `comment_count`, …).

### `resolve(urlOrId, { playlist?, items?, signal? }) → Promise<ResolvedTarget>`

One request that answers "video or playlist?": `{ kind: 'video', info }` or `{ kind: 'playlist', playlist }`.

### `getPlaylist(urlOrId, { items?, signal? }) → Promise<PlaylistInfo>`

Playlists, channels, tabs, albums, user pages and search results: `{ id, title, author?, entries: [{ id, url, title, author?, durationSec? }] }`.
Nested tabs are flattened and de-duplicated. `items` is yt-dlp's `--playlist-items` spec (`1:10,15`).

### `search(query, { limit = 10, site = 'youtube', signal? }) → Promise<PlaylistInfo>`

`site`: `youtube`, `youtubedate`, `soundcloud`, `niconico`, `google`, `yahoo`, `bilibili`, `bandcamp`, or any yt-dlp
`…search` prefix.

### `sites() → Promise<string[]>`

Every extractor of the installed yt-dlp (about 1,800).

### `download(urlOrInfo, options?) → Promise<DownloadResult>`

| Option                          | Default                       | Description                                                                                                   |
| ------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `type`                          | `'video'`                     | `'video'` (merged with audio) or `'audio'`. Audio-only sources download as audio automatically.               |
| `quality`                       | `'best'`                      | `'best'`, `'worst'`, `'4320p'`, `'8k'`, `'1080p'`, `'720p60'`, `'1080p120'`, `'144p'`. Falls back downward.   |
| `strict`                        | `false`                       | Throw instead of falling back to a lower quality.                                                             |
| `hdr`                           | `false`                       | Prefer HDR streams (HDR10, HLG, Dolby Vision).                                                                |
| `container`                     | `'mp4'`                       | `'mp4'`, `'mkv'` or `'webm'`. Switches to mkv when the codecs can't be copied into the container.             |
| `codecPreference`               | per container                 | For example `['av01', 'vp9', 'hevc', 'avc1']`.                                                                |
| `allowTranscode`                | `false`                       | Re-encode (slow) instead of switching to mkv.                                                                 |
| `audioFormat`                   | `'m4a'`                       | `'mp3'`, `'m4a'`, `'aac'`, `'opus'`, `'ogg'`, `'flac'`, `'wav'`, or `'original'` (untouched, no ffmpeg).      |
| `audioBitrate`                  | `'192k'`                      | Used when transcoding.                                                                                        |
| `audioLanguage`                 | original track                | For multi-language videos, e.g. `'en'`, `'de'`.                                                               |
| `videoFormatId` `audioFormatId` | —                             | Exact formats from `info.formats` (v1's `videoItag`/`audioItag` still work).                                  |
| `subtitles`                     | —                             | `{ languages: ['en','de'], auto?, mode?: 'file' \| 'embed' \| 'both' }`. Files are `<name>.<lang>.srt`.       |
| `range`                         | —                             | `{ start?: '1:00' \| 60, end?: '2:30' }`. Trims with stream copy, so cuts land on keyframes.                  |
| `outputDir`                     | `process.cwd()`               | Destination folder; created if needed.                                                                        |
| `filename`                      | `'{title} [{id}]'`            | Tokens: `{title} {id} {author} {channel} {extractor} {height} {fps} {quality} {formatId} {date} {container}`. |
| `overwrite` / `skipExisting`    | `false`                       | Replace an existing file / return `{ skipped: true }` instead of throwing `FileExistsError`.                  |
| `embedMetadata`                 | `true`                        | Title, artist, date, description, URL, and chapters.                                                          |
| `embedThumbnail`                | audio: `true`, video: `false` | Cover art (mp4, mkv, m4a, mp3, flac).                                                                         |
| `native`                        | `false`                       | Let yt-dlp perform the whole download and post-processing.                                                    |
| `formatSelector`                | —                             | Raw yt-dlp `-f` expression; implies `native`.                                                                 |
| `live`                          | —                             | `true` or `{ fromStart: true }` to record a live stream (native mode). Live streams are refused otherwise.    |
| `ytdlpArgs`                     | —                             | Extra yt-dlp arguments for this download. With `native`, this unlocks SponsorBlock, split chapters, and more. |
| `engine`                        | instance setting              | Per-download `'ytdlp'` or `'direct'`.                                                                         |
| `chunkSize` / `retries`         | 10 MiB / `5`                  | HTTP chunk size (`--http-chunk-size`) and retries.                                                            |
| `signal`                        | —                             | `AbortSignal`. Aborting stops yt-dlp and ffmpeg (and their children); temp files are removed.                 |
| `onProgress`                    | —                             | Per-download progress callback.                                                                               |

`DownloadResult`: `{ path, sizeBytes, container, video?, audio?, subtitleFiles?, info, durationMs, warnings, skipped? }`.

How a download runs (pipeline mode): the video and audio tracks download in parallel through yt-dlp, from the info
ytdlp-core already extracted (so nothing is extracted twice), into a temp folder. ffmpeg merges or converts them and the
result is moved into place. If a stream URL expires mid-download, ytdlp-core extracts again and resumes. In `native` mode
yt-dlp does all of this itself.

### `downloadFormats(urlOrInfo, options?) → Promise<FormatDownloadResult[]>`

Saves formats exactly as the site serves them: every resolution, codec, audio track and picture, each as its own file
(no merging, no re-encoding). Great for archiving or picking by hand.

| Option                       | Default                             | Description                                                                       |
| ---------------------------- | ----------------------------------- | --------------------------------------------------------------------------------- |
| `formats`                    | `'all'`                             | `'all'`, or a list of format ids from `info.formats`.                             |
| `kinds`                      | all kinds                           | Only these when `formats` is `'all'`: `'video'`, `'audio'`, `'muxed'`, `'image'`. |
| `outputDir` / `filename`     | cwd / `{title} [{id}] [{formatId}]` | Destination and name pattern (extra token `{kind}`).                              |
| `overwrite` / `skipExisting` | `false`                             | As for `download`.                                                                |
| `concurrency`                | `2`                                 | Parallel downloads.                                                               |

Each result is `{ format, ok, path?, sizeBytes?, skipped?, error? }`; one failing format does not stop the rest.

### `downloadThumbnails(urlOrInfo, { all?, outputDir?, filename?, overwrite?, signal? }) → Promise<ThumbnailDownloadResult[]>`

Saves the best thumbnail, or every size and format the site lists with `all: true`. Results: `{ path, url, width, height, sizeBytes }`.

### Pictures and GIFs

Links that serve a picture or GIF file (direct image links, GIF sites that yt-dlp supports) are downloaded **exactly as served**
with `download(link)`; `type: 'image'` forces it. `MediaFormat.kind` is `'image'` for these, and `DownloadResult.image` holds the format.
Photo galleries that yt-dlp does not handle (Instagram photo posts, Pinterest, Flickr albums) are not supported.

### `stream(urlOrInfo, { type?, quality?, formatId?, audioLanguage?, signal? }) → Promise<Readable & { format, info }>`

Streams a single format without ffmpeg (through yt-dlp's stdout, or the direct engine). With the default
`type: 'audio'` you get the best audio as served; `type: 'video'` gives a combined stream.

### `downloadMany(inputs, { concurrency = 2, playlist?, playlistItems?, onItemDone, ...downloadOptions })`

Downloads several links; playlist, channel and search links expand into their videos and duplicates are skipped.
A failure in one item doesn't stop the others; each result is `{ input, ok, result?, error? }`.

### `getEngine()` / `updateEngine({ force? })` / `resolveFfmpeg()` / `describeExtractor()`

Report or update the yt-dlp binary (`{ path, source, version }`), which ffmpeg is used, and the engine's settings.
`ytdlp-core doctor` and `ytdlp-core engine` use them.

## Events

```ts
yt.on('progress', (e: ProgressEvent) => {}); // { videoId, stage, bytes, total?, percent, speedBps?, etaSec? }
yt.on('warning', (w) => {}); // { videoId?, code, message } — quality fallback, container switch, missing subtitles
yt.on('retry', (r) => {}); // { videoId?, stage, attempt, reason, delayMs }
```

`stage` is one of `video`, `audio`, `merge`, `convert` or `done`. Events are throttled to about 10 per second.

## Errors

All errors extend `YtdlpCoreError` and have `code`, `message` and `hint`. Check them with `isYtdlpCoreError(err, code?)`.
That check works across the ESM and CJS copies of the package, which `instanceof` doesn't. yt-dlp's wording is mapped
onto these classes; its raw stderr is in `error.details.stderr`.

| Class                                                                                                                                                                                                                     | `code`                                             | CLI exit |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | -------- |
| `InvalidUrlError`, `InvalidArgumentError`                                                                                                                                                                                 | `INVALID_URL`, `INVALID_ARGUMENT`                  | 2        |
| `VideoUnavailableError`, `PrivateVideoError`, `AgeRestrictedError`, `RegionBlockedError`, `MembersOnlyError`, `AuthRequiredError`, `DrmProtectedError`, `UnsupportedUrlError`, `LiveStreamError`, `NoSuitableFormatError` | …                                                  | 3        |
| `NetworkError`, `BotCheckError`, `RateLimitedError`, `PoTokenError`                                                                                                                                                       | `NETWORK`, `BOT_CHECK`, `RATE_LIMITED`, `PO_TOKEN` | 4        |
| `FfmpegNotFoundError`, `FfmpegError`                                                                                                                                                                                      | `FFMPEG_NOT_FOUND`, `FFMPEG_FAILED`                | 5        |
| `YtDlpNotFoundError`                                                                                                                                                                                                      | `YTDLP_NOT_FOUND`                                  | 6        |
| `FileExistsError`, `ExtractorError`, `YtDlpError`                                                                                                                                                                         | `FILE_EXISTS`, `EXTRACTOR`, `YTDLP_FAILED`         | 1        |
| `AbortError`                                                                                                                                                                                                              | `ABORTED`                                          | 130      |

## Custom extraction engine

yt-dlp sits behind one interface. To use another engine, pass `extractor`:

```ts
interface Extractor {
  readonly name: string;
  getVideo(input: string, options?: { signal?: AbortSignal }): Promise<ExtractedVideo>; // { info, raw? }
  getPlaylist(input: string, options?: { signal?; items? }): Promise<PlaylistInfo>;
  resolve?(input: string, options?): Promise<ExtractedTarget>; // optional "video or playlist?" in one call
  search?(query: string, options?): Promise<PlaylistInfo>;
  listSites?(signal?: AbortSignal): Promise<string[]>;
  describe(): Promise<Record<string, string>>;
}
```

Custom engines download through the `direct` engine, so their formats need an `https` `url` (and optional
`httpHeaders`). Selection, ffmpeg processing and the CLI then work unchanged.

## Migrating from 1.x

- `youtubei.js` is gone; downloads and extraction run on yt-dlp. `poTokenProvider` is replaced by a static
  `poToken` plus yt-dlp's PO-token provider plugins; `DEFAULT_CLIENTS`/`clients` now name yt-dlp player clients.
- `MediaFormat.itag` (number) became `id` (string, yt-dlp `format_id`); `QualityOption.itags` is `formatIds`,
  `AudioQualityOption.itag` is `id`. `videoItag`/`audioItag` options still work for numeric ids.
- `Extractor` takes URLs instead of video IDs and returns raw yt-dlp info instead of per-request headers.
- Bare IDs still work, but any supported URL is accepted too. `getInfo` on a playlist throws; use `resolve`.
- `QualityOption.hdr` now has a companion `dynamicRange` (`HDR10`, `HLG`, `DV`, …), and HDR labels read `2160p60 HDR10`.
