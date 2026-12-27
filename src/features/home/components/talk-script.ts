type Reply = {
  /** Left out for the reply that works: that is the charge's own "what to say". */
  text?: string;
  works?: true;
  result: string;
};

export type TalkStep = { lineId: string; dealer: string; replies: Reply[] };

export const talk: TalkStep[] = [
  {
    lineId: "handling",
    dealer: "Handling is standard. Everybody pays it.",
    replies: [
      {
        text: "Okay, if everybody pays it.",
        result: "It isn’t a government fee, so you don’t have to accept it. Try another reply.",
      },
      {
        text: "Can you make it half?",
        result: "You’d still pay for something you don’t need. Ask for all of it to go.",
      },
      { works: true, result: "Clear and polite, and it says why. That’s the way to do it." },
    ],
  },
  {
    lineId: "accessories",
    dealer: "The accessory pack comes with this car.",
    replies: [
      {
        works: true,
        result: "Right. You keep what you chose, and the dealer has to name the rest.",
      },
      {
        text: "Then give me a discount on the pack.",
        result: "That’s still paying for things you didn’t choose. Ask for them to be taken off.",
      },
      {
        text: "Do I need it to register the car?",
        result: "Good question, and the answer is no. Now ask for it to be removed.",
      },
    ],
  },
  {
    lineId: "insurance",
    dealer: "You have to take our insurance to get the car.",
    replies: [
      {
        text: "Fine, I need the car this week.",
        result: "The car needs insurance, but it doesn’t have to be theirs. Try another reply.",
      },
      {
        works: true,
        result: "Good. Now they can match the outside price, or you buy the cover elsewhere.",
      },
      {
        text: "I’ll drive it without insurance for now.",
        result: "The law doesn’t allow that. Buy cover first, from an insurer you choose.",
      },
    ],
  },
];
