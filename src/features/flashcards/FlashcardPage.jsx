/**
 * FlashcardPage — main flashcard dashboard showing all decks.
 * Users can create, edit, delete decks and start study sessions.
 */
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Layers,
  Play,
  Edit3,
  Trash2,
  Clock,
  MoreVertical,
  BookOpen,
} from 'lucide-react';
import { useFlashcards } from '../../contexts/FlashcardContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import SearchBar from '../../components/ui/SearchBar';

// Preset deck colors
const DECK_COLORS = [
  '#6366F1', '#8B5CF6', '#06B6D4', '#10B981',
  '#F59E0B', '#EF4444', '#EC4899', '#14B8A6',
];

export default function FlashcardPage() {
  const navigate = useNavigate();
  const { decks, createDeck, updateDeck, deleteDeck, getDueCards } = useFlashcards();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingDeck, setEditingDeck] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [search, setSearch] = useState('');
  const [newDeck, setNewDeck] = useState({ name: '', description: '', color: '#6366F1' });
  const [activeMenu, setActiveMenu] = useState(null);

  // Filter decks by search
  const filteredDecks = useMemo(() => {
    if (!search.trim()) return decks;
    const q = search.toLowerCase();
    return decks.filter(
      (d) => d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
    );
  }, [decks, search]);

  // Handle create/edit deck
  const handleSaveDeck = () => {
    if (!newDeck.name.trim()) return;
    if (editingDeck) {
      updateDeck(editingDeck.id, {
        name: newDeck.name,
        description: newDeck.description,
        color: newDeck.color,
      });
    } else {
      createDeck(newDeck.name, newDeck.description, newDeck.color);
    }
    setShowCreateModal(false);
    setEditingDeck(null);
    setNewDeck({ name: '', description: '', color: '#6366F1' });
  };

  const openEditModal = (deck) => {
    setEditingDeck(deck);
    setNewDeck({ name: deck.name, description: deck.description, color: deck.color });
    setShowCreateModal(true);
    setActiveMenu(null);
  };

  const handleDelete = (id) => {
    deleteDeck(id);
    setDeleteConfirm(null);
    setActiveMenu(null);
  };

  return (
    <div>
      {/* Page header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Your Flashcard Decks
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {decks.length} {decks.length === 1 ? 'deck' : 'decks'} · {decks.reduce((sum, d) => sum + d.cards.length, 0)} total cards
          </p>
        </div>
        <Button variant="gradient" onClick={() => { setEditingDeck(null); setNewDeck({ name: '', description: '', color: '#6366F1' }); setShowCreateModal(true); }}>
          <Plus size={18} />
          New Deck
        </Button>
      </div>

      {/* Search */}
      {decks.length > 0 && (
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search decks..."
          className="max-w-md mb-6"
        />
      )}

      {/* Deck grid */}
      {filteredDecks.length === 0 && !search ? (
        <EmptyState
          icon={Layers}
          title="No flashcard decks yet"
          description="Create your first deck to start learning with spaced repetition."
          action="Create Your First Deck"
          onAction={() => setShowCreateModal(true)}
        />
      ) : filteredDecks.length === 0 && search ? (
        <EmptyState
          icon={Layers}
          title="No results found"
          description={`No decks match "${search}".`}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
          {filteredDecks.map((deck) => {
            const dueCards = getDueCards(deck.id);
            const totalCards = deck.cards.length;
            const masteredCards = deck.cards.filter((c) => c.repetitions >= 3).length;

            return (
              <Card key={deck.id} hover className="relative group">
                {/* Color accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{ backgroundColor: deck.color }}
                />

                {/* Menu button */}
                <div className="absolute top-3 right-3">
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveMenu(activeMenu === deck.id ? null : deck.id); }}
                    className="p-1.5 rounded-lg text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                    aria-label="Deck options"
                  >
                    <MoreVertical size={16} />
                  </button>

                  {/* Dropdown menu */}
                  {activeMenu === deck.id && (
                    <div className="absolute top-8 right-0 w-40 bg-[var(--bg-card)] rounded-xl border border-[var(--border-primary)] shadow-xl py-1 z-20 animate-scale-in">
                      <button
                        onClick={() => openEditModal(deck)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors cursor-pointer"
                      >
                        <Edit3 size={14} /> Edit Deck
                      </button>
                      <button
                        onClick={() => { setDeleteConfirm(deck); setActiveMenu(null); }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-accent-danger hover:bg-accent-danger/10 transition-colors cursor-pointer"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  )}
                </div>

                {/* Deck content - click to open */}
                <div
                  onClick={() => navigate(`/flashcards/${deck.id}`)}
                  className="cursor-pointer"
                >
                  {/* Deck icon & name */}
                  <div className="flex items-start gap-3 mb-3 mt-1">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${deck.color}15`, color: deck.color }}
                    >
                      <Layers size={20} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[var(--text-primary)] truncate">
                        {deck.name}
                      </h3>
                      {deck.description && (
                        <p className="text-xs text-[var(--text-tertiary)] mt-0.5 truncate">
                          {deck.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)] mb-4">
                    <span className="flex items-center gap-1">
                      <BookOpen size={12} /> {totalCards} cards
                    </span>
                    {dueCards.length > 0 && (
                      <Badge variant="warning" size="sm" dot>
                        {dueCards.length} due
                      </Badge>
                    )}
                    {masteredCards > 0 && (
                      <Badge variant="success" size="sm">
                        {masteredCards} mastered
                      </Badge>
                    )}
                  </div>

                  {/* Mastery progress */}
                  {totalCards > 0 && (
                    <div className="mb-3">
                      <div className="w-full h-1.5 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${(masteredCards / totalCards) * 100}%`,
                            backgroundColor: deck.color,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="primary"
                      className="flex-1"
                      onClick={(e) => { e.stopPropagation(); navigate(`/flashcards/${deck.id}/study`); }}
                      disabled={totalCards === 0}
                    >
                      <Play size={14} /> Study
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={(e) => { e.stopPropagation(); navigate(`/flashcards/${deck.id}`); }}
                    >
                      <Edit3 size={14} /> Cards
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Click-away to close menus */}
      {activeMenu && (
        <div className="fixed inset-0 z-10" onClick={() => setActiveMenu(null)} />
      )}

      {/* Create/Edit Deck Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => { setShowCreateModal(false); setEditingDeck(null); }}
        title={editingDeck ? 'Edit Deck' : 'Create New Deck'}
      >
        <div className="space-y-4">
          <Input
            label="Deck Name"
            placeholder="e.g., Biology Chapter 5"
            value={newDeck.name}
            onChange={(e) => setNewDeck({ ...newDeck, name: e.target.value })}
            autoFocus
          />
          <Input
            label="Description (optional)"
            placeholder="What is this deck about?"
            value={newDeck.description}
            onChange={(e) => setNewDeck({ ...newDeck, description: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
              Color
            </label>
            <div className="flex gap-2">
              {DECK_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setNewDeck({ ...newDeck, color })}
                  className={`w-8 h-8 rounded-full transition-all duration-200 cursor-pointer ${
                    newDeck.color === color
                      ? 'ring-2 ring-offset-2 ring-offset-[var(--bg-card)] scale-110'
                      : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: color, ringColor: color }}
                  aria-label={`Select color ${color}`}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" className="flex-1" onClick={() => { setShowCreateModal(false); setEditingDeck(null); }}>
              Cancel
            </Button>
            <Button
              variant="gradient"
              className="flex-1"
              onClick={handleSaveDeck}
              disabled={!newDeck.name.trim()}
            >
              {editingDeck ? 'Save Changes' : 'Create Deck'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Deck?"
        size="sm"
      >
        <div>
          <p className="text-sm text-[var(--text-secondary)] mb-1">
            Are you sure you want to delete <strong className="text-[var(--text-primary)]">{deleteConfirm?.name}</strong>?
          </p>
          <p className="text-xs text-[var(--text-tertiary)] mb-6">
            This will permanently remove {deleteConfirm?.cards.length || 0} cards. This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button variant="ghost" className="flex-1" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button variant="danger" className="flex-1" onClick={() => handleDelete(deleteConfirm.id)}>
              <Trash2 size={16} /> Delete Deck
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
