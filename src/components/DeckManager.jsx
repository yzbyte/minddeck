function DeckManager({
  userDecks,
  selectedDeckId,
  setSelectedDeckId,
  deckForm,
  handleDeckChange,
  createDeck,
  deleteDeck,
  deckProgress,
  editingDeckId,
  startEditDeck,
  cancelEditDeck,
}) {
  return (
    <>
      <div className="panel">
        <div className="panel-head">
          <h3>{editingDeckId ? "Edit Deck" : "Create Deck"}</h3>
        </div>

        <form onSubmit={createDeck} className="form compact">
          <div className="input-group">
            <label>Deck Title</label>
            <input
              type="text"
              name="title"
              placeholder="Example: Biology"
              value={deckForm.title}
              onChange={handleDeckChange}
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Short description of this deck"
              value={deckForm.description}
              onChange={handleDeckChange}
            />
          </div>

          <div className="form-actions-inline">
            <button type="submit" className="primary-btn">
              {editingDeckId ? "Save Deck" : "Create Deck"}
            </button>

            {editingDeckId && (
              <button
                type="button"
                className="secondary-btn"
                onClick={cancelEditDeck}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Your Decks</h3>
        </div>

        {userDecks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🗂️</div>
            <h4>No decks yet — create your first MindStack</h4>
            <p>Create a subject on the left, then start adding flashcards.</p>
          </div>
        ) : (
          <div className="deck-list">
            {userDecks.map((deck) => {
              const progress = deckProgress(deck);

              return (
                <div
                  key={deck.id}
                  className={`deck-card ${selectedDeckId === deck.id ? "selected" : ""}`}
                  onClick={() => setSelectedDeckId(deck.id)}
                >
                  <div className="deck-card-top">
                    <div>
                      <h4>{deck.title}</h4>
                      <p>{deck.description || "No description yet."}</p>
                    </div>

                    <div className="deck-card-actions">
                      <button
                        className="icon-btn edit"
                        onClick={(e) => {
                          e.stopPropagation();
                          startEditDeck(deck);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="icon-btn danger"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteDeck(deck.id);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="deck-meta">
                    <span>{deck.cards.length} cards</span>
                    <span>{progress.mastered} mastered</span>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${progress.percent}%` }}
                    />
                  </div>

                  <small>{progress.percent}% complete</small>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default DeckManager;