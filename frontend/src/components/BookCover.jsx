export default function BookCover() {
  return (
    <div className="book-stage" aria-hidden="true">
      <div className="book-object">
        <div className="book-face">
          <div className="book-binding">{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</div>
          <span className="book-name">ScholarSync</span>
          <strong>Study<br />notes<span>.</span></strong>
          <svg className="book-wave" viewBox="0 0 320 150" preserveAspectRatio="none">
            {Array.from({ length: 35 }, (_, i) => (
              <path key={i} d={`M-15 ${32 + i * 2.4} C75 ${-100 + i * 6}, 175 ${230 - i * 5}, 335 ${28 + i * 3}`} />
            ))}
          </svg>
          <small>Notes / Quizzes / Flashcards</small>
        </div>
      </div>
    </div>
  );
}
