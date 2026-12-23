import { useEffect, type RefObject } from 'react';

/**
 * Pauses background videos when scrolled out of viewport or when the tab is hidden
 * to prevent unnecessary mobile CPU/GPU decoding and battery drain.
 */
export function useViewportVideo(
  videoRef: RefObject<HTMLVideoElement | null>,
  enabled: boolean
): void {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled) return;

    let isIntersecting = true;

    const syncPlayback = () => {
      if (!video) return;
      if (isIntersecting && document.visibilityState === 'visible') {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay blocked or interrupted — fallback handled silently
          });
        }
      } else if (!video.paused) {
        video.pause();
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isIntersecting = entry.isIntersecting;
              syncPlayback();
            },
            { rootMargin: '140px 0px', threshold: 0.01 }
          )
        : null;

    observer?.observe(video);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      if (!video.paused) {
        video.pause();
      }
    };
  }, [videoRef, enabled]);
}
