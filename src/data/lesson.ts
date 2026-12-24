export type SlideKind =
  'cover' | 'match' | 'video' | 'quiz' | 'vocabulary' | 'language' | 'order';

export interface Slide {
  slug: string;
  kind: SlideKind;
  title: string;
  /** Activity type, shown on the card's coloured strip. */
  category: string;
  instruction: string;
  /** Short note for the teacher, opened from the reader tools. */
  teacherCue: string;
  /** Exercises are finished by solving them; the rest by moving on. */
  completedBy: 'moving-on' | 'exercise';
}

export const lesson = {
  title: 'Restaurant Complaints',
  description:
    'An interactive A2 Advanced English lesson about making, accepting and refusing apologies in a restaurant.',
  level: 'A2 Advanced',
  unit: 'Unit 4: Common Complaints',
  number: 2,
};

export const slides: Slide[] = [
  {
    slug: 'restaurant-complaints',
    kind: 'cover',
    title: 'Restaurant Complaints',
    category: 'Lesson 2',
    instruction:
      'Learn how to complain politely when something is wrong with your meal.',
    teacherCue:
      'Ask who has ever sent a dish back in a restaurant. What did they say to the waiter?',
    completedBy: 'moving-on',
  },
  {
    slug: 'warm-up',
    kind: 'match',
    title: 'Warm-up: Neighbour Complaints',
    category: 'Practice 1',
    instruction: 'Match the complaints with the responses.',
    teacherCue:
      'This revises the last lesson. Let students read each pair aloud as tenant and neighbour.',
    completedBy: 'exercise',
  },
  {
    slug: 'watch-the-video',
    kind: 'video',
    title: 'Let’s watch a video',
    category: 'Listening',
    instruction: 'Watch the conversation between a customer and a waiter.',
    teacherCue:
      'Play it once without the transcript. Ask what the problem is, then play it again with the text.',
    completedBy: 'moving-on',
  },
  {
    slug: 'video-quiz',
    kind: 'quiz',
    title: 'Let’s do the quiz!',
    category: 'Practice 2',
    instruction: 'Watch again and answer the questions as they appear.',
    teacherCue:
      'Give students a few seconds before anyone answers. Use Rewatch when the class disagrees.',
    completedBy: 'exercise',
  },
  {
    slug: 'new-vocabulary',
    kind: 'vocabulary',
    title: 'New Vocabulary',
    category: 'Vocabulary',
    instruction: 'Listen to each word and learn its meaning.',
    teacherCue:
      'Play each word, repeat it together, then ask one student to use it in a sentence.',
    completedBy: 'moving-on',
  },
  {
    slug: 'new-language',
    kind: 'language',
    title: 'Apologies in a Restaurant',
    category: 'New language',
    instruction: 'Learn how to apologize, accept an apology and refuse one.',
    teacherCue:
      'Contrast the tone of accepting and refusing. Practise in pairs: one waiter, one customer.',
    completedBy: 'moving-on',
  },
  {
    slug: 'word-order',
    kind: 'order',
    title: 'Let’s practise!',
    category: 'Practice 3',
    instruction: 'Put the words in the correct order to make a sentence.',
    teacherCue:
      'Remind students that the capital letter and the full stop show the first and last word.',
    completedBy: 'exercise',
  },
];

export function getSlideIndex(slug: string) {
  return slides.findIndex((slide) => slide.slug === slug);
}
