export interface ApologyGroup {
  title: string;
  speaker: 'Staff' | 'Customer';
  description: string;
  /** Shown in the speech bubble. */
  example: string;
  phrases: string[];
}

export const apologies: ApologyGroup[] = [
  {
    title: 'Apologizing',
    speaker: 'Staff',
    description: 'The staff apologizes for the problem.',
    example: 'I’m very sorry about that.',
    phrases: [
      'I’m very sorry for the inconvenience.',
      'I apologize for the mistake.',
      'That’s our fault.',
      'I’m sorry we didn’t meet your expectations.',
      'Please accept our apologies.',
    ],
  },
  {
    title: 'Accepting an apology',
    speaker: 'Customer',
    description: 'The customer accepts the apology.',
    example: 'That’s okay, thank you.',
    phrases: [
      'That’s okay.',
      'Thank you.',
      'I appreciate your apology.',
      'It’s alright.',
      'No worries.',
    ],
  },
  {
    title: 'Refusing an apology',
    speaker: 'Customer',
    description: 'The customer is not satisfied yet.',
    example: 'I’m still not satisfied with this.',
    phrases: [
      'I’m still not happy with this.',
      'That’s not acceptable.',
      'I don’t think that’s enough.',
      'I would like a better solution.',
      'I’m disappointed.',
    ],
  },
];
