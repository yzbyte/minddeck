import { useEffect, useMemo, useState } from "react";
import "./App.css";
import AuthPage from "./components/AuthPage";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";

const USERS_KEY = "minddeck_users";
const SESSION_KEY = "minddeck_session";
const THEME_KEY = "minddeck_theme";
const DECKS_KEY = "minddeck_decks";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem(THEME_KEY) || "light");

  const [users, setUsers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [allDecks, setAllDecks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DECKS_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState("login");
  const [authError, setAuthError] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [dashboardToast, setDashboardToast] = useState("");

  const [loginErrors, setLoginErrors] = useState({});
  const [signupErrors, setSignupErrors] = useState({});

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [signupForm, setSignupForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    profilePicture: "",
  });

  const [signupPreview, setSignupPreview] = useState("");
  const [signupFileName, setSignupFileName] = useState("");

  const [selectedDeckId, setSelectedDeckId] = useState("");
  const [deckForm, setDeckForm] = useState({
    title: "",
    description: "",
  });

  const [cardForm, setCardForm] = useState({
    question: "",
    answer: "",
  });

  const [editingDeckId, setEditingDeckId] = useState("");
  const [editingCardId, setEditingCardId] = useState("");

  const [flip, setFlip] = useState(false);
  const [studyIndex, setStudyIndex] = useState(0);
  const [shuffleMode, setShuffleMode] = useState(false);
  const [studyOrder, setStudyOrder] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(DECKS_KEY, JSON.stringify(allDecks));
  }, [allDecks]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [currentUser]);

  useEffect(() => {
    if (!dashboardToast) return;
    const timer = setTimeout(() => setDashboardToast(""), 2500);
    return () => clearTimeout(timer);
  }, [dashboardToast]);

  const userDecks = useMemo(() => {
    if (!currentUser) return [];
    return allDecks[currentUser.email] || [];
  }, [allDecks, currentUser]);

  const selectedDeck =
    userDecks.find((deck) => deck.id === selectedDeckId) || userDecks[0] || null;

  useEffect(() => {
    if (!selectedDeck && userDecks.length > 0) {
      setSelectedDeckId(userDecks[0].id);
    }
    if (userDecks.length === 0) {
      setSelectedDeckId("");
    }
  }, [userDecks, selectedDeck]);

  useEffect(() => {
    if (!selectedDeck) {
      setStudyOrder([]);
      setStudyIndex(0);
      setFlip(false);
      return;
    }

    const cards = [...selectedDeck.cards];
    const ordered = shuffleMode ? shuffleArray(cards) : cards;
    setStudyOrder(ordered);
    setStudyIndex(0);
    setFlip(false);
  }, [selectedDeck, shuffleMode]);

  const currentCard = studyOrder[studyIndex] || null;

  const stats = useMemo(() => {
    const totalDecks = userDecks.length;
    const totalCards = userDecks.reduce((sum, deck) => sum + deck.cards.length, 0);
    const studied = userDecks.reduce(
      (sum, deck) => sum + Object.values(deck.progress || {}).filter((v) => v.seen).length,
      0
    );
    const mastered = userDecks.reduce(
      (sum, deck) => sum + Object.values(deck.progress || {}).filter((v) => v.mastered).length,
      0
    );

    return { totalDecks, totalCards, studied, mastered };
  }, [userDecks]);

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  function switchAuthMode(mode) {
    setAuthMode(mode);
    setAuthError("");
    if (mode === "login") {
      setSignupErrors({});
    } else {
      setLoginErrors({});
      setAuthMessage("");
    }
  }

  function handleLoginChange(e) {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
    setLoginErrors((prev) => ({ ...prev, [name]: "" }));
    setAuthError("");
  }

  function handleSignupChange(e) {
    const { name, value } = e.target;
    setSignupForm((prev) => ({ ...prev, [name]: value }));
    setSignupErrors((prev) => ({ ...prev, [name]: "" }));
    setAuthError("");
    setAuthMessage("");
  }

  function handleDeckChange(e) {
    const { name, value } = e.target;
    setDeckForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleCardChange(e) {
    const { name, value } = e.target;
    setCardForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSignupImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setSignupFileName(file.name);
    setSignupErrors((prev) => ({ ...prev, profilePicture: "" }));
    setAuthMessage("");

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || "");
      setSignupForm((prev) => ({ ...prev, profilePicture: result }));
      setSignupPreview(result);
    };
    reader.readAsDataURL(file);
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePassword(password) {
    return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password);
  }

  function validateLoginForm() {
    const errors = {};

    if (!loginForm.email.trim()) {
      errors.email = "* Email is required";
    } else if (!validateEmail(loginForm.email)) {
      errors.email = "* Invalid email address";
    }

    if (!loginForm.password) {
      errors.password = "* Password is required";
    }

    return errors;
  }

  function validateSignupForm() {
    const errors = {};

    if (!signupForm.firstName.trim()) {
      errors.firstName = "* First name is required";
    }

    if (!signupForm.lastName.trim()) {
      errors.lastName = "* Last name is required";
    }

    if (!signupForm.email.trim()) {
      errors.email = "* Email is required";
    } else if (!validateEmail(signupForm.email)) {
      errors.email = "* Invalid email address";
    }

    if (!signupForm.password) {
      errors.password = "* Password is required";
    } else if (!validatePassword(signupForm.password)) {
      errors.password = "* Password must be at least 8 characters with letters and numbers";
    }

    if (!signupForm.confirmPassword) {
      errors.confirmPassword = "* Confirm password is required";
    } else if (signupForm.password !== signupForm.confirmPassword) {
      errors.confirmPassword = "* Passwords do not match";
    }

    if (!signupForm.profilePicture) {
      errors.profilePicture = "* Profile picture is required";
    }

    return errors;
  }

  function handleSignup(e) {
    e.preventDefault();
    setAuthError("");
    setAuthMessage("");

    const errors = validateSignupForm();
    setSignupErrors(errors);

    if (Object.keys(errors).length > 0) return;

    const exists = users.some(
      (user) => user.email.toLowerCase() === signupForm.email.toLowerCase()
    );

    if (exists) {
      setSignupErrors((prev) => ({
        ...prev,
        email: "* This email is already registered",
      }));
      return;
    }

    const newUser = {
      id: crypto.randomUUID(),
      firstName: signupForm.firstName.trim(),
      lastName: signupForm.lastName.trim(),
      email: signupForm.email.trim().toLowerCase(),
      password: signupForm.password,
      profilePicture: signupForm.profilePicture,
    };

    setUsers((prev) => [...prev, newUser]);
    setAllDecks((prev) => ({
      ...prev,
      [newUser.email]: [],
    }));

    setSignupForm({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      profilePicture: "",
    });
    setSignupPreview("");
    setSignupFileName("");
    setSignupErrors({});
    setAuthMode("login");
    setLoginForm({ email: newUser.email, password: "" });
    setAuthMessage("Create account successfully. Please log in.");
  }

  function handleLogin(e) {
    e.preventDefault();
    setAuthError("");

    const errors = validateLoginForm();
    setLoginErrors(errors);

    if (Object.keys(errors).length > 0) return;

    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === loginForm.email.toLowerCase().trim() &&
        user.password === loginForm.password
    );

    if (!foundUser) {
      setAuthError("Invalid email or password.");
      return;
    }

    setCurrentUser(foundUser);
    setLoginForm({ email: "", password: "" });
    setLoginErrors({});
    setAuthMessage("");
    setDashboardToast("Login successfully.");
  }

  function handleLogout() {
    setCurrentUser(null);
    setSelectedDeckId("");
    setDeckForm({ title: "", description: "" });
    setCardForm({ question: "", answer: "" });
    setEditingDeckId("");
    setEditingCardId("");
    setStudyIndex(0);
    setFlip(false);
  }

  function updateCurrentUserDecks(nextDecks) {
    if (!currentUser) return;
    setAllDecks((prev) => ({
      ...prev,
      [currentUser.email]: nextDecks,
    }));
  }

  function createDeck(e) {
    e.preventDefault();
    if (!currentUser) return;
    if (!deckForm.title.trim()) return;

    if (editingDeckId) {
      const nextDecks = userDecks.map((deck) =>
        deck.id === editingDeckId
          ? {
              ...deck,
              title: deckForm.title.trim(),
              description: deckForm.description.trim(),
            }
          : deck
      );

      updateCurrentUserDecks(nextDecks);
      setEditingDeckId("");
      setDeckForm({ title: "", description: "" });
      return;
    }

    const newDeck = {
      id: crypto.randomUUID(),
      title: deckForm.title.trim(),
      description: deckForm.description.trim(),
      cards: [],
      progress: {},
    };

    const nextDecks = [...userDecks, newDeck];
    updateCurrentUserDecks(nextDecks);
    setSelectedDeckId(newDeck.id);
    setDeckForm({ title: "", description: "" });
  }

  function startEditDeck(deck) {
    setEditingDeckId(deck.id);
    setDeckForm({
      title: deck.title,
      description: deck.description || "",
    });
    setSelectedDeckId(deck.id);
  }

  function cancelEditDeck() {
    setEditingDeckId("");
    setDeckForm({ title: "", description: "" });
  }

  function deleteDeck(deckId) {
    const nextDecks = userDecks.filter((deck) => deck.id !== deckId);
    updateCurrentUserDecks(nextDecks);

    if (selectedDeckId === deckId) {
      setSelectedDeckId(nextDecks[0]?.id || "");
    }

    if (editingDeckId === deckId) {
      cancelEditDeck();
    }

    if (selectedDeck?.id === deckId) {
      cancelEditCard();
    }
  }

  function addCard(e) {
    e.preventDefault();
    if (!selectedDeck) return;
    if (!cardForm.question.trim() || !cardForm.answer.trim()) return;

    if (editingCardId) {
      const nextDecks = userDecks.map((deck) =>
        deck.id === selectedDeck.id
          ? {
              ...deck,
              cards: deck.cards.map((card) =>
                card.id === editingCardId
                  ? {
                      ...card,
                      question: cardForm.question.trim(),
                      answer: cardForm.answer.trim(),
                    }
                  : card
              ),
            }
          : deck
      );

      updateCurrentUserDecks(nextDecks);
      setEditingCardId("");
      setCardForm({ question: "", answer: "" });
      return;
    }

    const newCard = {
      id: crypto.randomUUID(),
      question: cardForm.question.trim(),
      answer: cardForm.answer.trim(),
    };

    const nextDecks = userDecks.map((deck) =>
      deck.id === selectedDeck.id
        ? { ...deck, cards: [...deck.cards, newCard] }
        : deck
    );

    updateCurrentUserDecks(nextDecks);
    setCardForm({ question: "", answer: "" });
  }

  function startEditCard(card) {
    setEditingCardId(card.id);
    setCardForm({
      question: card.question,
      answer: card.answer,
    });
  }

  function cancelEditCard() {
    setEditingCardId("");
    setCardForm({ question: "", answer: "" });
  }

  function deleteCard(cardId) {
    if (!selectedDeck) return;

    const nextDecks = userDecks.map((deck) => {
      if (deck.id !== selectedDeck.id) return deck;

      const nextProgress = { ...(deck.progress || {}) };
      delete nextProgress[cardId];

      return {
        ...deck,
        cards: deck.cards.filter((card) => card.id !== cardId),
        progress: nextProgress,
      };
    });

    updateCurrentUserDecks(nextDecks);

    if (editingCardId === cardId) {
      cancelEditCard();
    }
  }

  function markCard(mastered) {
    if (!selectedDeck || !currentCard) return;

    const nextDecks = userDecks.map((deck) => {
      if (deck.id !== selectedDeck.id) return deck;

      const progress = {
        ...(deck.progress || {}),
        [currentCard.id]: {
          seen: true,
          mastered,
        },
      };

      return { ...deck, progress };
    });

    updateCurrentUserDecks(nextDecks);

    if (studyIndex < studyOrder.length - 1) {
      setStudyIndex((prev) => prev + 1);
      setFlip(false);
    }
  }

  function nextCard() {
    if (studyIndex < studyOrder.length - 1) {
      setStudyIndex((prev) => prev + 1);
      setFlip(false);
    }
  }

  function prevCard() {
    if (studyIndex > 0) {
      setStudyIndex((prev) => prev - 1);
      setFlip(false);
    }
  }

  function deckProgress(deck) {
    const total = deck.cards.length;
    const progress = deck.progress || {};
    const mastered = Object.values(progress).filter((v) => v.mastered).length;
    const percent = total === 0 ? 0 : Math.round((mastered / total) * 100);

    return { total, mastered, percent };
  }

  if (!currentUser) {
    return (
      <AuthPage
        theme={theme}
        toggleTheme={toggleTheme}
        authMode={authMode}
        switchAuthMode={switchAuthMode}
        authError={authError}
        authMessage={authMessage}
        loginForm={loginForm}
        signupForm={signupForm}
        loginErrors={loginErrors}
        signupErrors={signupErrors}
        signupPreview={signupPreview}
        signupFileName={signupFileName}
        handleLoginChange={handleLoginChange}
        handleSignupChange={handleSignupChange}
        handleSignupImage={handleSignupImage}
        handleLogin={handleLogin}
        handleSignup={handleSignup}
      />
    );
  }

  return (
    <div className="page app-page">
      {dashboardToast && <div className="dashboard-toast">{dashboardToast}</div>}

      <Topbar
        theme={theme}
        toggleTheme={toggleTheme}
        currentUser={currentUser}
        handleLogout={handleLogout}
      />

      <Dashboard
        stats={stats}
        userDecks={userDecks}
        selectedDeckId={selectedDeckId}
        setSelectedDeckId={setSelectedDeckId}
        selectedDeck={selectedDeck}
        deckForm={deckForm}
        handleDeckChange={handleDeckChange}
        createDeck={createDeck}
        deleteDeck={deleteDeck}
        deckProgress={deckProgress}
        editingDeckId={editingDeckId}
        startEditDeck={startEditDeck}
        cancelEditDeck={cancelEditDeck}
        cardForm={cardForm}
        handleCardChange={handleCardChange}
        addCard={addCard}
        deleteCard={deleteCard}
        editingCardId={editingCardId}
        startEditCard={startEditCard}
        cancelEditCard={cancelEditCard}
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
    </div>
  );
}

function shuffleArray(array) {
  const copied = [...array];
  for (let i = copied.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copied[i], copied[j]] = [copied[j], copied[i]];
  }
  return copied;
}

export default App;