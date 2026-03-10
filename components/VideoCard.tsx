"use client";
import { useState } from "react";

interface VideoCardProps {
  title: string;
  thumbnail: string;
  youtubeUrl: string;
}

function getYouTubeId(url: string): string {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : "";
}

export default function VideoCard({ title, thumbnail, youtubeUrl }: VideoCardProps) {
  const [playing, setPlaying] = useState(false);
  const videoId = getYouTubeId(youtubeUrl);

  return (
    <div className="flex flex-col gap-3">
      <h3
        className="font-monument text-white text-sm md:text-base tracking-wide"
        style={{ fontFamily: "var(--font-monument)" }}
      >
        {title}
      </h3>
      <div className="relative w-full aspect-video-custom overflow-hidden group cursor-pointer">
        {playing ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&rel=0`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            title={title}
          />
        ) : (
          <div
            className="relative w-full h-full"
            onClick={() => setPlaying(true)}
          >
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="play-btn cursor-pointer group-hover:bg-black/40 transition-colors">
              <div className="w-14 h-14 rounded-full bg-white/20 border-2 border-white flex items-center justify-center backdrop-blur-sm transition-transform group-hover:scale-110">
                <svg
                  className="w-6 h-6 text-white ml-1"
                  fill="currentColor"
                  viewBox="0 0 448 512"
                >
                  <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
