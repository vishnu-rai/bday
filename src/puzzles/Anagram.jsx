import { useState, useMemo } from "react";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Anagram({ stage, onSolve }) {
  const initPool = useMemo(() => {
    const letters = stage.answer.split("").map((l, i) => ({ l, id: i }));
    let s;
    do {
      s = shuffle(letters);
    } while (s.map((x) => x.l).join("") === stage.answer);
    return s;
  }, [stage.answer]);

  const [pool, setPool] = useState(initPool);
  const [built, setBuilt] = useState([]);
  const [wrong, setWrong] = useState(false);

  const add = (item) => {
    setPool((p) => p.filter((x) => x.id !== item.id));
    setBuilt((b) => [...b, item]);
  };

  const remove = (item) => {
    setBuilt((b) => b.filter((x) => x.id !== item.id));
    setPool((p) => [...p, item]);
  };

  const check = () => {
    if (built.map((x) => x.l).join("") === stage.answer) {
      onSolve();
    } else {
      setWrong(true);
      setTimeout(() => setWrong(false), 700);
    }
  };

  return (
    <div className="puzzle-anagram">
      {stage.question && <p className="puzzle-question">{stage.question}</p>}

      <div className="letter-pool">
        {pool.map((item) => (
          <button key={item.id} className="letter-tile" onClick={() => add(item)}>
            {item.l}
          </button>
        ))}
      </div>

      <div className={`letter-answer${wrong ? " shake-area" : ""}`}>
        {built.map((item) => (
          <button key={item.id} className="letter-tile filled" onClick={() => remove(item)}>
            {item.l}
          </button>
        ))}
        {Array.from({ length: stage.answer.length - built.length }).map((_, i) => (
          <span key={i} className="letter-slot-empty" />
        ))}
      </div>

      {built.length === stage.answer.length && (
        <button className="btn-primary" onClick={check}>
          Check
        </button>
      )}
    </div>
  );
}
