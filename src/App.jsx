import { useState, useEffect, useRef, useCallback } from "react";
import { landingPhotoSlots } from "./data";
import MultiFormatImage from "./MultiFormatImage";
import { photoCandidatesForSlot } from "./photoPaths";
import PuzzleHunt from "./puzzles/PuzzleHunt";

const DANCERS = ["💃", "🕺", "💃", "🕺", "💃", "🕺", "💃", "🕺"];

function FinalPage({ onRestart }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio("assets/music/birthday.mp3");
    audio.loop = true;
    audio.volume = 0.55;
    audioRef.current = audio;
    audio.play().catch(() => {});
    return () => { audio.pause(); audio.src = ""; };
  }, []);

  return (
    <main className="app-shell final-shell">
      <div className="dancers-row" aria-hidden="true">
        {DANCERS.map((e, i) => (
          <span key={i} className="dancer" style={{ animationDelay: `${i * 0.18}s` }}>
            {e}
          </span>
        ))}
      </div>

      <section className="panel content-panel final-panel visible">
        <p className="eyebrow">Journey Complete 🎉</p>
        <h2>You Did It, My Love 🎉</h2>

        <div className="final-main-photo-wrap">
          <img src="assets/photos/main.jpeg" alt="" className="final-main-photo" />
        </div>

        <p className="final-love-note">
          Thank you for being the best part of my life. Happy Birthday once again, my love. 🎂❤️
        </p>

        <button className="btn-primary start-link" onClick={onRestart}>
          Back to the Beginning
        </button>
      </section>

      <div className="dancers-row dancers-row-bottom" aria-hidden="true">
        {DANCERS.map((e, i) => (
          <span key={i} className="dancer" style={{ animationDelay: `${i * 0.18 + 0.09}s` }}>
            {e}
          </span>
        ))}
      </div>
    </main>
  );
}

function getRandomItems(items, count) {
  const shuffled = [...items].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function fallbackDataUri(text) {
  return (
    "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23f5ecd8'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%235c4a3a' font-size='24'%3E" +
    encodeURIComponent(text) +
    "%3C/text%3E%3C/svg%3E"
  );
}

const RAIN_EMOJIS = ["🎂", "❤️", "🎉"];
const rainParticles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  emoji: RAIN_EMOJIS[i % 3],
  left: parseFloat(((i * (98 / 18) + Math.random() * 4) % 98).toFixed(2)),
  size: Math.round((14 + Math.floor(Math.random() * 10)) * 1.5),
  duration: parseFloat((5 + Math.random() * 5).toFixed(2)),
  delay: parseFloat((Math.random() * 8).toFixed(2)),
}));

export default function App() {
  const [page, setPage] = useState("landing");
  const floatingLayerRef = useRef(null);
  const dragState = useRef(null); // { photoId, el, offsetX, offsetY }

  const [floatingPhotos, setFloatingPhotos] = useState(() => {
    const pool = getRandomItems(landingPhotoSlots, 8);
    return pool.map((slot, idx) => {
      const baseSize = Math.round((100 + Math.floor(Math.random() * 60)) * 1.2);
      const scaleMultiplier = Math.random() < 0.5 ? 1.5 : 2;
      return {
        slot,
        candidates: photoCandidatesForSlot(slot),
        id: `photo-${slot}-${idx}`,
        top: 10 + Math.random() * 75,
        left: 4 + Math.random() * 90,
        delay: (Math.random() * 2.2).toFixed(2),
        duration: (6 + Math.random() * 4).toFixed(2),
        rotate: (-8 + Math.random() * 16).toFixed(2),
        size: Math.round(baseSize * scaleMultiplier),
      };
    });
  });

  const handlePhotoPointerDown = useCallback((event, photoId) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.setPointerCapture(event.pointerId);
    el.classList.add("dragging");
    dragState.current = {
      photoId,
      el,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };
  }, []);

  const handlePhotoPointerMove = useCallback((event) => {
    const ds = dragState.current;
    if (!ds) return;
    const panelRect = floatingLayerRef.current.getBoundingClientRect();
    const photo = floatingPhotos.find((item) => item.id === ds.photoId);
    if (!photo) return;
    const nextLeftPx = event.clientX - panelRect.left - ds.offsetX;
    const nextTopPx = event.clientY - panelRect.top - ds.offsetY;
    const leftPercent = (Math.max(0, Math.min(nextLeftPx, panelRect.width - photo.size)) / panelRect.width) * 100;
    const topPercent = (Math.max(0, Math.min(nextTopPx, panelRect.height - photo.size)) / panelRect.height) * 100;
    ds.el.style.left = `${leftPercent}%`;
    ds.el.style.top = `${topPercent}%`;
    ds.lastLeft = leftPercent;
    ds.lastTop = topPercent;
  }, [floatingPhotos]);

  const handlePhotoPointerUp = useCallback(() => {
    const ds = dragState.current;
    if (!ds) return;
    ds.el.classList.remove("dragging");
    if (ds.lastLeft !== undefined) {
      setFloatingPhotos((prev) =>
        prev.map((item) =>
          item.id === ds.photoId
            ? { ...item, left: ds.lastLeft, top: ds.lastTop }
            : item
        )
      );
    }
    dragState.current = null;
  }, []);

  const RainLayer = (
    <div className="rain-layer" aria-hidden="true">
      {rainParticles.map((p) => (
        <span
          key={p.id}
          className="rain-drop"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );

  if (page === "hunt") {
    return (
      <>
        {RainLayer}
        <PuzzleHunt onComplete={() => setPage("final")} />
      </>
    );
  }

  if (page === "final") {
    return (
      <>
        {RainLayer}
        <FinalPage onRestart={() => setPage("landing")} />
      </>
    );
  }

  return (
    <>
      {RainLayer}

      <main className="app-shell">
        <section className="panel landing-panel visible">
          <div
            ref={floatingLayerRef}
            className="floating-layer"
            aria-hidden="true"
            onPointerMove={handlePhotoPointerMove}
            onPointerUp={handlePhotoPointerUp}
            onPointerCancel={handlePhotoPointerUp}
          >
            {floatingPhotos.map((item) => (
              <MultiFormatImage
                key={item.id}
                className="floating-photo"
                candidates={item.candidates}
                alt=""
                fallbackSrc={fallbackDataUri("Add assets/photos/1–13 as .jpeg, .jpg, or .heic")}
                style={{
                  top: `${item.top}%`,
                  left: `${item.left}%`,
                  width: `${item.size}px`,
                  height: `${item.size}px`,
                  animationDelay: `${item.delay}s`,
                  animationDuration: `${item.duration}s`,
                  transform: `rotate(${item.rotate}deg)`,
                }}
                onPointerDown={(event) => handlePhotoPointerDown(event, item.id)}
              />
            ))}
          </div>
          <div className="landing-content">
            <div className="landing-copy">
              {/* <p className="eyebrow">A Special Birthday Surprise</p> */}
              <h1>Happy Birthday, Sam</h1>
              <p className="landing-text">
                This is a small attempt to gift you something creative for you. I might not be the most creative person and I might not have pulled off everything I thought off, but I hope you enjoy this.
                A very happy birthday. This year will bring all the good thing you deserve and everything you want a lot more.
                Always with you, always for you. I love you so much. ❤️
              </p>
              <button onClick={() => setPage("hunt")} className="btn-primary start-link">
                Start the Hunt
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
