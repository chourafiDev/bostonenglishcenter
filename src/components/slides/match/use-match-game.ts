import { useEffect, useReducer } from 'react';
import { shuffledOrder } from '@/lib/shuffle';

/** Complaints and responses share an index: response 2 answers complaint 2. */
interface Attempt {
  complaint: number;
  response: number;
}

interface MatchState {
  /** Which response stands beside each complaint. */
  order: number[];
  /** Finished complaints, and whether the learner or "Show answers" did it. */
  solved: Record<number, 'correct' | 'shown'>;
  selected: Partial<Attempt>;
  /** The latest wrong attempt, marked in red for a moment. */
  wrong: Attempt | null;
  mistakes: number;
  hasStarted: boolean;
}

type MatchAction =
  | { type: 'select'; selection: Partial<Attempt> }
  | { type: 'clear-selection' }
  | { type: 'clear-wrong' }
  | { type: 'show-answers' }
  | { type: 'restart'; order: number[] };

const WRONG_FEEDBACK_MS = 1600;

function createState(order: number[]): MatchState {
  return {
    order,
    solved: {},
    selected: {},
    wrong: null,
    mistakes: 0,
    hasStarted: false,
  };
}

function attempt(state: MatchState, { complaint, response }: Attempt) {
  const next = { ...state, selected: {}, wrong: null, hasStarted: true };
  if (complaint !== response) {
    return {
      ...next,
      wrong: { complaint, response },
      mistakes: state.mistakes + 1,
    };
  }

  // Swap the response into its complaint's row.
  const order = [...state.order];
  order[order.indexOf(response)] = order[complaint];
  order[complaint] = response;
  return {
    ...next,
    order,
    solved: { ...state.solved, [complaint]: 'correct' as const },
  };
}

function reducer(state: MatchState, action: MatchAction): MatchState {
  switch (action.type) {
    case 'select': {
      const { complaint, response } = {
        ...state.selected,
        ...action.selection,
      };
      return complaint !== undefined && response !== undefined
        ? attempt(state, { complaint, response })
        : { ...state, selected: action.selection, hasStarted: true };
    }
    case 'clear-selection':
      return { ...state, selected: {} };
    case 'clear-wrong':
      return { ...state, wrong: null };
    case 'show-answers': {
      const answers = state.order.map((_, index) => index);
      return {
        ...state,
        order: answers,
        solved: Object.fromEntries(
          answers.map((index) => [index, state.solved[index] ?? 'shown'])
        ),
        selected: {},
        wrong: null,
      };
    }
    case 'restart':
      return createState(action.order);
  }
}

/** Rules and score of a matching exercise, without any of its looks. */
export function useMatchGame(initialOrder: number[]) {
  const [state, dispatch] = useReducer(reducer, initialOrder, createState);
  const { wrong, solved, order } = state;

  useEffect(() => {
    if (!wrong) return;
    const id = setTimeout(
      () => dispatch({ type: 'clear-wrong' }),
      WRONG_FEEDBACK_MS
    );
    return () => clearTimeout(id);
  }, [wrong]);

  const results = Object.values(solved);
  const correct = results.filter((result) => result === 'correct').length;

  return {
    ...state,
    correct,
    isFinished: results.length === order.length,
    isSolvedAlone: correct === order.length,
    /** Selecting one card of each kind counts as an attempt. */
    select: (selection: Partial<Attempt>) =>
      dispatch({ type: 'select', selection }),
    clearSelection: () => dispatch({ type: 'clear-selection' }),
    showAnswers: () => dispatch({ type: 'show-answers' }),
    restart: () =>
      dispatch({ type: 'restart', order: shuffledOrder(order.length) }),
  };
}
