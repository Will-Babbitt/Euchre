import type { Card } from './types';

export const DECK: Card[] = [
    { suit: 'hearts', rank: '9' },
    { suit: 'hearts', rank: '10' },
    { suit: 'hearts', rank: 'J' },
    { suit: 'hearts', rank: 'Q' },
    { suit: 'hearts', rank: 'K' },
    { suit: 'hearts', rank: 'A' },

    { suit: 'diamonds', rank: '9' },
    { suit: 'diamonds', rank: '10' },
    { suit: 'diamonds', rank: 'J' },
    { suit: 'diamonds', rank: 'Q' },
    { suit: 'diamonds', rank: 'K' },
    { suit: 'diamonds', rank: 'A' },

    { suit: 'clubs', rank: '9' },
    { suit: 'clubs', rank: '10' },
    { suit: 'clubs', rank: 'J' },
    { suit: 'clubs', rank: 'Q' },
    { suit: 'clubs', rank: 'K' },
    { suit: 'clubs', rank: 'A' },

    { suit: 'spades', rank: '9' },
    { suit: 'spades', rank: '10' },
    { suit: 'spades', rank: 'J' },
    { suit: 'spades', rank: 'Q' },
    { suit: 'spades', rank: 'K' },
    { suit: 'spades', rank: 'A' },
];


export const riffleShuffle = (deck: Card[]): Card[] => {
    console.log('Shuffling deck');
    return deck;
};


export const dealHand = (): Card[] => {
    console.log('Dealing hand');




    return DECK;
};