function StudyPanel({
  selectedDeck,
  flip,
  setFlip,
  currentCard,
  studyIndex,
  studyOrder,
  shuffleMode,
  setShuffleMode,
  markCard,
  nextCard,
  prevCard,
}) {
  const masteredCount = Object.values(selectedDeck.progress || {}).filter(
    (v) => v.mastered
  ).length;

  const percent =
    selectedDeck.cards.length === 0
      ? 0
      : Math.round((masteredCount / selectedDeck.cards.length) * 100);

  return (
    <div className="panel">
      <div className="panel-head panel-head-study">
        <div>
          <h3>Study: {selectedDeck.title}</h3>
          <p className="muted">
            {selectedDeck.cards.length === 0
              ? "Add cards first to start studying."
              : `Card ${studyIndex + 1} of ${studyOrder.length}`}
          </p>
        </div>

        <button
          className={`secondary-btn ${shuffleMode ? "active-btn" : ""}`}
          onClick={() => setShuffleMode((prev) => !prev)}
        >
          🔀 Shuffle {shuffleMode ? "On" : "Off"}
        </button>
      </div>

      {selectedDeck.cards.length === 0 ? (
        <div className="empty-state small">
          <div className="empty-icon">📘</div>
          <h4>No cards yet</h4>
          <p>Add question and answer cards to begin your review.</p>
        </div>
      ) : (
        <>
          <div className="study-progress">
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>

          <div
            className={`flip-card ${flip ? "flipped" : ""}`}
            onClick={() => setFlip((prev) => !prev)}
          >
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <span className="card-badge">Question</span>
                <h4>{currentCard?.question}</h4>
                <p>Click the card to flip</p>
              </div>

              <div className="flip-card-back">
                <span className="card-badge answer">Answer</span>
                <h4>{currentCard?.answer}</h4>
                <p>Click again to return</p>
              </div>
            </div>
          </div>

          <div className="study-actions">
            <button className="secondary-btn" onClick={prevCard}>
              ← Previous
            </button>
            <button className="secondary-btn warning" onClick={() => markCard(false)}>
              Still Learning
            </button>
            <button className="primary-btn" onClick={() => markCard(true)}>
              I Knew This
            </button>
            <button className="secondary-btn" onClick={nextCard}>
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default StudyPanel;