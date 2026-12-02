export type ErrorCode =
  | 'INVALID_URL'
  | 'INVALID_ARGUMENT'
  | 'VIDEO_UNAVAILABLE'
  | 'AGE_RESTRICTED'
  | 'PRIVATE_VIDEO'
  | 'REGION_BLOCKED'
  | 'MEMBERS_ONLY'
  | 'LIVE_STREAM'
  | 'BOT_CHECK'
  | 'RATE_LIMITED'
  | 'PO_TOKEN'
  | 'UNSUPPORTED_URL'
  | 'AUTH_REQUIRED'
  | 'DRM_PROTECTED'
  | 'YTDLP_NOT_FOUND'
  | 'YTDLP_FAILED'
  | 'NO_SUITABLE_FORMAT'
  | 'FFMPEG_NOT_FOUND'
  | 'FFMPEG_FAILED'
  | 'NETWORK'
  | 'FILE_EXISTS'
  | 'EXTRACTOR'
  | 'ABORTED';

export interface YtdlpCoreErrorOptions {
  hint?: string;
  cause?: unknown;
  details?: Record<string, unknown>;
}

/** Check code across module systems; instanceof may use a different class copy. */
export class YtdlpCoreError extends Error {
  readonly code: ErrorCode;

  readonly hint?: string;
  readonly details?: Record<string, unknown>;

  constructor(code: ErrorCode, message: string, options: YtdlpCoreErrorOptions = {}) {
    super(message, options.cause === undefined ? undefined : { cause: options.cause });
    this.name = new.target.name;
    this.code = code;
    if (options.hint !== undefined) this.hint = options.hint;
    if (options.details !== undefined) this.details = options.details;
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      hint: this.hint,
      details: this.details,
    };
  }
}

export class InvalidUrlError extends YtdlpCoreError {
  constructor(input: string, options: YtdlpCoreErrorOptions = {}) {
    super('INVALID_URL', `Not a valid media URL or ID: ${input}`, {
      hint: 'Pass a link to a video/audio/playlist page, a YouTube video ID, or a yt-dlp search like ytsearch5:query.',
      ...options,
    });
  }
}

export class UnsupportedUrlError extends YtdlpCoreError {
  constructor(input: string, options: YtdlpCoreErrorOptions = {}) {
    super('UNSUPPORTED_URL', `No extractor supports this URL: ${input}`, {
      hint:
        'Run `ytdlp-core sites` to see supported sites, update the engine (`ytdlp-core engine --update`), ' +
        'or check that the link points at a page with media on it.',
      ...options,
    });
  }
}

export class AuthRequiredError extends YtdlpCoreError {
  constructor(message = 'This content requires you to be signed in', options: YtdlpCoreErrorOptions = {}) {
    super('AUTH_REQUIRED', message, {
      hint:
        'Pass cookies from a signed-in browser (--cookies cookies.txt or --cookies-from-browser chrome), ' +
        'or --username/--password, --netrc, or --video-password where the site supports them.',
      ...options,
    });
  }
}

export class DrmProtectedError extends YtdlpCoreError {
  constructor(message = 'This video is DRM-protected', options: YtdlpCoreErrorOptions = {}) {
    super('DRM_PROTECTED', message, {
      hint: 'DRM-protected streams cannot be downloaded.',
      ...options,
    });
  }
}

export class YtDlpNotFoundError extends YtdlpCoreError {
  constructor(message = 'yt-dlp binary not found', options: YtdlpCoreErrorOptions = {}) {
    super('YTDLP_NOT_FOUND', message, {
      hint:
        'Let ytdlp-core download it (needs internet access to github.com), or install yt-dlp on PATH, ' +
        'or set YTDLP_CORE_YTDLP_PATH / --ytdlp-path to the executable.',
      ...options,
    });
  }
}

export class YtDlpError extends YtdlpCoreError {
  constructor(message: string, options: YtdlpCoreErrorOptions = {}) {
    super('YTDLP_FAILED', message, {
      hint: "Update the engine (`ytdlp-core engine --update`) and re-run with --verbose to see yt-dlp's output.",
      ...options,
    });
  }
}

export class InvalidArgumentError extends YtdlpCoreError {
  constructor(message: string, options: YtdlpCoreErrorOptions = {}) {
    super('INVALID_ARGUMENT', message, options);
  }
}

export class VideoUnavailableError extends YtdlpCoreError {
  constructor(message = 'Video unavailable', options: YtdlpCoreErrorOptions = {}) {
    super('VIDEO_UNAVAILABLE', message, {
      hint: 'Check the link in a browser; the video may have been removed.',
      ...options,
    });
  }
}

export class AgeRestrictedError extends YtdlpCoreError {
  constructor(message = 'Video is age-restricted', options: YtdlpCoreErrorOptions = {}) {
    super('AGE_RESTRICTED', message, {
      hint: 'Pass cookies from a signed-in, age-verified account (--cookies cookies.txt).',
      ...options,
    });
  }
}

export class PrivateVideoError extends YtdlpCoreError {
  constructor(message = 'Video is private', options: YtdlpCoreErrorOptions = {}) {
    super('PRIVATE_VIDEO', message, {
      hint: 'Private videos need cookies from an account that has access (--cookies cookies.txt).',
      ...options,
    });
  }
}

