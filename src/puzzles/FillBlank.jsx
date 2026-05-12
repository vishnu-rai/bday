import { useState } from "react";

export default function FillBlank({ stage, onSolve }) {
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === stage.answer.toLowerCase()) {
      onSolve();
    } else {
      setWrong(true);
      setTimeout(() => setWrong(false), 700);
    }
  };

  return (
    <div className="puzzle-fill-blank">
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
          Unlock
        </button>
      </form>
    </div>
  );
}
