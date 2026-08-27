/**
 * DeckEditor — view and manage cards within a single deck.
 * Shows all cards in a list with inline add/edit/delete.
 */
import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Plus,
  ArrowLeft,
  Play,
  Edit3,
  Trash2,
  ChevronRight,
  BookOpen,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { useFlashcards } from '../../contexts/FlashcardContext';
import { formatInterval } from './srs';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import SearchBar from '../../components/ui/SearchBar';

export default function DeckEditor() {
  const { deckId } = useParams();
  const navigate = useNavigate();
  const { decks, addCard, updateCard, deleteCard, getDueCards } = useFlashcards();

  const deck = decks.find((d) => d.id === deckId);

  const [showCardModal, setShowCardModal] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [search, setSearch] = useState('');
  const [cardForm, setCardForm] = useState({ front: '', back: '' });

  const dueCards = useMemo(() => (deck ? getDueCards(deck.id) : []), [deck, getDueCards]);

  const filteredCards = useMemo(() => {
    if (!deck) return [];
    if (!search.trim()) return deck.cards;
    const q = search.toLowerCase();
    return deck.cards.filter(
      (c) => c.front.toLowerCase().includes(q) || c.back.toLowerCase().includes(q)
    );
  }, [deck, search]);

  // If deck not found
  if (!deck) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Deck not found"
        description="This deck may have been deleted."
        action="Back to Decks"
        onAction={() => navigate('/flashcards')}
      />
    );
  }

  const handleSaveCard = () => {
    if (!cardForm.front.trim() || !cardForm.back.trim()) return;
    if (editingCard) {
      updateCard(deck.id, editingCard.id, { front: cardForm.front, back: cardForm.back });
    } else {
      addCard(deck.id, cardForm.front, cardForm.back);
    }
    setShowCardModal(false);
    setEditingCard(null);
    setCardForm({ front: '', back: '' });
  };

  const openEditCard = (card) => {
    setEditingCard(card);
    setCardForm({ front: card.front, back: card.back });
    setShowCardModal(true);
  };

  const handleDeleteCard = (cardId) => {
    deleteCard(deck.id, cardId);
    setDeleteConfirm(null);
  };

  const getCardStatus = (card) => {
    const now = new Date();
    const nextReview = new Date(card.nextReviewDate);
    if (card.repetitions === 0 && !card.lastReviewDate) return 'new';
    if (nextReview <= now) return 'due';
    if (card.repetitions >= 3) return 'mastered';
    return 'learning';
  };

  return (
    <div>
      {/* Breadcrumb & header */}
      <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)] mb-6">
        <Link
          to="/flashcards"
          className="flex items-center gap-1 hover:text-accent-primary transition-colors"
        >
          <ArrowLeft size={14} />
          Flashcards
        </Link>
        <ChevronRight size={14} className="text-[var(--text-tertiary)]" />
        <span className="text-[var(--text-primary)] font-medium">{deck.name}</span>
      </div>

      {/* Deck header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${deck.color}15`, color: deck.color }}
          >
            <BookOpen size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[var(--text-primary)]">{deck.name}</h1>
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)] mt-0.5">
              <span>{deck.cards.length} cards</span>
              {dueCards.length > 0 && (
                <Badge variant="warning" size="sm" dot>
                  {dueCards.length} due
                </Badge>
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="gradient"
            onClick={() => navigate(`/flashcards/${deck.id}/study`)}
            disabled={deck.cards.length === 0}
          >
            <Play size={16} /> Study Now
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setEditingCard(null);
              setCardForm({ front: '', back: '' });
              setShowCardModal(true);
            }}
          >
            <Plus size={16} /> Add Card
          </Button>
        </div>
      </div>

      {/* Search */}
      {deck.cards.length > 3 && (
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search cards..."
          className="max-w-md mb-6"
        />
      )}

      {/* Cards list */}
      {deck.cards.length === 0 ? (
        <EmptyState
          icon={Plus}
          title="No cards yet"
          description="Add your first flashcard to start learning."
          action="Add First Card"
          onAction={() => setShowCardModal(true)}
        />
      ) : (
        <div className="space-y-2 stagger-children">
          {filteredCards.map((card, index) => {
            const status = getCardStatus(card);
            const statusConfig = {
              new: { label: 'New', variant: 'info', icon: BookOpen },
              due: { label: 'Due', variant: 'warning', icon: Clock },
              learning: { label: 'Learning', variant: 'primary', icon: Edit3 },
              mastered: { label: 'Mastered', variant: 'success', icon: CheckCircle2 },
            };
            const cfg = statusConfig[status];

            return (
              <Card key={card.id} className="group">
                <div className="flex items-start gap-4">
                  {/* Card number */}
                  <span className="text-xs font-mono text-[var(--text-tertiary)] mt-1 w-6 text-right shrink-0">
                    {index + 1}
                  </span>

                  {/* Card content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[var(--text-primary)] line-clamp-2">
                          {card.front}
                        </p>
                        <p className="text-sm text-[var(--text-secondary)] mt-1 line-clamp-2">
                          {card.back}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge variant={cfg.variant} size="sm">
                          {cfg.label}
                        </Badge>
                        {card.interval > 0 && (
                          <span className="text-[10px] text-[var(--text-tertiary)]">
                            {formatInterval(card.interval)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button
                      onClick={() => openEditCard(card)}
                      className="p-1.5 rounded-lg text-[var(--text-tertiary)] hover:text-accent-primary hover:bg-accent-primary/10 transition-colors cursor-pointer"
                      aria-label="Edit card"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(card)}
                      className="p-1.5 rounded-lg text-[var(--text-tertiary)] hover:text-accent-danger hover:bg-accent-danger/10 transition-colors cursor-pointer"
                      aria-label="Delete card"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add/Edit Card Modal */}
      <Modal
        isOpen={showCardModal}
        onClose={() => { setShowCardModal(false); setEditingCard(null); }}
        title={editingCard ? 'Edit Card' : 'Add New Card'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
              Front (Question)
            </label>
            <textarea
              value={cardForm.front}
              onChange={(e) => setCardForm({ ...cardForm, front: e.target.value })}
              placeholder="Enter the question or term..."
              rows={3}
              autoFocus
              className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/30 focus:border-[var(--border-focus)] transition-all duration-200 resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
              Back (Answer)
            </label>
            <textarea
              value={cardForm.back}
              onChange={(e) => setCardForm({ ...cardForm, back: e.target.value })}
              placeholder="Enter the answer or definition..."
              rows={3}
              className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/30 focus:border-[var(--border-focus)] transition-all duration-200 resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" className="flex-1" onClick={() => { setShowCardModal(false); setEditingCard(null); }}>
              Cancel
            </Button>
            <Button
              variant="gradient"
              className="flex-1"
              onClick={handleSaveCard}
              disabled={!cardForm.front.trim() || !cardForm.back.trim()}
            >
              {editingCard ? 'Save Changes' : 'Add Card'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Card Confirmation */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Card?"
        size="sm"
      >
        <div>
          <p className="text-sm text-[var(--text-secondary)] mb-6">
            Delete this card? This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button variant="ghost" className="flex-1" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button variant="danger" className="flex-1" onClick={() => handleDeleteCard(deleteConfirm.id)}>
              Delete Card
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
