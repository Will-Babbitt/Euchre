import { describe, it, expect, afterEach, vi } from 'vitest';
import { DECK, dealHand, riffleShuffle, cutDeck, fisherYatesShuffle } from './deck';

afterEach(() => {
    vi.restoreAllMocks();
});

describe('riffleShuffle', () => {
    it('returns a new array, not the original reference', () => {
        const original = [...DECK];
        const shuffled = riffleShuffle(original);
        expect(shuffled).not.toBe(original);
    });

    it('returns a deck with the same number of cards', () => {
        const input = [1, 2, 3, 4, 5, 6] as any[];
        expect(riffleShuffle(input)).toHaveLength(6);
    });

    it('returns a deck with the same cards (no duplicates or missing)', () => {
        const shuffled = riffleShuffle([...DECK]);
        expect(shuffled).toHaveLength(24);
        expect(shuffled).toEqual(expect.arrayContaining(DECK));
    });

    describe('perfect shuffle mode', () => {
        it('interleaves the two halves starting with the left half', () => {
            // [1,2,3,4] -> left:[1,2], right:[3,4] -> [1,3,2,4]
            const input = [1, 2, 3, 4] as any[];
            expect(riffleShuffle(input, true)).toEqual([1, 3, 2, 4]);
        });

        it('places left-half cards at even indices', () => {
            const input = [1, 2, 3, 4, 5, 6] as any[];
            const shuffled = riffleShuffle(input, true);
            // left half: [1,2,3], right half: [4,5,6]
            // result: [1,4,2,5,3,6]
            expect(shuffled[0]).toBe(1);
            expect(shuffled[2]).toBe(2);
            expect(shuffled[4]).toBe(3);
        });

        it('places right-half cards at odd indices', () => {
            const input = [1, 2, 3, 4, 5, 6] as any[];
            const shuffled = riffleShuffle(input, true);
            // left half: [1,2,3], right half: [4,5,6]
            // result: [1,4,2,5,3,6]
            expect(shuffled[1]).toBe(4);
            expect(shuffled[3]).toBe(5);
            expect(shuffled[5]).toBe(6);
        });

        it('handles a full 24-card deck correctly', () => {
            const shuffled = riffleShuffle([...DECK], true);
            // card at index 0 of original should be at index 0 of result
            expect(shuffled[0]).toEqual(DECK[0]);
            // card at index 12 (first of right half) should be at index 1
            expect(shuffled[1]).toEqual(DECK[12]);
            // card at index 1 should be at index 2
            expect(shuffled[2]).toEqual(DECK[1]);
            // card at index 13 should be at index 3
            expect(shuffled[3]).toEqual(DECK[13]);
        });
    });

    describe('random mode (default)', () => {
        it('draws from the left half when Math.random is below 0.5', () => {
            const input = [1, 2, 3, 4] as any[];
            // left:[1,2], right:[3,4] - both non-empty on this draw, so left wins
            vi.spyOn(Math, 'random').mockReturnValueOnce(0.1);
            const shuffled = riffleShuffle(input);
            expect(shuffled[0]).toBe(1);
        });

        it('draws from the right half when Math.random is 0.5 or above', () => {
            const input = [1, 2, 3, 4] as any[];
            vi.spyOn(Math, 'random').mockReturnValueOnce(0.9);
            const shuffled = riffleShuffle(input);
            expect(shuffled[0]).toBe(3);
        });

        it('flushes the remaining right half once the left half is exhausted', () => {
            const input = [1, 2, 3, 4] as any[];
            // left:[1,2], right:[3,4] - always draw left until it runs out
            vi.spyOn(Math, 'random').mockReturnValue(0.1);
            expect(riffleShuffle(input)).toEqual([1, 2, 3, 4]);
        });

        it('flushes the remaining left half once the right half is exhausted', () => {
            const input = [1, 2, 3, 4] as any[];
            // left:[1,2], right:[3,4] - always draw right until it runs out
            vi.spyOn(Math, 'random').mockReturnValue(0.9);
            expect(riffleShuffle(input)).toEqual([3, 4, 1, 2]);
        });

        it('interleaves based on a specific sequence of draws', () => {
            const input = [1, 2, 3, 4] as any[];
            // left:[1,2], right:[3,4]
            // draw right, draw left, draw right, then left flushes automatically
            vi.spyOn(Math, 'random')
                .mockReturnValueOnce(0.9)
                .mockReturnValueOnce(0.1)
                .mockReturnValueOnce(0.9);
            expect(riffleShuffle(input)).toEqual([3, 1, 4, 2]);
        });
    });
});

describe('cutDeck', () => {
    it('returns a new array, not the original reference', () => {
        const original = [...DECK];
        const cut = cutDeck(original);
        expect(cut).not.toBe(original);
    });

    it('returns a deck with the same number of cards', () => {
        const input = [1, 2, 3, 4] as any[];
        expect(cutDeck(input)).toHaveLength(4);
    });

    it('returns a deck with the same cards (no duplicates or missing)', () => {
        const cut = cutDeck([...DECK]);
        expect(cut).toHaveLength(24);
        expect(cut).toEqual(expect.arrayContaining(DECK));
    });

    it('moves everything before the cut index to the end', () => {
        const input = [1, 2, 3, 4] as any[];
        // cutIndex = floor(0.5 * 4) = 2
        vi.spyOn(Math, 'random').mockReturnValue(0.5);
        expect(cutDeck(input)).toEqual([3, 4, 1, 2]);
    });

    it('leaves the order unchanged when the cut index is 0', () => {
        const input = [1, 2, 3, 4] as any[];
        vi.spyOn(Math, 'random').mockReturnValue(0);
        expect(cutDeck(input)).toEqual([1, 2, 3, 4]);
    });

    it('cuts at the last card when Math.random is just under 1', () => {
        const input = [1, 2, 3, 4] as any[];
        // cutIndex = floor(0.999 * 4) = 3
        vi.spyOn(Math, 'random').mockReturnValue(0.999);
        expect(cutDeck(input)).toEqual([4, 1, 2, 3]);
    });
});

