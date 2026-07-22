import { describe, it, expect } from 'vitest';
import {
    getLeftBowerSuit,
    effectiveSuit,
    isTrump,
    isLeftBower,
    isRightBower,
    cardIsHigher,
} from './game';
import type { Card } from './types';

describe('getLeftBowerSuit', () => {
    it('returns diamonds when trump is hearts', () => {
        expect(getLeftBowerSuit('hearts')).toBe('diamonds');
    });

    it('returns hearts when trump is diamonds', () => {
        expect(getLeftBowerSuit('diamonds')).toBe('hearts');
    });

    it('returns spades when trump is clubs', () => {
        expect(getLeftBowerSuit('clubs')).toBe('spades');
    });

    it('returns clubs when trump is spades', () => {
        expect(getLeftBowerSuit('spades')).toBe('clubs');
    });
});

describe('effectiveSuit', () => {
    it('returns the card\'s own suit for a plain non-jack card', () => {
        const card: Card = { suit: 'hearts', rank: '9' };
        expect(effectiveSuit(card, 'clubs')).toBe('hearts');
    });

    it('returns its own suit for the right bower (jack of the trump suit)', () => {
        const card: Card = { suit: 'clubs', rank: 'J' };
        expect(effectiveSuit(card, 'clubs')).toBe('clubs');
    });

    it('returns the trump suit for the left bower (same-color jack)', () => {
        const card: Card = { suit: 'spades', rank: 'J' };
        expect(effectiveSuit(card, 'clubs')).toBe('clubs');
    });

    it('returns its own suit for a jack of an unrelated suit', () => {
        const card: Card = { suit: 'hearts', rank: 'J' };
        expect(effectiveSuit(card, 'clubs')).toBe('hearts');
    });
});

describe('isTrump', () => {
    it('returns true for a plain card of the trump suit', () => {
        const card: Card = { suit: 'clubs', rank: '9' };
        expect(isTrump(card, 'clubs')).toBe(true);
    });

    it('returns true for the left bower', () => {
        const card: Card = { suit: 'spades', rank: 'J' };
        expect(isTrump(card, 'clubs')).toBe(true);
    });

    it('returns false for a non-jack card of a different suit', () => {
        const card: Card = { suit: 'hearts', rank: '9' };
        expect(isTrump(card, 'clubs')).toBe(false);
    });

    it('returns false for a jack of an unrelated (non-left-bower) suit', () => {
        const card: Card = { suit: 'diamonds', rank: 'J' };
        expect(isTrump(card, 'clubs')).toBe(false);
    });
});

describe('isLeftBower', () => {
    it('returns true for the jack matching the left-bower suit', () => {
        const card: Card = { suit: 'spades', rank: 'J' };
        expect(isLeftBower(card, 'clubs')).toBe(true);
    });

    it('returns false for the jack of the trump suit itself (right bower)', () => {
        const card: Card = { suit: 'clubs', rank: 'J' };
        expect(isLeftBower(card, 'clubs')).toBe(false);
    });

    it('returns false for a non-jack card of the left-bower suit', () => {
        const card: Card = { suit: 'spades', rank: '9' };
        expect(isLeftBower(card, 'clubs')).toBe(false);
    });

    it('returns false for a jack of an unrelated suit', () => {
        const card: Card = { suit: 'hearts', rank: 'J' };
        expect(isLeftBower(card, 'clubs')).toBe(false);
    });
});

describe('isRightBower', () => {
    it('returns true for the jack of the trump suit', () => {
        const card: Card = { suit: 'clubs', rank: 'J' };
        expect(isRightBower(card, 'clubs')).toBe(true);
    });

    it('returns false for the jack of the left-bower suit', () => {
        const card: Card = { suit: 'spades', rank: 'J' };
        expect(isRightBower(card, 'clubs')).toBe(false);
    });

    it('returns false for a non-jack card of the trump suit', () => {
        const card: Card = { suit: 'clubs', rank: '9' };
        expect(isRightBower(card, 'clubs')).toBe(false);
    });
});

