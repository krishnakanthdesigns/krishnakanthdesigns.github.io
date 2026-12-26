import React, { useEffect, useRef } from 'react';

/**
 * Renders a green-screen MP4 onto a transparent HTML5 canvas with
 * smooth feathered chroma-keying and green-spill suppression so it blends
 * cleanly onto a pure pitch-black (#000000) background with zero green halo.
 */
export default function ChromaKeyVideo({
  src,
  paused = false,
  loop = false,
  onEnded,
  className = '',
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let active = true;

    const renderFrame = () => {
      if (!active) return;

      // Stop cleanly 0.35s before the final frame to prevent any end-of-video keyframe flash
      if (!loop && video.duration > 0 && video.currentTime >= video.duration - 0.35) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        video.pause();
        active = false;
        if (onEnded) onEnded();
        return;
      }

      if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
        // Render at full crisp HD resolution (up to 1080px wide) for sharp character details
        const targetW = Math.min(1080, video.videoWidth);
        const targetH = Math.round((video.videoHeight / video.videoWidth) * targetW);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }

        ctx.drawImage(video, 0, 0, targetW, targetH);
        const frame = ctx.getImageData(0, 0, targetW, targetH);
        const d = frame.data;

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const maxRB = r > b ? r : b;
          const greenness = g - maxRB;

          // Strong green screen -> fully transparent
          if (g > 65 && greenness > 36) {
            d[i + 3] = 0;
          } else if (g > 55 && greenness > 12) {
            // Smooth feathered edge + aggressive green-spill suppression
            const alphaFactor = 1 - (greenness - 12) / 24;
            d[i + 3] = Math.max(0, Math.min(255, Math.round(alphaFactor * 255)));
            // Desaturate green fringe so edges look dark & clean on black
            d[i + 1] = Math.min(g, maxRB + 4);
          } else if (greenness > 6 && g > 50) {
            // Subtle interior spill removal on character edges
            d[i + 1] = Math.min(g, maxRB + 6);
          }
        }

        ctx.putImageData(frame, 0, 0);
      }

      rafRef.current = requestAnimationFrame(renderFrame);
    };

    video.play().catch(() => {});
    rafRef.current = requestAnimationFrame(renderFrame);

    return () => {
      active = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      video.pause();
    };
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (paused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [paused]);

  return (
    <div className={`relative pointer-events-none select-none ${className}`}>
      <video
        ref={videoRef}
        src={src}
        muted
        loop={loop}
        playsInline
        preload="auto"
        onEnded={onEnded}
        className="hidden"
      />
      <canvas
        ref={canvasRef}
        className="w-full h-auto block"
        style={{ filter: 'contrast(1.06) saturate(1.08)' }}
      />
    </div>
  );
}
