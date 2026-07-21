// Types for the engine package to use in game logic

export type Seat = 0 | 1 | 2 | 3;
export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';


export interface Card {
    suit: Suit;
    rank: '9' | '10' | 'J' | 'Q' | 'K' | 'A';
}

export type Hand = Record<Seat, Card[]>;
export type CurrentTrick = Record<Seat, Card | null>;

export interface Trump {
    caller: Seat;
    suit: Suit;
}

export interface GameStat {
    dealer: Seat;
    phase: 'lobby' | 'betting' | 'dealing' | 'playing' | 'roundEnd';
    hands: Hand;
    trump: Trump | null;
    leadCard: Card | null;
    turn: Seat;
    currentTricks: CurrentTrick;
}

