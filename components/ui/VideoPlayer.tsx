"use client";

import { useState } from "react";
import PlayIcon from "@/components/svg/PlayIcon";
import { getYouTubeEmbedUrl, getYouTubeId, getYouTubeThumbnail } from "@/lib/video";

// Shows a thumbnail first and loads the YouTube player only when it is clicked,
// so lessons with a video stay fast to open.
export default function VideoPlayer({ url, title }: { url: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const id = getYouTubeId(url);

  if (!id) return null;

  return (
    <div className="glass overflow-hidden rounded-lg">
      <div className="relative aspect-video bg-black">
        {playing ? (
          <iframe
            src={getYouTubeEmbedUrl(id)}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: `url(${getYouTubeThumbnail(id)})` }}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition-transform group-hover:scale-105">
              <PlayIcon className="h-7 w-7 translate-x-0.5 fill-current" />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
