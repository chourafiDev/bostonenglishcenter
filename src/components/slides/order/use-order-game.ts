import { useEffect, useReducer } from 'react';
import { shuffledOrder } from '@/lib/shuffle';

export type Result = 'correct' | 'shown';

/** Words are known by their position in the correct sentence. */
export interface Puzzle {
  /** Order of the words in the word bank. */
  bank: number[];
  /** The line being built: slot 0 is right when it holds word 0. */
  slots: (number | null)[];
  /** True for a moment after a full but wrong line. */
  isWrong: boolean;
  result?: Result;
}

interface OrderState {
  puzzles: Puzzle[];
  current: number;
  mistakes: number;
  hasStarted: boolean;
}

type OrderAction =
  | { type: 'place'; word: number; slot?: number }
  | { type: 'remove'; word: number }
  | { type: 'settle' }
  | { type: 'show-answer' }
  | { type: 'open'; index: number }
  | { type: 'restart'; banks: number[][] };

const WRONG_FEEDBACK_MS = 1800;

function createState(banks: number[][]): OrderState {
  return {
    puzzles: banks.map((bank) => ({
      bank,
      slots: bank.map(() => null),
      isWrong: false,
    })),
    current: 0,
    mistakes: 0,
    hasStarted: false,
  };
}

/** After a wrong line, only the words in the right place stay. */
function settle(puzzle: Puzzle): Puzzle {
  if (!puzzle.isWrong) return puzzle;
  return {
    ...puzzle,
    isWrong: false,
    slots: puzzle.slots.map((word, slot) => (word === slot ? word : null)),
  };
}

/** Puts a word in a slot; a word that was already there swaps places with it. */
function place(puzzle: Puzzle, word: number, slot: number): Puzzle {
  const slots = [...puzzle.slots];
  const from = slots.indexOf(word);
  if (from >= 0) slots[from] = slots[slot];
  slots[slot] = word;

  if (slots.includes(null)) return { ...puzzle, slots };
  return slots.every((value, index) => value === index)
    ? { ...puzzle, slots, result: 'correct' }
    : { ...puzzle, slots, isWrong: true };
}

function reducer(state: OrderState, action: OrderAction): OrderState {
  if (action.type === 'restart') return createState(action.banks);
  if (action.type === 'open')
    return {
      ...state,
      puzzles: state.puzzles.map(settle),
      current: action.index,
      hasStarted: true,
    };

  const before = state.puzzles[state.current];
  if (before.result) return state;

  let puzzle = settle(before);
  switch (action.type) {
    case 'place': {
      const slot = action.slot ?? puzzle.slots.indexOf(null);
      if (puzzle.slots[slot] !== action.word)
        puzzle = place(puzzle, action.word, slot);
      break;
    }
    case 'remove':
      puzzle = {
        ...puzzle,
        slots: puzzle.slots.map((word) => (word === action.word ? null : word)),
      };
      break;
    case 'show-answer':
      puzzle = {
        ...puzzle,
        slots: puzzle.slots.map((_, index) => index),
        result: 'shown',
      };
      break;
  }

  return {
    ...state,
    puzzles: state.puzzles.with(state.current, puzzle),
    mistakes: state.mistakes + (puzzle.isWrong ? 1 : 0),
    hasStarted: true,
  };
}

/** Rules and score of a word order exercise, without any of its looks. */
export function useOrderGame(firstBanks: number[][]) {
  const [state, dispatch] = useReducer(reducer, firstBanks, createState);
  const { puzzles, current } = state;
  const { isWrong } = puzzles[current];

  useEffect(() => {
    if (!isWrong) return;
    const id = setTimeout(
      () => dispatch({ type: 'settle' }),
      WRONG_FEEDBACK_MS
    );
    return () => clearTimeout(id);
  }, [isWrong]);

  const finished = puzzles.filter(({ result }) => result).length;
  const correct = puzzles.filter(({ result }) => result === 'correct').length;

  return {
    ...state,
    puzzle: puzzles[current],
    finished,
    correct,
    isFinished: finished === puzzles.length,
    isSolvedAlone: correct === puzzles.length,
    /** Without a slot, the word goes to the first empty one. */
    place: (word: number, slot?: number) =>
      dispatch({ type: 'place', word, slot }),
    remove: (word: number) => dispatch({ type: 'remove', word }),
    showAnswer: () => dispatch({ type: 'show-answer' }),
    open: (index: number) => dispatch({ type: 'open', index }),
    restart: () =>
      dispatch({
        type: 'restart',
        banks: puzzles.map(({ bank }) => shuffledOrder(bank.length)),
      }),
  };
}