describe('fisherYatesShuffle', () => {
    it('returns a new array, not the original reference', () => {
        const original = [...DECK];
        const shuffled = fisherYatesShuffle(original);
        expect(shuffled).not.toBe(original);
    });

    it('does not mutate the input array', () => {
        const original = [...DECK];
        fisherYatesShuffle(original);
        expect(original).toEqual(DECK);
    });

    it('returns a deck with the same number of cards', () => {
        const input = [1, 2, 3, 4] as any[];
        expect(fisherYatesShuffle(input)).toHaveLength(4);
    });

    it('returns a deck with the same cards (no duplicates or missing)', () => {
        const shuffled = fisherYatesShuffle([...DECK]);
        expect(shuffled).toHaveLength(24);
        expect(shuffled).toEqual(expect.arrayContaining(DECK));
    });

    it('produces the expected permutation for a known sequence of draws', () => {
        const input = [1, 2, 3, 4] as any[];
        // i=1: j = floor(0.4 * 2) = 0 -> swap(1,0): [2,1,3,4]
        // i=2: j = floor(0.9 * 3) = 2 -> swap(2,2): no-op:   [2,1,3,4]
        // i=3: j = floor(0.1 * 4) = 0 -> swap(3,0): [4,1,3,2]
        vi.spyOn(Math, 'random')
            .mockReturnValueOnce(0.4)
            .mockReturnValueOnce(0.9)
            .mockReturnValueOnce(0.1);
        expect(fisherYatesShuffle(input)).toEqual([4, 1, 3, 2]);
    });

    it('always swaps toward index 0 when Math.random always returns 0', () => {
        const input = [1, 2, 3, 4] as any[];
        // every swap targets j=0, producing a right-rotation by one
        vi.spyOn(Math, 'random').mockReturnValue(0);
        expect(fisherYatesShuffle(input)).toEqual([4, 1, 2, 3]);
    });
});

// Euchre deals in two rounds: 3-2-3-2 then 2-3-2-3 (seats 0-3)
// Seat 0: cards[0..2]  + cards[10..11] = 5 cards
// Seat 1: cards[3..4]  + cards[12..14] = 5 cards
// Seat 2: cards[5..7]  + cards[15..16] = 5 cards
// Seat 3: cards[8..9]  + cards[17..19] = 5 cards
// cards[20..23] remain undealt (the kitty)
describe('dealHand', () => {
    it('gives every seat exactly 5 cards', () => {
        const hand = dealHand([...DECK]);
        console.debug('Dealt hand:', hand);
        expect(hand[0]).toHaveLength(5);
        expect(hand[1]).toHaveLength(5);
        expect(hand[2]).toHaveLength(5);
        expect(hand[3]).toHaveLength(5);
    });

    it('deals 20 cards total, leaving 4 for the kitty', () => {
        const deck = [...DECK];
        dealHand(deck);
        expect(deck).toHaveLength(4);
    });

    it('deals the first 3 cards of the deck to seat 0 in round 1', () => {
        const hand = dealHand([...DECK]);
        expect(hand[0][0]).toEqual(DECK[0]);
        expect(hand[0][1]).toEqual(DECK[1]);
        expect(hand[0][2]).toEqual(DECK[2]);
    });

    it('deals the next 2 cards to seat 1 in round 1', () => {
        const hand = dealHand([...DECK]);
        expect(hand[1][0]).toEqual(DECK[3]);
        expect(hand[1][1]).toEqual(DECK[4]);
    });

    it('deals cards 5-7 to seat 2 in round 1', () => {
        const hand = dealHand([...DECK]);
        expect(hand[2][0]).toEqual(DECK[5]);
        expect(hand[2][1]).toEqual(DECK[6]);
        expect(hand[2][2]).toEqual(DECK[7]);
    });

    it('deals cards 8-9 to seat 3 in round 1', () => {
        const hand = dealHand([...DECK]);
        expect(hand[3][0]).toEqual(DECK[8]);
        expect(hand[3][1]).toEqual(DECK[9]);
    });

    it('deals 2 more cards to seat 0 in round 2', () => {
        const hand = dealHand([...DECK]);
        expect(hand[0][3]).toEqual(DECK[10]);
        expect(hand[0][4]).toEqual(DECK[11]);
    });

    it('deals 3 more cards to seat 1 in round 2', () => {
        const hand = dealHand([...DECK]);
        expect(hand[1][2]).toEqual(DECK[12]);
        expect(hand[1][3]).toEqual(DECK[13]);
        expect(hand[1][4]).toEqual(DECK[14]);
    });

    it('deals 2 more cards to seat 2 in round 2', () => {
        const hand = dealHand([...DECK]);
        expect(hand[2][3]).toEqual(DECK[15]);
        expect(hand[2][4]).toEqual(DECK[16]);
    });

    it('deals 3 more cards to seat 3 in round 2', () => {
        const hand = dealHand([...DECK]);
        expect(hand[3][2]).toEqual(DECK[17]);
        expect(hand[3][3]).toEqual(DECK[18]);
        expect(hand[3][4]).toEqual(DECK[19]);
    });
});
