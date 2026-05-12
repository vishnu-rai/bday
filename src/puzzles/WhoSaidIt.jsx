import { useState } from "react";

export default function WhoSaidIt({ stage, onSolve }) {
  const [picked, setPicked] = useState(null);

  const handlePick = (option) => {
    if (picked) return;
    setPicked(option);
    if (option === stage.answer) {
      setTimeout(onSolve, 900);
    }
  };

  return (
    <div className="puzzle-who-said-it">
      <p className="puzzle-hint" style={{ fontStyle: "normal", fontWeight: 600 }}>Who said this?</p>
      <blockquote className="quote-box">"{stage.quote}"</blockquote>
      <div className="options-grid">
        {stage.options.map((opt) => {
          let cls = "option-btn";
          if (picked === opt) cls += opt === stage.answer ? " correct" : " wrong";
          if (picked && picked !== opt && opt === stage.answer) cls += " correct";
          return (
            <button key={opt} className={cls} onClick={() => handlePick(opt)}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
