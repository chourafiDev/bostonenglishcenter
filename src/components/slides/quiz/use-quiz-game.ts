import { useEffect, useReducer } from 'react';
import type { VideoQuestion } from '@/data/restaurant-video';

interface QuizState {
  /** The question on screen, or null while the video plays. */
  active: number | null;
  solved: Record<number, 'correct' | 'shown'>;
  /** The latest wrong option, marked in red for a moment. */
  wrong: string | null;
  mistakes: number;
  hasStarted: boolean;
}

type QuizAction =
  | { type: 'open'; index: number }
  | { type: 'close' }
  | { type: 'correct' }
  | { type: 'wrong'; option: string }
  | { type: 'clear-wrong' }
  | { type: 'show-answer' }
  | { type: 'restart' };

const WRONG_FEEDBACK_MS = 1600;

const initialState: QuizState = {
  active: null,
  solved: {},
  wrong: null,
  mistakes: 0,
  hasStarted: false,
};

function reducer(state: QuizState, action: QuizAction): QuizState {
  const solveAs = (result: 'correct' | 'shown') =>
    state.active === null
      ? state
      : {
          ...state,
          wrong: null,
          solved: { ...state.solved, [state.active]: result },
        };

  switch (action.type) {
    case 'open':
      return { ...state, active: action.index, wrong: null, hasStarted: true };
    case 'close':
      return { ...state, active: null, wrong: null };
    case 'correct':
      return solveAs('correct');
    case 'show-answer':
      return solveAs('shown');
    case 'wrong':
      return { ...state, wrong: action.option, mistakes: state.mistakes + 1 };
    case 'clear-wrong':
      return { ...state, wrong: null };
    case 'restart':
      return initialState;
  }
}

/** Rules and score of the video quiz, without the video or any looks. */
export function useQuizGame(questions: VideoQuestion[]) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { active, solved, wrong } = state;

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
    isFinished: results.length === questions.length,
    isSolvedAlone: correct === questions.length,
    open: (index: number) => dispatch({ type: 'open', index }),
    close: () => dispatch({ type: 'close' }),
    answer(option: string) {
      if (active === null || solved[active]) return;
      dispatch(
        option === questions[active].answer
          ? { type: 'correct' }
          : { type: 'wrong', option }
      );
    },
    showAnswer: () => dispatch({ type: 'show-answer' }),
    restart: () => dispatch({ type: 'restart' }),
  };
}
