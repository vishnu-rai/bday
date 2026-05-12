import { useEffect, useState } from "react";

/**
 * Tries each URL in `candidates` until one loads. Use for .jpeg / .jpg / .heic.
 * Note: HEIC support in browsers is limited (Safari often works; Chrome may not).
 */
export default function MultiFormatImage({
  candidates,
  alt,
  className,
  style,
  fallbackSrc,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
}) {
  const [index, setIndex] = useState(0);
  const [exhausted, setExhausted] = useState(false);

  const candidateKey = candidates.join("|");

  useEffect(() => {
    setIndex(0);
    setExhausted(false);
  }, [candidateKey]);

  const activeSrc = exhausted && fallbackSrc ? fallbackSrc : candidates[index] ?? "";

  return (
    <img
      src={activeSrc}
      alt={alt}
      className={className}
      style={style}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onError={() => {
        if (exhausted) {
          return;
        }
        if (index < candidates.length - 1) {
          setIndex((previous) => previous + 1);
        } else {
          setExhausted(true);
        }
      }}
      draggable={false}
    />
  );
}
