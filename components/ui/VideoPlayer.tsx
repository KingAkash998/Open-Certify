"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize, Maximize2, Minimize2, Pause, Play, X } from "lucide-react";
import { getYouTubeEmbedUrl, getYouTubeId, getYouTubeThumbnail } from "@/lib/video";

type Mode = "normal" | "theater" | "mini";

// YouTube sends player events to the page as messages. 1 means playing, 2 paused, 0 ended.
function readPlayerState(message: unknown): number | null {
  if (typeof message !== "string") return null;
  try {
    const data = JSON.parse(message);
    if (data.event === "onStateChange" && typeof data.info === "number") return data.info;
    if (data.event === "infoDelivery" && typeof data.info?.playerState === "number") return data.info.playerState;
  } catch {
    // not a message from the player
  }
  return null;
}

// A lesson video with its own controls: play and pause, a small floating player that stays
// on screen while the learner scrolls (minimize), a large centered view (maximize), and full screen.
// The player loads only after the first click, so lessons stay fast to open.
export default function VideoPlayer({ url, title }: { url: string; title: string }) {
  const id = getYouTubeId(url);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<Mode>("normal");
  const frameRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const sendCommand = useCallback((func: string) => {
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
  }, []);

  // Listen to the player, so the play and pause button always shows the real state
  useEffect(() => {
    if (!started) return;

    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const state = readPlayerState(event.data);
      if (state === 1) setPlaying(true);
      if (state === 2 || state === 0) setPlaying(false);
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [started]);

  // Escape closes the large view
  useEffect(() => {
    if (mode !== "theater") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMode("normal");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode]);

  if (!id) return null;

  function handleLoad() {
    // Ask the player to start sending its events to this page
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*");
  }

  function togglePlay() {
    if (!started) {
      setStarted(true);
      return;
    }
    sendCommand(playing ? "pauseVideo" : "playVideo");
  }

  function toggleMode(target: Mode) {
    setMode((current) => (current === target ? "normal" : target));
  }

  function goFullscreen() {
    frameRef.current?.requestFullscreen?.().catch(() => {
      // full screen can be blocked by the browser, the other views still work
    });
  }

  const buttonClass =
    "inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-2";

  return (
    <div className="oc-video" data-mode={mode}>
      {mode !== "normal" && <div className="oc-video-spacer" aria-hidden="true" />}
      {mode === "theater" && <div className="oc-video-backdrop" onClick={() => setMode("normal")} aria-hidden="true" />}

      <div ref={frameRef} className="oc-video-frame">
        <div className="oc-video-stage">
          {started ? (
            <iframe
              ref={iframeRef}
              src={getYouTubeEmbedUrl(id, window.location.origin)}
              title={title}
              onLoad={handleLoad}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={`Play video: ${title}`}
              className="oc-video-poster"
              style={{ backgroundImage: `url(${getYouTubeThumbnail(id)})` }}
            >
              <span className="oc-video-playbadge">
                <Play className="h-7 w-7" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>

        <div className="oc-video-bar" role="toolbar" aria-label="Video controls">
          <button
            type="button"
            onClick={togglePlay}
            className={buttonClass}
            aria-label={playing ? "Pause video" : "Play video"}
            title={playing ? "Pause" : "Play"}
          >
            {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          </button>

          <span className="oc-video-title">{title}</span>

          <button
            type="button"
            onClick={() => toggleMode("mini")}
            className={buttonClass}
            aria-pressed={mode === "mini"}
            aria-label={mode === "mini" ? "Return the video to the page" : "Minimize to a small player"}
            title={mode === "mini" ? "Back to page" : "Minimize"}
          >
            {mode === "mini" ? <X className="h-4 w-4" aria-hidden="true" /> : <Minimize2 className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => toggleMode("theater")}
            className={buttonClass}
            aria-pressed={mode === "theater"}
            aria-label={mode === "theater" ? "Close the large view" : "Maximize to a large view"}
            title={mode === "theater" ? "Close large view" : "Maximize"}
          >
            {mode === "theater" ? <X className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button type="button" onClick={goFullscreen} className={buttonClass} aria-label="Full screen" title="Full screen">
            <Maximize className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
