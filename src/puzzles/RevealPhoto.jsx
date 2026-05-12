export default function RevealPhoto({ revealed }) {
  return (
    <div className="reveal-widget">
      <p className="reveal-widget-label">Complete the hunt to reveal 💝</p>
      <div className="reveal-photo-wrap">
        <img src="assets/photos/main.jpeg" alt="" className="reveal-photo-img" />
        <div className="reveal-strips">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className={`reveal-strip${i < revealed ? " strip-gone" : ""}`} />
          ))}
        </div>
      </div>
      <p className="reveal-count">{revealed} / 10</p>
    </div>
  );
}
