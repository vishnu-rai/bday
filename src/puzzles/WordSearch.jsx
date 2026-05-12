import { useState, useMemo, useRef } from "react";

const GRID_SIZE = 10;

function buildGrid(words) {
  const grid = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () =>
      String.fromCharCode(65 + Math.floor(Math.random() * 26))
    )
  );
  const placements = {};

  for (const word of words) {
    let placed = false;
    for (let attempt = 0; attempt < 300 && !placed; attempt++) {
      const horiz = Math.random() < 0.5;
      const maxR = horiz ? GRID_SIZE : GRID_SIZE - word.length;
      const maxC = horiz ? GRID_SIZE - word.length : GRID_SIZE;
      if (maxR <= 0 || maxC <= 0) continue;
      const r = Math.floor(Math.random() * maxR);
      const c = Math.floor(Math.random() * maxC);

      const cells = Array.from({ length: word.length }, (_, i) => ({
        r: horiz ? r : r + i,
        c: horiz ? c + i : c,
      }));

      const conflict = cells.some(({ r: cr, c: cc }, i) =>
        Object.entries(placements).some(([w, wc]) =>
          wc.some(({ r: wr, c: wcc }, j) => wr === cr && wcc === cc && w[j] !== word[i])
        )
      );

      if (!conflict) {
        cells.forEach(({ r: cr, c: cc }, i) => {
          grid[cr][cc] = word[i];
        });
        placements[word] = cells;
        placed = true;
      }
    }

    if (!placed) {
      const fallR = Object.keys(placements).length;
      const cells = word.split("").map((_, i) => ({ r: fallR, c: i }));
      cells.forEach(({ r: cr, c: cc }, i) => { grid[cr][cc] = word[i]; });
      placements[word] = cells;
    }
  }

  return { grid, placements };
}

function getLineCells(start, end) {
  if (!start || !end) return [];
  if (start.r === end.r) {
    const [c1, c2] = [Math.min(start.c, end.c), Math.max(start.c, end.c)];
    return Array.from({ length: c2 - c1 + 1 }, (_, i) => ({ r: start.r, c: c1 + i }));
  }
  if (start.c === end.c) {
    const [r1, r2] = [Math.min(start.r, end.r), Math.max(start.r, end.r)];
    return Array.from({ length: r2 - r1 + 1 }, (_, i) => ({ r: r1 + i, c: start.c }));
  }
  return [];
}

export default function WordSearch({ stage, onSolve }) {
  const { grid, placements } = useMemo(() => buildGrid(stage.words), [stage.words]);
  const [foundWords, setFoundWords] = useState({});
  const [selStart, setSelStart] = useState(null);
  const [hoverCell, setHoverCell] = useState(null);
  const dragging = useRef(false);

  const selectedCells = selStart
    ? getLineCells(selStart, hoverCell ?? selStart)
    : [];

  const foundCellKeys = useMemo(() => {
    const keys = new Set();
    Object.values(foundWords).forEach((cells) =>
      cells.forEach(({ r, c }) => keys.add(`${r},${c}`))
    );
    return keys;
  }, [foundWords]);

  const checkSelection = (start, end) => {
    if (!start || !end) return;
    const cells = getLineCells(start, end);
    if (cells.length < 2) return;
    const forward = cells.map(({ r, c }) => grid[r][c]).join("");
    const backward = [...forward].reverse().join("");
    const match = stage.words.find(
      (w) => !foundWords[w] && (w === forward || w === backward)
    );
    if (match) {
      const next = { ...foundWords, [match]: cells };
      setFoundWords(next);
      if (Object.keys(next).length === stage.words.length) {
        setTimeout(onSolve, 800);
      }
    }
  };

  const handleCellDown = (r, c) => {
    dragging.current = true;
    setSelStart({ r, c });
    setHoverCell({ r, c });
  };

  const handleCellEnter = (r, c) => {
    if (!dragging.current) return;
    if (selStart && (selStart.r === r || selStart.c === c)) {
      setHoverCell({ r, c });
    }
  };

  const handleUp = () => {
    if (dragging.current && selStart && hoverCell) {
      checkSelection(selStart, hoverCell);
    }
    dragging.current = false;
    setSelStart(null);
    setHoverCell(null);
  };

  return (
    <div className="puzzle-word-search">
      <div className="word-search-wrap" onPointerUp={handleUp} onPointerLeave={handleUp}>
        <table className="word-search-grid" style={{ touchAction: "none" }}>
          <tbody>
            {grid.map((row, r) => (
              <tr key={r}>
                {row.map((letter, c) => {
                  const key = `${r},${c}`;
                  const isFound = foundCellKeys.has(key);
                  const isSelecting = selectedCells.some((sc) => sc.r === r && sc.c === c);
                  let cls = "ws-cell";
                  if (isFound) cls += " found";
                  else if (isSelecting) cls += " selecting";
                  return (
                    <td
                      key={c}
                      className={cls}
                      onPointerDown={() => handleCellDown(r, c)}
                      onPointerEnter={() => handleCellEnter(r, c)}
                    >
                      {letter}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="words-to-find">
        {stage.words.map((w) => (
          <span key={w} className={`word-badge${foundWords[w] ? " found-badge" : ""}`}>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}
