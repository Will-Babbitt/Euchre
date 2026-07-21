import type { Card, Hand, Seat } from './types';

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

export const fisherYatesShuffle = (deck: Card[]): Card[] => {
    console.log('Shuffling deck w/ Fisher-Yates algorithm');
    const shuffledDeck = [...deck];
    for (let i = 1; i < shuffledDeck.length; i++) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledDeck[i], shuffledDeck[j]] = [shuffledDeck[j], shuffledDeck[i]];
    }
    return shuffledDeck;
}

export const riffleShuffle = (deck: Card[], perfectShuffle = false): Card[] => {
    console.log('Shuffling deck w/ riffle shuffle');
    const mid = Math.floor(deck.length / 2);
    const left = deck.slice(0, mid);
    const right = deck.slice(mid);
    const shuffledDeck: Card[] = [];
    let i = 0;

    while (left.length || right.length) {
        if (perfectShuffle) {
            const shouldTakeLeft = (i % 2 === 0 && left.length) || !right.length;
            shuffledDeck.push(shouldTakeLeft ? left.shift()! : right.shift()!);
            i++;
        } else if (left.length && (!right.length || Math.random() < 0.5)) {
            shuffledDeck.push(left.shift()!);
        } else if (right.length) {
            shuffledDeck.push(right.shift()!);
        }
    }
    return shuffledDeck;
};

export const cutDeck = (deck: Card[]): Card[] => {
    console.log('Cutting deck');
    const cutIndex = Math.floor(Math.random() * deck.length);
    const cutDeck = deck.slice(cutIndex).concat(deck.slice(0, cutIndex));
    return cutDeck;
}

export const shuffleDeck = (deck: Card[]): Card[] => {
    console.log('Shuffling deck');
    let cards = [...deck];
    cards = riffleShuffle(cards);
    cards = riffleShuffle(cards);
    cards = riffleShuffle(cards);
    cards = cutDeck(cards);
    cards = cutDeck(cards);
    cards = riffleShuffle(cards);
    cards = riffleShuffle(cards);
    cards = riffleShuffle(cards);
    cards = cutDeck(cards);
    cards = cutDeck(cards);
    cards = riffleShuffle(cards);
    return cards;
};


export const dealHand = (cards: Card[]): Hand => {
    console.log('Dealing hand');
    const hand: Hand = {
        0: [],
        1: [],
        2: [],
        3: [],
    };

    for (let i = 0; i < 8; i++) {
        const seat = i % 4 as Seat;
        console.debug(`Dealing to player ${seat}`);
        const count = i < 4
            ? (seat % 2 === 0 ? 3 : 2)
            : (seat % 2 === 0 ? 2 : 3);
        hand[seat] = hand[seat].concat(cards.splice(0, count));
    }

    return hand;
};

export const shuffleAndDeal = (): Hand => {
    console.log('Shuffling and dealing');
    const shuffledDeck = shuffleDeck([...DECK]);
    const hand = dealHand(shuffledDeck);
    return hand;
};