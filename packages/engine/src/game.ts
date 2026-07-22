import type { Card, Suit } from './types';

export const getLeftBowerSuit = (trumpSuit: Suit): Suit => {
    switch (trumpSuit) {
        case 'hearts':
            return 'diamonds';
        case 'diamonds':
            return 'hearts';
        case 'clubs':
            return 'spades';
        case 'spades':
            return 'clubs';
    }
};

export const effectiveSuit = (card: Card, trumpSuit: Suit): Suit => {
    if (card.rank === 'J' && card.suit === getLeftBowerSuit(trumpSuit)) {
        return trumpSuit;
    }
    return card.suit;
};

export const isTrump = (card: Card, trumpSuit: Suit): boolean => {
    return effectiveSuit(card, trumpSuit) === trumpSuit;
};

export const isLeftBower = (card: Card, trumpSuit: Suit): boolean => {
    return card.rank === 'J' && card.suit === getLeftBowerSuit(trumpSuit);
};

export const isRightBower = (card: Card, trumpSuit: Suit): boolean => {
    return card.rank === 'J' && card.suit === trumpSuit;
};

const rankOrder: Record<string, number> = { '9': 0, '10': 1, 'J': 2, 'Q': 3, 'K': 4, 'A': 5 };

// Returns a positive number if cardA is higher than cardB,
// a negative number if cardB is higher than cardA,
// and 0 if they are equal (or, for two off-suit non-trump cards, equally
// unable to win the trick - neither follows the lead suit nor is trump).
export const cardIsHigher = (cardA: Card, cardB: Card, leadCard: Card, trumpSuit: Suit): number => {
    const cardAIsTrump = isTrump(cardA, trumpSuit);
    const cardBIsTrump = isTrump(cardB, trumpSuit);

    if (cardAIsTrump && !cardBIsTrump) {
        return 1;
    } else if (!cardAIsTrump && cardBIsTrump) {
        return -1;
    } else if (cardAIsTrump && cardBIsTrump) {
        if (isRightBower(cardA, trumpSuit)) {
            return 1;
        } else if (isRightBower(cardB, trumpSuit)) {
            return -1;
        } else if (isLeftBower(cardA, trumpSuit)) {
            return 1;
        } else if (isLeftBower(cardB, trumpSuit)) {
            return -1;
        }
        return rankOrder[cardA.rank] - rankOrder[cardB.rank];
    }

    // Neither card is trump - only the led suit can win, so an off-suit
    // card can never beat (or even tie) a card that followed suit.
    const leadSuit = effectiveSuit(leadCard, trumpSuit);
    const cardAFollowsLead = effectiveSuit(cardA, trumpSuit) === leadSuit;
    const cardBFollowsLead = effectiveSuit(cardB, trumpSuit) === leadSuit;

    if (cardAFollowsLead && !cardBFollowsLead) {
        return 1;
    } else if (!cardAFollowsLead && cardBFollowsLead) {
        return -1;
    } else if (!cardAFollowsLead && !cardBFollowsLead) {
        return 0;
    }
    return rankOrder[cardA.rank] - rankOrder[cardB.rank];
};