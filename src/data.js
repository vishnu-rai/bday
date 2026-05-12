export const memories = [
  {
    id: 1,
    question: "Where did we have our first coffee date?",
    acceptedAnswers: ["blue tokai", "blue tokai cafe", "bt cafe"],
    memoryText:
      "That first coffee felt like home already. I still remember your smile across the table.",
  },
  {
    id: 2,
    question: "Which song were we listening to on our first long drive?",
    acceptedAnswers: ["kesariya", "song kesariya", "kesariya song"],
    memoryText:
      "Every time this song plays, I relive that beautiful drive with you.",
  },
  {
    id: 3,
    question: "What dessert did we share on your birthday last year?",
    acceptedAnswers: ["red velvet cake", "red velvet", "cake red velvet"],
    memoryText:
      "You laughed when the frosting got on my nose. That moment is forever in my heart.",
  },
  {
    id: 4,
    question: "Which city did we plan to visit together first?",
    acceptedAnswers: ["goa", "north goa", "goa trip"],
    memoryText:
      "Our little travel plans make life so exciting. With you, every place feels magical.",
  },
  {
    id: 5,
    question: "What nickname do I call you the most?",
    acceptedAnswers: ["sunshine", "my sunshine", "sun shine"],
    memoryText:
      "Because you light up every room, every day, and every part of my life.",
  },
  {
    id: 6,
    question: "What color dress were you wearing in this memory?",
    acceptedAnswers: ["yellow", "light yellow", "mustard yellow"],
    memoryText:
      "You looked absolutely stunning that day. I could not take my eyes off you.",
  },
  {
    id: 7,
    question: "Which movie did we watch during our first movie night?",
    acceptedAnswers: ["your name", "kimi no na wa", "movie your name"],
    memoryText:
      "That movie night was one of my favorite evenings, just us and endless comfort.",
  },
  {
    id: 8,
    question: "What food do we always order together?",
    acceptedAnswers: ["white sauce pasta", "pasta", "alfredo pasta"],
    memoryText:
      "Our comfort food tastes better because we always share it together.",
  },
  {
    id: 9,
    question: "What gift did I give you on our first special day?",
    acceptedAnswers: ["bracelet", "silver bracelet", "a bracelet"],
    memoryText:
      "I picked that gift with a full heart, hoping it always reminds you of us.",
  },
  {
    id: 10,
    question: "What is the one thing I promise you every day?",
    acceptedAnswers: ["i will always love you", "always love you", "forever love"],
    memoryText:
      "No matter where life takes us, my heart chooses you every single day. Happy Birthday, love.",
  },
];

/** Landing collage uses slots 1–13 (see `photoPaths.js` for .jpeg / .jpg / .heic). */
export const landingPhotoSlots = Array.from({ length: 13 }, (_, index) => index + 1);
