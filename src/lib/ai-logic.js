const RESPONSES = [
  "bruh idk let me check...",
  "wait are you sure that's how it works?",
  "honestly i'd just use a while loop and call it a day.",
  "okay so— hear me out. what if we just ignore the error?",
  "give me a sec, debugging some segfault rn",
  "hmm...",
  "that actually makes sense. wait no it doesn't.",
  "i have 3 deadlines tomorrow why are we talking about this",
  "yeah sure whatever you say man",
  "O(n^2) is fine if you just don't tell the TA",
  "bro...",
  "let me consult stack overflow real quick",
  "... i just woke up what is going on",
  "if it compiles it ships.",
  "i'm running on red bull and desperation",
  "wait lol no way",
  "can we talk about this after i sleep for 14 hours?",
  "ngl i didn't read half of that",
  "it's a feature, not a bug."
];

export async function getAiResponse(userMessage) {
  // Simulate natural delay (1000ms to 2800ms)
  const delay = Math.floor(Math.random() * 1800) + 1000;
  
  return new Promise((resolve) => {
    setTimeout(() => {
      // Pick a random response
      const randIndex = Math.floor(Math.random() * RESPONSES.length);
      const msg = RESPONSES[randIndex];
      
      const lowerReq = userMessage.toLowerCase();
      // Contextual tweaks for "realism"
      if (lowerReq.includes("help")) {
        resolve("i can't even help myself rn 😭");
      } else if (userMessage.length < 5) {
        resolve("?");
      } else if (lowerReq.includes("hello") || lowerReq.includes("hi")) {
        resolve("sup.");
      } else {
        resolve(msg);
      }
    }, delay);
  });
}
