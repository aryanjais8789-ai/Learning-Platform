/**
 * FlashcardContext — manages decks, cards, and SRS state.
 * Uses useReducer for complex state management with localStorage persistence.
 */
import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { getNextReview } from '../features/flashcards/srs';

const FlashcardContext = createContext(null);

const STORAGE_KEY = 'studyflow-flashcards';

// ---------- Initial State ----------
function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        decks: parsed.decks || [],
        studySession: null,
        studyHistory: parsed.studyHistory || [],
      };
    }
  } catch (e) {
    console.warn('Failed to load flashcard data:', e);
  }
  return { decks: [], studySession: null, studyHistory: [] };
}

// ---------- Reducer ----------
function flashcardReducer(state, action) {
  switch (action.type) {
    // --- Deck CRUD ---
    case 'CREATE_DECK': {
      const newDeck = {
        id: uuidv4(),
        name: action.payload.name,
        description: action.payload.description || '',
        color: action.payload.color || '#6366F1',
        cards: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return { ...state, decks: [...state.decks, newDeck] };
    }

    case 'UPDATE_DECK': {
      return {
        ...state,
        decks: state.decks.map(d =>
          d.id === action.payload.id
            ? { ...d, ...action.payload.updates, updatedAt: new Date().toISOString() }
            : d
        ),
      };
    }

    case 'DELETE_DECK': {
      return {
        ...state,
        decks: state.decks.filter(d => d.id !== action.payload.id),
      };
    }

    // --- Card CRUD ---
    case 'ADD_CARD': {
      const { deckId, front, back } = action.payload;
      const newCard = {
        id: uuidv4(),
        front,
        back,
        // SRS fields (SM-2)
        easeFactor: 2.5,
        interval: 0,
        repetitions: 0,
        nextReviewDate: new Date().toISOString(),
        lastReviewDate: null,
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        decks: state.decks.map(d =>
          d.id === deckId
            ? { ...d, cards: [...d.cards, newCard], updatedAt: new Date().toISOString() }
            : d
        ),
      };
    }

    case 'UPDATE_CARD': {
      const { deckId, cardId, updates } = action.payload;
      return {
        ...state,
        decks: state.decks.map(d =>
          d.id === deckId
            ? {
              ...d,
              cards: d.cards.map(c => (c.id === cardId ? { ...c, ...updates } : c)),
              updatedAt: new Date().toISOString(),
            }
            : d
        ),
      };
    }

    case 'DELETE_CARD': {
      const { deckId, cardId } = action.payload;
      return {
        ...state,
        decks: state.decks.map(d =>
          d.id === deckId
            ? { ...d, cards: d.cards.filter(c => c.id !== cardId), updatedAt: new Date().toISOString() }
            : d
        ),
      };
    }

    // --- SRS Review ---
    case 'REVIEW_CARD': {
      const { deckId, cardId, quality } = action.payload;
      return {
        ...state,
        decks: state.decks.map(d =>
          d.id === deckId
            ? {
              ...d,
              cards: d.cards.map(c => {
                if (c.id !== cardId) return c;
                const updated = getNextReview(c, quality);
                return { ...c, ...updated, lastReviewDate: new Date().toISOString() };
              }),
              updatedAt: new Date().toISOString(),
            }
            : d
        ),
      };
    }

    // --- Study Session ---
    case 'START_STUDY_SESSION': {
      return {
        ...state,
        studySession: {
          deckId: action.payload.deckId,
          startedAt: new Date().toISOString(),
          cardsReviewed: 0,
          ratings: { again: 0, hard: 0, good: 0, easy: 0 },
        },
      };
    }

    case 'UPDATE_STUDY_SESSION': {
      if (!state.studySession) return state;
      return {
        ...state,
        studySession: {
          ...state.studySession,
          cardsReviewed: state.studySession.cardsReviewed + 1,
          ratings: {
            ...state.studySession.ratings,
            [action.payload.rating]: state.studySession.ratings[action.payload.rating] + 1,
          },
        },
      };
    }

    case 'END_STUDY_SESSION': {
      if (!state.studySession) return state;
      const completedSession = {
        ...state.studySession,
        endedAt: new Date().toISOString(),
      };
      return {
        ...state,
        studySession: null,
        studyHistory: [...state.studyHistory, completedSession],
      };
    }

    // --- Bulk Import ---
    case 'IMPORT_DECKS': {
      return { ...state, decks: action.payload.decks };
    }

    default:
      return state;
  }
}

// ---------- Provider ----------
export function FlashcardProvider({ children }) {
  const [state, dispatch] = useReducer(flashcardReducer, null, getInitialState);

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ decks: state.decks, studyHistory: state.studyHistory })
    );
  }, [state.decks, state.studyHistory]);

  // --- Action creators ---
  const createDeck = useCallback((name, description, color) => {
    dispatch({ type: 'CREATE_DECK', payload: { name, description, color } });
  }, []);

  const updateDeck = useCallback((id, updates) => {
    dispatch({ type: 'UPDATE_DECK', payload: { id, updates } });
  }, []);

  const deleteDeck = useCallback((id) => {
    dispatch({ type: 'DELETE_DECK', payload: { id } });
  }, []);

  const addCard = useCallback((deckId, front, back) => {
    dispatch({ type: 'ADD_CARD', payload: { deckId, front, back } });
  }, []);

  const updateCard = useCallback((deckId, cardId, updates) => {
    dispatch({ type: 'UPDATE_CARD', payload: { deckId, cardId, updates } });
  }, []);

  const deleteCard = useCallback((deckId, cardId) => {
    dispatch({ type: 'DELETE_CARD', payload: { deckId, cardId } });
  }, []);

  const reviewCard = useCallback((deckId, cardId, quality) => {
    dispatch({ type: 'REVIEW_CARD', payload: { deckId, cardId, quality } });
  }, []);

  const startStudySession = useCallback((deckId) => {
    dispatch({ type: 'START_STUDY_SESSION', payload: { deckId } });
  }, []);

  const updateStudySession = useCallback((rating) => {
    dispatch({ type: 'UPDATE_STUDY_SESSION', payload: { rating } });
  }, []);

  const endStudySession = useCallback(() => {
    dispatch({ type: 'END_STUDY_SESSION' });
  }, []);

  const importDecks = useCallback((decks) => {
    dispatch({ type: 'IMPORT_DECKS', payload: { decks } });
  }, []);

  /**
   * Get all cards due for review in a given deck.
   * A card is "due" if its nextReviewDate is <= now.
   */
  const getDueCards = useCallback((deckId) => {
    const deck = state.decks.find(d => d.id === deckId);
    if (!deck) return [];
    const now = new Date();
    return deck.cards.filter(c => new Date(c.nextReviewDate) <= now);
  }, [state.decks]);

  const value = {
    decks: state.decks,
    studySession: state.studySession,
    studyHistory: state.studyHistory,
    createDeck,
    updateDeck,
    deleteDeck,
    addCard,
    updateCard,
    deleteCard,
    reviewCard,
    startStudySession,
    updateStudySession,
    endStudySession,
    importDecks,
    getDueCards,
  };

  return (
    <FlashcardContext.Provider value={value}>
      {children}
    </FlashcardContext.Provider>
  );
}

export function useFlashcards() {
  const ctx = useContext(FlashcardContext);
  if (!ctx) throw new Error('useFlashcards must be used within FlashcardProvider');
  return ctx;
}
