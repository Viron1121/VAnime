import React, { useEffect, useRef } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';

/**
 * VideoPlayer — Video.js wrapper.
 * Props:
 *   src      — video source URL (mp4 / m3u8)
 *   poster   — poster image URL
 *   onEnded  — callback when video finishes
 */
const VideoPlayer = ({ src, poster, onEnded }) => {
  const containerRef = useRef(null);
  const playerRef    = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create a <video> element inside the container
    const videoEl = document.createElement('video');
    videoEl.className = 'video-js vjs-big-play-centered vjs-theme-vanime';
    containerRef.current.appendChild(videoEl);

    // Initialise Video.js
    playerRef.current = videojs(videoEl, {
      controls:    true,
      autoplay:    false,
      preload:     'auto',
      fluid:       true,
      responsive:  true,
      poster:      poster,
      sources:     src
        ? [{ src, type: src.includes('.m3u8') ? 'application/x-mpegURL' : 'video/mp4' }]
        : [],
      controlBar: {
        children: [
          'playToggle',
          'volumePanel',
          'currentTimeDisplay',
          'timeDivider',
          'durationDisplay',
          'progressControl',
          'remainingTimeDisplay',
          'playbackRateMenuButton',
          'fullscreenToggle',
        ],
      },
    });

    if (onEnded) playerRef.current.on('ended', onEnded);

    return () => {
      if (playerRef.current && !playerRef.current.isDisposed()) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Update src when it changes without re-mounting
  useEffect(() => {
    if (!playerRef.current || !src) return;
    playerRef.current.src({
      src,
      type: src.includes('.m3u8') ? 'application/x-mpegURL' : 'video/mp4',
    });
    playerRef.current.load();
  }, [src]);

  // Placeholder when no src provided
  if (!src) {
    return (
      <div className="relative w-full aspect-video bg-dark-700 rounded-2xl overflow-hidden
                      flex items-center justify-center">
        <img
          src={poster}
          alt="Video poster"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 flex flex-col items-center gap-4 text-center px-6">
          <div className="w-20 h-20 rounded-full bg-vanime-600/80 flex items-center justify-center
                          shadow-2xl shadow-vanime-900/60 backdrop-blur-sm">
            <svg className="w-8 h-8 text-white ml-1.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <p className="text-gray-400 text-sm">
            Video source not available.<br/>
            Connect a video URL to play.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
      <div ref={containerRef} />
    </div>
  );
};

export default VideoPlayer;
