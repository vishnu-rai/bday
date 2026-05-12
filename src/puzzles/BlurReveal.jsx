import { useState } from "react";

export default function BlurReveal({ stage, onSolve }) {
  const [value, setValue] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [wrong, setWrong] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === stage.answer.toLowerCase()) {
      setRevealed(true);
      setTimeout(onSolve, 2200);
    } else {
      setWrong(true);
      setTimeout(() => setWrong(false), 700);
    }
  };

  return (
    <div className="puzzle-blur-reveal">
      <div className="blur-photo-wrap">
        <img
          src={stage.photo}
          alt=""
          className="blur-photo"
          style={{ filter: revealed ? "blur(0px)" : "blur(28px)" }}
        />
        {!revealed && (
          <div className="blur-overlay-text">Solve to reveal</div>
        )}
      </div>

      {!revealed && (
        <>
          <p className="lyric-line">
            {stage.before}&nbsp;
            <span className="blank-slot">{value || "___"}</span>
            &nbsp;{stage.after}
          </p>
          <form onSubmit={handleSubmit} className="puzzle-form">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Fill in the blank..."
              className={wrong ? "input-shake" : ""}
              autoFocus
            />
            <button type="submit" className="btn-primary">
              Reveal
            </button>
          </form>
        </>
      )}

      {revealed && (
        <p className="unlock-text">Beautiful ❤️</p>
      )}
    </div>
  );
}
