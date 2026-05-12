import { useState } from "react";
import { stages } from "../puzzleData";
import FillBlank from "./FillBlank";
import WordScramble from "./WordScramble";
import Anagram from "./Anagram";
import WordSearch from "./WordSearch";
import WhoSaidIt from "./WhoSaidIt";
import PhotoPuzzle from "./PhotoPuzzle";
import BlurReveal from "./BlurReveal";

const COMPONENTS = {
  "fill-blank": FillBlank,
  "word-scramble": WordScramble,
  anagram: Anagram,
  "word-search": WordSearch,
  "who-said-it": WhoSaidIt,
  "photo-puzzle": PhotoPuzzle,
  "blur-reveal": BlurReveal,
};

function pickRandom(arr, count) {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, count);
}

const ALL_CELLS = Array.from({ length: 100 }, (_, i) => i);

export default function PuzzleHunt({ onComplete }) {
  const [stageIdx, setStageIdx] = useState(0);
  const [revealedCells, setRevealedCells] = useState(new Set());
  const [showUnlock, setShowUnlock] = useState(false);

  const stage = stages[stageIdx];
  const PuzzleComp = COMPONENTS[stage.type];
  const progress = Math.round((stageIdx / stages.length) * 100);

  const handleSolve = () => {
    const unrevealed = ALL_CELLS.filter((i) => !revealedCells.has(i));
    const newCells = pickRandom(unrevealed, Math.min(10, unrevealed.length));
    setRevealedCells((prev) => new Set([...prev, ...newCells]));
    setShowUnlock(true);

    setTimeout(() => {
      setShowUnlock(false);
      if (stageIdx + 1 >= stages.length) {
        onComplete();
      } else {
        setStageIdx((i) => i + 1);
      }
    }, 2000);
  };

  return (
    <main className="app-shell">
      {stage.bgPhoto && (
        <div
          className="hunt-bg-photo"
          style={{ backgroundImage: `url(${stage.bgPhoto})` }}
        />
      )}

      {showUnlock && (
        <div className="unlock-overlay">
          <div className="photo-reveal-wrap">
            <img
              src="assets/photos/main.jpeg"
              className="photo-base-blurred"
              alt=""
            />
            <div className="reveal-grid">
              {ALL_CELLS.map((i) => {
                const row = Math.floor(i / 10);
                const col = i % 10;
                return (
                  <div
                    key={i}
                    className={`reveal-cell${revealedCells.has(i) ? " revealed" : ""}`}
                    style={{
                      backgroundPosition: `${(col / 9) * 100}% ${(row / 9) * 100}%`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      <section className="panel content-panel puzzle-panel visible">
        <div className="hunt-progress">
          <div className="progress-label">
            <span>Puzzle Hunt</span>
            <span>
              {stageIdx + 1} / {stages.length}
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <PuzzleComp key={stage.id} stage={stage} onSolve={handleSolve} />
      </section>
    </main>
  );
}
