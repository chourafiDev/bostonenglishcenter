export interface JumbledSentence {
  sentence: string;
  /**
   * Word order of the first round. It is fixed, so the server and the browser
   * render the same page; later rounds are shuffled.
   */
  firstOrder: number[];
}

export const restaurantComplaints: JumbledSentence[] = [
  { sentence: 'This dish is too spicy.', firstOrder: [3, 1, 4, 0, 2] },
  {
    sentence: 'There’s a mistake with my order.',
    firstOrder: [2, 4, 0, 5, 1, 3],
  },
  {
    sentence: 'The chicken sandwich is too spicy.',
    firstOrder: [4, 2, 5, 0, 3, 1],
  },
  { sentence: 'The food is completely cold.', firstOrder: [2, 4, 1, 0, 3] },
  { sentence: 'The steak is overcooked.', firstOrder: [2, 3, 0, 1] },
  { sentence: 'The steak is undercooked.', firstOrder: [3, 0, 2, 1] },
  { sentence: 'This is the wrong order.', firstOrder: [3, 1, 4, 0, 2] },
];
