import { useState } from "react";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function WordScramble({ stage, onSolve }) {
  const [pool, setPool] = useState(() =>
    shuffle(stage.correct.map((w, i) => ({ w, id: i })))
  );
  const [built, setBuilt] = useState([]);
  const [wrong, setWrong] = useState(false);

  const addWord = (item) => {
    setPool((p) => p.filter((x) => x.id !== item.id));
    setBuilt((b) => [...b, item]);
  };

  const removeWord = (item) => {
    setBuilt((b) => b.filter((x) => x.id !== item.id));
    setPool((p) => [...p, item]);
  };

  const check = () => {
    const attempt = built.map((x) => x.w).join(" ");
    const correct = stage.correct.join(" ");
    if (attempt.toLowerCase() === correct.toLowerCase()) {
      onSolve();
    } else {
      setWrong(true);
      setTimeout(() => setWrong(false), 700);
    }
  };

  return (
    <div className="puzzle-word-scramble">
      <div className="word-pool">
        {pool.map((item) => (
          <button key={item.id} className="word-chip" onClick={() => addWord(item)}>
            {item.w}
          </button>
        ))}
      </div>

      <div className={`word-answer-area${wrong ? " shake-area" : ""}`}>
        {built.length === 0 ? (
          <span className="placeholder-text">Tap words above to arrange them here</span>
        ) : (
          built.map((item) => (
            <button key={item.id} className="word-chip selected" onClick={() => removeWord(item)}>
              {item.w}
            </button>
          ))
        )}
      </div>

      {built.length === stage.correct.length && (
        <button className="btn-primary" onClick={check}>
          Check
        </button>
      )}
    </div>
  );
}
