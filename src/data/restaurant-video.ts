export const restaurantVideo = {
  youtubeId: 'xrjELw1ZKe8',
  title: 'Complaining at a restaurant: a conversation in English',
  /** Used until the player reports the real length, in seconds. */
  duration: 81,
};

export interface TranscriptLine {
  /** Second at which the line starts. */
  time: number;
  speaker: 'Customer' | 'Waiter';
  text: string;
}

export const transcript: TranscriptLine[] = [
  {
    time: 9,
    speaker: 'Customer',
    text: 'Excuse me. Could I tell you something about my food?',
  },
  { time: 12, speaker: 'Waiter', text: 'Of course. What’s the problem?' },
  {
    time: 14,
    speaker: 'Customer',
    text: 'My chicken pasta is cold and the chicken looks a little undercooked.',
  },
  {
    time: 19,
    speaker: 'Waiter',
    text: 'I’m very sorry about that. That shouldn’t happen. Let me take it back to the kitchen.',
  },
  { time: 24, speaker: 'Customer', text: 'Thank you.' },
  {
    time: 25,
    speaker: 'Waiter',
    text: 'Would you like the same dish again or something different?',
  },
  {
    time: 28,
    speaker: 'Customer',
    text: 'The same dish is fine, but please make sure it’s cooked well.',
  },
  {
    time: 32,
    speaker: 'Waiter',
    text: 'No problem. I’ll tell the chef. Thank you for your patience.',
  },
  { time: 36, speaker: 'Customer', text: 'Thanks for helping.' },
  {
    time: 37,
    speaker: 'Waiter',
    text: 'While you wait, can I offer you a free drink? Maybe a soft drink or some water?',
  },
  {
    time: 42,
    speaker: 'Customer',
    text: 'A glass of water would be great. Thank you.',
  },
  {
    time: 45,
    speaker: 'Waiter',
    text: 'Of course. I’ll bring that right away.',
  },
  {
    time: 47,
    speaker: 'Waiter',
    text: 'Here is your new chicken pasta. Could you check if it’s okay now?',
  },
  {
    time: 51,
    speaker: 'Customer',
    text: 'Yes, it’s hot and tastes good now.',
  },
  {
    time: 53,
    speaker: 'Waiter',
    text: 'Wonderful. We also removed it from your bill.',
  },
  { time: 56, speaker: 'Customer', text: 'Oh, thank you very much.' },
  {
    time: 58,
    speaker: 'Waiter',
    text: 'You’re welcome. Enjoy the rest of your meal.',
  },
];

export interface VideoQuestion {
  kind: 'choice' | 'gap' | 'true-false';
  /** In a gap question, "___" marks the missing word. */
  prompt: string;
  options: string[];
  answer: string;
  /** The video pauses here, just after the answer is heard. */
  time: number;
  /** "Rewatch" starts here. */
  replayFrom: number;
  /** The line that proves the answer, shown once it is solved. */
  evidence: string;
}

/** In the order the answers are heard, not the order of the printed quiz. */
export const videoQuestions: VideoQuestion[] = [
  {
    kind: 'choice',
    prompt: 'What was wrong with the pasta?',
    options: ['It was too spicy', 'It was cold', 'It was expensive'],
    answer: 'It was cold',
    time: 19,
    replayFrom: 13.5,
    evidence:
      'My chicken pasta is cold and the chicken looks a little undercooked.',
  },
  {
    kind: 'gap',
    prompt: 'The chicken pasta was ___.',
    options: ['spicy', 'hot', 'expensive', 'cold'],
    answer: 'cold',
    time: 19,
    replayFrom: 13.5,
    evidence:
      'My chicken pasta is cold and the chicken looks a little undercooked.',
  },
  {
    kind: 'true-false',
    prompt: 'The customer asked for a different dish.',
    options: ['True', 'False'],
    answer: 'False',
    time: 32,
    replayFrom: 24.5,
    evidence: 'The same dish is fine, but please make sure it’s cooked well.',
  },
  {
    kind: 'choice',
    prompt: 'What did the waiter offer the customer?',
    options: ['A dessert', 'A free drink', 'Another table'],
    answer: 'A free drink',
    time: 42,
    replayFrom: 36.5,
    evidence: 'While you wait, can I offer you a free drink?',
  },
  {
    kind: 'gap',
    prompt: 'The waiter offered a free ___.',
    options: ['dessert', 'drink', 'table', 'dish'],
    answer: 'drink',
    time: 47,
    replayFrom: 36.5,
    evidence: 'Maybe a soft drink or some water?',
  },
  {
    kind: 'choice',
    prompt: 'What happened at the end?',
    options: [
      'The customer left angry',
      'The food stayed cold',
      'The restaurant removed the dish from the bill',
    ],
    answer: 'The restaurant removed the dish from the bill',
    time: 58,
    replayFrom: 46.5,
    evidence: 'We also removed it from your bill.',
  },
  {
    kind: 'true-false',
    prompt: 'The waiter listened politely and solved the problem.',
    options: ['True', 'False'],
    answer: 'True',
    time: 61,
    replayFrom: 46.5,
    evidence: 'You’re welcome. Enjoy the rest of your meal.',
  },
];
