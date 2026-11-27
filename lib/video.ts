const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

// Takes any normal YouTube link and returns the 11 character video id, or null.
export function getYouTubeId(url: string | undefined | null): string | null {
  if (!url) return null;

  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, "").replace(/^m\./, "");
  let id: string | null = null;

  if (host === "youtu.be") {
    id = parsed.pathname.slice(1).split("/")[0];
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (parsed.pathname === "/watch") {
      id = parsed.searchParams.get("v");
    } else {
      const match = parsed.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?]+)/);
      id = match ? match[1] : null;
    }
  }

  return id && YOUTUBE_ID.test(id) ? id : null;
}

export function getYouTubeThumbnail(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

// enablejsapi lets the page send play and pause commands to the player.
// The origin tells YouTube which site is allowed to talk to it.
export function getYouTubeEmbedUrl(id: string, origin: string): string {
  const params = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1", enablejsapi: "1", origin });
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
}
