import DeckManager from "./DeckManager";
import StudyPanel from "./StudyPanel";

function Dashboard(props) {
  const {
    stats,
    userDecks,
    selectedDeckId,
    setSelectedDeckId,
    selectedDeck,
    deckForm,
    handleDeckChange,
    createDeck,
    deleteDeck,
    deckProgress,
    editingDeckId,
    startEditDeck,
    cancelEditDeck,
    cardForm,
    handleCardChange,
    addCard,
    deleteCard,
    editingCardId,
    startEditCard,
    cancelEditCard,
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
  } = props;

  return (
    <main className="dashboard">
      <section className="hero">
        <div>
          <span className="mini-badge">Welcome to MindDeck</span>
          <h2>Study smarter with organized decks and clean recall practice.</h2>
          <p>
            Create subjects, review flashcards, shuffle your deck, and track how
            much you have mastered.
          </p>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span>Total Decks</span>
          <h3>{stats.totalDecks}</h3>
        </div>
        <div className="stat-card">
          <span>Total Cards</span>
          <h3>{stats.totalCards}</h3>
        </div>
        <div className="stat-card">
          <span>Studied</span>
          <h3>{stats.studied}</h3>
        </div>
        <div className="stat-card">
          <span>Mastered</span>
          <h3>{stats.mastered}</h3>
        </div>
      </section>

      <section className="main-grid">
        <DeckManager
          userDecks={userDecks}
          selectedDeckId={selectedDeckId}
          setSelectedDeckId={setSelectedDeckId}
          deckForm={deckForm}
          handleDeckChange={handleDeckChange}
          createDeck={createDeck}
          deleteDeck={deleteDeck}
          deckProgress={deckProgress}
          editingDeckId={editingDeckId}
          startEditDeck={startEditDeck}
          cancelEditDeck={cancelEditDeck}
        />
      </section>

      {selectedDeck && (
        <section className="main-grid lower-grid">
          <div className="panel">
            <div className="panel-head">
              <h3>
                {editingCardId ? `Edit Card in ${selectedDeck.title}` : `Add Card to ${selectedDeck.title}`}
              </h3>
            </div>

            <form onSubmit={addCard} className="form compact">
              <div className="input-group">
                <label>Question</label>
                <textarea
                  name="question"
                  placeholder="Enter the question"
                  value={cardForm.question}
                  onChange={handleCardChange}
                />
              </div>

              <div className="input-group">
                <label>Answer</label>
                <textarea
                  name="answer"
                  placeholder="Enter the answer"
                  value={cardForm.answer}
                  onChange={handleCardChange}
                />
              </div>

              <div className="form-actions-inline">
                <button type="submit" className="primary-btn">
                  {editingCardId ? "Save Card" : "Add Card"}
                </button>

                {editingCardId && (
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={cancelEditCard}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {selectedDeck.cards.length === 0 ? (
              <div className="empty-state small">
                <div className="empty-icon">📝</div>
                <h4>No cards yet in this deck</h4>
                <p>Add your first question and answer to start reviewing.</p>
              </div>
            ) : (
              <div className="card-list">
                {selectedDeck.cards.map((card, index) => (
                  <div key={card.id} className="mini-card">
                    <div className="mini-card-content">
                      <strong>Card {index + 1}</strong>
                      <p>{card.question}</p>
                      <small className="mini-card-answer">{card.answer}</small>
                    </div>

                    <div className="mini-card-actions">
                      <button
                        className="icon-btn edit"
                        onClick={() => startEditCard(card)}
                      >
                        Edit
                      </button>
                      <button
                        className="icon-btn danger"
                        onClick={() => deleteCard(card.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <StudyPanel
            selectedDeck={selectedDeck}
            flip={flip}
            setFlip={setFlip}
            currentCard={currentCard}
            studyIndex={studyIndex}
            studyOrder={studyOrder}
            shuffleMode={shuffleMode}
            setShuffleMode={setShuffleMode}
            markCard={markCard}
            nextCard={nextCard}
            prevCard={prevCard}
          />
        </section>
      )}
    </main>
  );
}

export default Dashboard;