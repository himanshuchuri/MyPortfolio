// src/components/TableauEmbed.jsx
import { useEffect, useRef, useState } from "react";

// Native size of the published dashboard, including Tableau's bottom bar
const VIZ_WIDTH = 1000;
const VIZ_HEIGHT = 827;

// Tableau keeps drawing after the frame's load event, and a cross-origin
// frame can't tell us when it is done, so wait a little longer
const RENDER_DELAY_MS = 2500;

function VizFrame({ title, src, scale }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isLoaded) return undefined;
    const id = setTimeout(() => setIsReady(true), RENDER_DELAY_MS);
    return () => clearTimeout(id);
  }, [isLoaded]);

  return (
    <>
      <iframe
        title={title}
        src={src}
        loading="lazy"
        width={VIZ_WIDTH}
        height={VIZ_HEIGHT}
        style={{ transform: `scale(${scale})`, opacity: isReady ? 1 : 0 }}
        scrolling="no"
        frameBorder="0"
        allowFullScreen
        onLoad={() => setIsLoaded(true)}
      />
      {!isReady && (
        <p className="tableau-placeholder" role="status">
          Loading dashboard…
        </p>
      )}
    </>
  );
}

export default function TableauEmbed({ title, src }) {
  const wrapperRef = useRef(null);
  const [scale, setScale] = useState(1);

  // Shrink the whole dashboard when the card is narrower than it is
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / VIZ_WIDTH));
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="tableau-embed" ref={wrapperRef}>
      <div
        className="tableau-frame-wrapper"
        style={{ width: VIZ_WIDTH * scale, height: VIZ_HEIGHT * scale }}
      >
        {/* keyed by URL: switching themes starts a fresh frame and placeholder */}
        <VizFrame key={src} title={title} src={src} scale={scale} />
      </div>
    </div>
  );
}
