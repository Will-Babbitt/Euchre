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

    it('ranks any trump card above any non-trump card', () => {
        const trumpNine: Card = { suit: 'clubs', rank: '9' };
        const offSuitAce: Card = { suit: 'hearts', rank: 'A' };
        expect(cardIsHigher(trumpNine, offSuitAce, trump)).toBe(1);
    });

    it('ranks any non-trump card below any trump card', () => {
        const trumpNine: Card = { suit: 'clubs', rank: '9' };
        const offSuitAce: Card = { suit: 'hearts', rank: 'A' };
        expect(cardIsHigher(offSuitAce, trumpNine, trump)).toBe(-1);
    });

    it('ranks the right bower above the left bower', () => {
        const rightBower: Card = { suit: 'clubs', rank: 'J' };
        const leftBower: Card = { suit: 'spades', rank: 'J' };
        expect(cardIsHigher(rightBower, leftBower, trump)).toBe(1);
        expect(cardIsHigher(leftBower, rightBower, trump)).toBe(-1);
    });

    it('ranks the right bower above every other trump card', () => {
        const rightBower: Card = { suit: 'clubs', rank: 'J' };
        const trumpAce: Card = { suit: 'clubs', rank: 'A' };
        expect(cardIsHigher(rightBower, trumpAce, trump)).toBe(1);
    });

    it('ranks the left bower above every other non-bower trump card', () => {
        const leftBower: Card = { suit: 'spades', rank: 'J' };
        const trumpAce: Card = { suit: 'clubs', rank: 'A' };
        expect(cardIsHigher(leftBower, trumpAce, trump)).toBe(1);
    });

    it('ranks non-bower trump cards by rank order', () => {
        const trumpAce: Card = { suit: 'clubs', rank: 'A' };
        const trumpKing: Card = { suit: 'clubs', rank: 'K' };
        expect(cardIsHigher(trumpAce, trumpKing, trump)).toBe(1);
        expect(cardIsHigher(trumpKing, trumpAce, trump)).toBe(-1);
    });

    it('ranks non-trump cards of the same suit by rank order', () => {
        const heartsKing: Card = { suit: 'hearts', rank: 'K' };
        const heartsTen: Card = { suit: 'hearts', rank: '10' };
        expect(cardIsHigher(heartsKing, heartsTen, trump)).toBe(3);
    });

    it('returns 0 for two identical cards', () => {
        const card: Card = { suit: 'hearts', rank: 'Q' };
        expect(cardIsHigher(card, { ...card }, trump)).toBe(0);
    });

    // Documents current behavior: since neither card is trump, the function falls
    // straight to rank comparison and never looks at suit, so two non-trump cards
    // of the same rank but different suits compare as equal.
    it('treats non-trump cards of the same rank as equal regardless of suit', () => {
        const heartsKing: Card = { suit: 'hearts', rank: 'K' };
        const diamondsKing: Card = { suit: 'diamonds', rank: 'K' };
        expect(cardIsHigher(heartsKing, diamondsKing, trump)).toBe(0);
    });
});
