/**
 * SM-2 Spaced Repetition Algorithm
 * 
 * Based on the SuperMemo SM-2 algorithm by Piotr Wozniak.
 * Maps user confidence ratings to interval/ease factor updates.
 * 
 * Quality ratings:
 *   0 = Again (complete blackout / wrong)
 *   1 = Hard  (significant difficulty)
 *   2 = Good  (correct with effort)
 *   3 = Easy  (perfect recall)
 */

/**
 * Calculate the next review parameters for a card based on user quality rating.
 * 
 * @param {Object} card - The card object with SRS fields
 * @param {number} card.easeFactor - Current ease factor (default 2.5)
 * @param {number} card.interval - Current interval in days
 * @param {number} card.repetitions - Number of successful repetitions
 * @param {number} quality - User rating: 0 (Again), 1 (Hard), 2 (Good), 3 (Easy)
 * @returns {Object} Updated SRS fields: { easeFactor, interval, repetitions, nextReviewDate }
 */
export function getNextReview(card, quality) {
  let { easeFactor, interval, repetitions } = card;

  // Clamp quality to valid range
  quality = Math.max(0, Math.min(3, quality));

  // Map our 0-3 scale to SM-2's 0-5 scale for ease factor calculation
  // 0 (Again) → 0, 1 (Hard) → 2, 2 (Good) → 4, 3 (Easy) → 5
  const sm2Quality = [0, 2, 4, 5][quality];

  if (quality >= 2) {
    // Correct response
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  } else {
    // Incorrect / too hard — reset
    repetitions = 0;
    interval = 1;
  }

  // Update ease factor using SM-2 formula
  easeFactor = easeFactor + (0.1 - (5 - sm2Quality) * (0.08 + (5 - sm2Quality) * 0.02));
  // Clamp ease factor to minimum of 1.3
  easeFactor = Math.max(1.3, easeFactor);

  // Calculate next review date
  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + interval);

  return {
    easeFactor: Math.round(easeFactor * 100) / 100, // Round to 2 decimal places
    interval,
    repetitions,
    nextReviewDate: nextReviewDate.toISOString(),
  };
}

/**
 * Get a human-readable label for the next review interval.
 * @param {number} interval - Interval in days
 * @returns {string} Human-readable interval (e.g., "1 day", "2 weeks", "3 months")
 */
export function formatInterval(interval) {
  if (interval < 1) return 'Now';
  if (interval === 1) return '1 day';
  if (interval < 7) return `${interval} days`;
  if (interval < 30) {
    const weeks = Math.round(interval / 7);
    return weeks === 1 ? '1 week' : `${weeks} weeks`;
  }
  if (interval < 365) {
    const months = Math.round(interval / 30);
    return months === 1 ? '1 month' : `${months} months`;
  }
  const years = Math.round(interval / 365 * 10) / 10;
  return years === 1 ? '1 year' : `${years} years`;
}

/**
 * Calculate what the next interval would be for each rating option.
 * Useful for showing preview intervals on rating buttons.
 * @param {Object} card - The card with current SRS state
 * @returns {Object} Preview intervals: { again, hard, good, easy }
 */
export function getPreviewIntervals(card) {
  return {
    again: getNextReview(card, 0).interval,
    hard: getNextReview(card, 1).interval,
    good: getNextReview(card, 2).interval,
    easy: getNextReview(card, 3).interval,
  };
}