describe('cardIsHigher', () => {
    const trump = 'clubs';
    // An arbitrary off-trump lead card, reused whenever a test doesn't
    // care which suit was led (e.g. because trump is already involved).
    const irrelevantLead: Card = { suit: 'diamonds', rank: '9' };

    it('ranks any trump card above any non-trump card', () => {
        const trumpNine: Card = { suit: 'clubs', rank: '9' };
        const offSuitAce: Card = { suit: 'hearts', rank: 'A' };
        expect(cardIsHigher(trumpNine, offSuitAce, irrelevantLead, trump)).toBe(1);
    });

    it('ranks any non-trump card below any trump card', () => {
        const trumpNine: Card = { suit: 'clubs', rank: '9' };
        const offSuitAce: Card = { suit: 'hearts', rank: 'A' };
        expect(cardIsHigher(offSuitAce, trumpNine, irrelevantLead, trump)).toBe(-1);
    });

    it('ranks the right bower above the left bower', () => {
        const rightBower: Card = { suit: 'clubs', rank: 'J' };
        const leftBower: Card = { suit: 'spades', rank: 'J' };
        expect(cardIsHigher(rightBower, leftBower, irrelevantLead, trump)).toBe(1);
        expect(cardIsHigher(leftBower, rightBower, irrelevantLead, trump)).toBe(-1);
    });

    it('ranks the right bower above every other trump card', () => {
        const rightBower: Card = { suit: 'clubs', rank: 'J' };
        const trumpAce: Card = { suit: 'clubs', rank: 'A' };
        expect(cardIsHigher(rightBower, trumpAce, irrelevantLead, trump)).toBe(1);
    });

    it('ranks the left bower above every other non-bower trump card', () => {
        const leftBower: Card = { suit: 'spades', rank: 'J' };
        const trumpAce: Card = { suit: 'clubs', rank: 'A' };
        expect(cardIsHigher(leftBower, trumpAce, irrelevantLead, trump)).toBe(1);
    });

    it('ranks non-bower trump cards by rank order', () => {
        const trumpAce: Card = { suit: 'clubs', rank: 'A' };
        const trumpKing: Card = { suit: 'clubs', rank: 'K' };
        expect(cardIsHigher(trumpAce, trumpKing, irrelevantLead, trump)).toBe(1);
        expect(cardIsHigher(trumpKing, trumpAce, irrelevantLead, trump)).toBe(-1);
    });

    it('ranks two cards that both follow the led suit by rank order', () => {
        const leadCard: Card = { suit: 'hearts', rank: '9' };
        const heartsKing: Card = { suit: 'hearts', rank: 'K' };
        const heartsTen: Card = { suit: 'hearts', rank: '10' };
        expect(cardIsHigher(heartsKing, heartsTen, leadCard, trump)).toBe(3);
    });

    it('returns 0 for two identical cards', () => {
        const leadCard: Card = { suit: 'hearts', rank: '9' };
        const card: Card = { suit: 'hearts', rank: 'Q' };
        expect(cardIsHigher(card, { ...card }, leadCard, trump)).toBe(0);
    });

    it('ranks a card following the led suit above an off-suit card, even if the off-suit card outranks it', () => {
        const leadCard: Card = { suit: 'hearts', rank: '9' };
        const followsLead: Card = { suit: 'hearts', rank: '9' };
        const offSuitAce: Card = { suit: 'diamonds', rank: 'A' };
        expect(cardIsHigher(followsLead, offSuitAce, leadCard, trump)).toBe(1);
        expect(cardIsHigher(offSuitAce, followsLead, leadCard, trump)).toBe(-1);
    });

    it('treats two off-suit, non-trump cards as equally unable to win, regardless of rank', () => {
        const leadCard: Card = { suit: 'spades', rank: '9' };
        const heartsKing: Card = { suit: 'hearts', rank: 'K' };
        const diamondsNine: Card = { suit: 'diamonds', rank: '9' };
        expect(cardIsHigher(heartsKing, diamondsNine, leadCard, trump)).toBe(0);
    });
});
