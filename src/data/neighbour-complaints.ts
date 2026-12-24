export interface ComplaintPair {
  complaint: string;
  response: string;
}

export const neighbourComplaints: ComplaintPair[] = [
  {
    complaint:
      'Hi, excuse me. Your music is very loud at night. Could you please turn it down?',
    response:
      'Sorry! I’m having a small party tonight, but I’ll lower the music.',
  },
  {
    complaint:
      'Your dog keeps barking very early in the morning. I can’t sleep well.',
    response: 'I’m sorry about that. I’ll try to keep the dog inside at night.',
  },
  {
    complaint: 'There is a bad smell coming from your apartment sometimes.',
    response: 'Oh, I didn’t realize that. I’ll check the problem.',
  },
  {
    complaint: 'Could you please stop parking in front of my garage?',
    response: 'I’m really sorry. I’ll park somewhere else from now on.',
  },
  {
    complaint:
      'The washing machine is very loud every evening. Can you do the laundry earlier?',
    response:
      'Of course. That is a good idea. I will try to finish before 8 p.m.',
  },
];
