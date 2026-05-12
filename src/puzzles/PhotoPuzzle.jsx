import { useState } from "react";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function PhotoPuzzle({ stage, onSolve }) {
  const n = stage.gridSize;
  const total = n * n;

  const [tiles, setTiles] = useState(() => {
    let arr;
    do {
      arr = shuffle(Array.from({ length: total }, (_, i) => i));
    } while (arr.every((v, i) => v === i));
    return arr;
  });

  const [selected, setSelected] = useState(null);
  const [solved, setSolved] = useState(false);

  const handleClick = (pos) => {
    if (solved) return;
    if (selected === null) {
      setSelected(pos);
      return;
    }
    if (selected === pos) {
      setSelected(null);
      return;
    }
    const next = [...tiles];
    [next[selected], next[pos]] = [next[pos], next[selected]];
    setTiles(next);
    setSelected(null);

    if (next.every((v, i) => v === i)) {
      setSolved(true);
      setTimeout(onSolve, stage.message ? 3000 : 600);
    }
  };

  return (
    <div className="puzzle-photo">

      <div className="tile-grid" style={{ "--grid-size": n }}>
        {tiles.map((tileIdx, pos) => {
          const origRow = Math.floor(tileIdx / n);
          const origCol = tileIdx % n;
          const bgX = n === 1 ? "0" : (origCol / (n - 1)) * 100;
          const bgY = n === 1 ? "0" : (origRow / (n - 1)) * 100;
          let cls = "tile";
          if (selected === pos) cls += " tile-selected";
          if (solved) cls += " tile-solved";
          return (
            <div
              key={pos}
              className={cls}
              style={{
                backgroundImage: `url(${stage.photo})`,
                backgroundSize: `${n * 100}% ${n * 100}%`,
                backgroundPosition: `${bgX}% ${bgY}%`,
              }}
              onClick={() => handleClick(pos)}
            />
          );
        })}
      </div>

      {solved && stage.message && (
        <div className="final-message">{stage.message}</div>
      )}
    </div>
  );
}
