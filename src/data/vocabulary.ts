export const vocabulary = [
  { word: 'undercooked', meaning: 'not cooked enough' },
  { word: 'dish', meaning: 'a type of prepared food' },
  { word: 'kitchen', meaning: 'the place where food is cooked' },
  { word: 'chef', meaning: 'the main cook in a restaurant' },
  { word: 'patience', meaning: 'waiting calmly' },
  { word: 'offer', meaning: 'to give something' },
  { word: 'free drink', meaning: 'a drink with no cost' },
  { word: 'bill', meaning: 'the paper showing the total cost' },
  { word: 'remove from the bill', meaning: 'not charge money for something' },
  { word: 'make sure', meaning: 'check carefully' },
] as const;

export type VocabularyWord = (typeof vocabulary)[number]['word'];