export class RegionBlockedError extends YtdlpCoreError {
  constructor(message = 'Video is not available in your region', options: YtdlpCoreErrorOptions = {}) {
    super('REGION_BLOCKED', message, {
      hint: 'Try a proxy in a region where the video is available (--proxy).',
      ...options,
    });
  }
}

export class MembersOnlyError extends YtdlpCoreError {
  constructor(message = 'Video is for channel members only', options: YtdlpCoreErrorOptions = {}) {
    super('MEMBERS_ONLY', message, {
      hint: 'Members-only content needs cookies from a member account (--cookies cookies.txt).',
      ...options,
    });
  }
}

export class LiveStreamError extends YtdlpCoreError {
  constructor(message = 'This is a live stream', options: YtdlpCoreErrorOptions = {}) {
    super('LIVE_STREAM', message, {
      hint: 'Pass live: true (--live) to record it, or wait until the stream has ended and been processed.',
      ...options,
    });
  }
}

export class BotCheckError extends YtdlpCoreError {
  constructor(message = 'The site asked to confirm you are not a bot', options: YtdlpCoreErrorOptions = {}) {
    super('BOT_CHECK', message, {
      hint:
        'The site refuses signed-out access from this IP (most datacenter, cloud and VPN IPs). Sign in with ' +
        '--cookies cookies.txt from a signed-in browser, or use --proxy with a residential proxy.',
      ...options,
    });
  }
}

export class RateLimitedError extends YtdlpCoreError {
  constructor(message = 'The site is rate-limiting this network', options: YtdlpCoreErrorOptions = {}) {
    super('RATE_LIMITED', message, {
      hint:
        'Wait before retrying (limits usually lift within 15-60 minutes) and lower --concurrency. ' +
        'ytdlp-core already paces its requests.',
      ...options,
    });
  }
}

export class PoTokenError extends YtdlpCoreError {
  constructor(message = 'A Proof-of-Origin token is required', options: YtdlpCoreErrorOptions = {}) {
    super('PO_TOKEN', message, {
      hint: 'Provide --po-token and --visitor-data, or install a yt-dlp PO-token provider plugin. See docs/TROUBLESHOOTING.md.',
      ...options,
    });
  }
}

export class NoSuitableFormatError extends YtdlpCoreError {
  constructor(message: string, options: YtdlpCoreErrorOptions = {}) {
    super('NO_SUITABLE_FORMAT', message, {
      hint: 'Run with --list to see the qualities and formats available for this video.',
      ...options,
    });
  }
}

export class FfmpegNotFoundError extends YtdlpCoreError {
  constructor(message = 'ffmpeg binary not found', options: YtdlpCoreErrorOptions = {}) {
    super('FFMPEG_NOT_FOUND', message, {
      hint:
        'Reinstall so ffmpeg-static can fetch its binary (npm rebuild ffmpeg-static), ' +
        'or set YTDLP_CORE_FFMPEG_PATH to an ffmpeg executable, or install ffmpeg on PATH.',
      ...options,
    });
  }
}

export class FfmpegError extends YtdlpCoreError {
  constructor(message: string, options: YtdlpCoreErrorOptions = {}) {
    super('FFMPEG_FAILED', message, {
      hint: 'Re-run with --verbose and include the ffmpeg output when reporting an issue.',
      ...options,
    });
  }
}

export class NetworkError extends YtdlpCoreError {
  constructor(message: string, options: YtdlpCoreErrorOptions = {}) {
    super('NETWORK', message, {
      hint: 'Check your connection. If it keeps failing, the site may be rate-limiting this IP; try --proxy or --cookies.',
      ...options,
    });
  }
}

export class FileExistsError extends YtdlpCoreError {
  constructor(path: string, options: YtdlpCoreErrorOptions = {}) {
    super('FILE_EXISTS', `Output file already exists: ${path}`, {
      hint: 'Pass overwrite: true (--overwrite) or choose another filename.',
      details: { path },
      ...options,
    });
  }
}

export class ExtractorError extends YtdlpCoreError {
  constructor(message: string, options: YtdlpCoreErrorOptions = {}) {
    super('EXTRACTOR', message, {
      hint: 'The site may have changed something. Update the engine (`ytdlp-core engine --update`) and run `ytdlp-core doctor`.',
      ...options,
    });
  }
}

export class AbortError extends YtdlpCoreError {
  constructor(message = 'The operation was aborted', options: YtdlpCoreErrorOptions = {}) {
    super('ABORTED', message, options);
  }
}

/** Avoid instanceof so errors work across ESM/CJS copies. */
export function isYtdlpCoreError(value: unknown, code?: ErrorCode): value is YtdlpCoreError {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as { code?: unknown; name?: unknown };
  if (typeof candidate.code !== 'string' || typeof candidate.name !== 'string') return false;
  if (!(value instanceof Error)) return false;
  return code === undefined ? true : candidate.code === code;
}

export function toAbortError(signal?: AbortSignal, cause?: unknown): AbortError {
  const reason: unknown = signal?.reason ?? cause;
  if (isYtdlpCoreError(reason, 'ABORTED')) return reason as AbortError;
  return new AbortError(undefined, reason === undefined ? {} : { cause: reason });
}

export function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) throw toAbortError(signal);
}

export function isAbortLike(error: unknown): boolean {
  if (isYtdlpCoreError(error, 'ABORTED')) return true;
  return error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError');
}
