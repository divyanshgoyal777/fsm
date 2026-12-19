/*
// 1. Can we build a palindrome FSM?

// Unfortunately, we cannot build a standard finite-state machine (DFA) that recognizes all palindromes of arbitrary length.

// Why?

// A DFA has a finite number of states, so it cannot remember an arbitrarily long first half of a string to compare it with the second half.

// Therefore, the language of all binary palindromes is not regular.

// However, we can build a palindrome FSM for strings of a fixed length.
// Let's consider strings of length 4.
*/

const machine = {
  initialState: "q0",
  validStates: ["q11", "q12", "q13", "q14"],
  transitions: {
    q0: { 0: "q1", 1: "q2" },
    q1: { 0: "q3", 1: "q4" },
    q2: { 0: "q5", 1: "q6" },
    q3: { 0: "q7", 1: "q15" },
    q4: { 0: "q15", 1: "q8" },
    q5: { 0: "q9", 1: "q15" },
    q6: { 0: "q15", 1: "q10" },
    q7: { 0: "q11", 1: "q15" },
    q8: { 0: "q12", 1: "q15" },
    q9: { 0: "q15", 1: "q13" },
    q10: { 0: "q15", 1: "q14" },
    q11: { 0: "q15", 1: "q15" },
    q12: { 0: "q15", 1: "q15" },
    q13: { 0: "q15", 1: "q15" },
    q14: { 0: "q15", 1: "q15" },
    q15: { 0: "q15", 1: "q15" },
  },
};

const isPalindrome = (input) => {
  let state = machine.initialState;

  [...input].forEach((char) => {
    state = machine.transitions[state][char];

    // If you don't want to create a dead state, you can use the optional chaining operator to handle missing transitions.
    // state = machine.transitions[state]?.[char];
  });

  return machine.validStates.includes(state);
};

console.log(isPalindrome(""));
console.log(isPalindrome("0"));
console.log(isPalindrome("1"));
console.log(isPalindrome("0001000"));
console.log(isPalindrome("1100011"));
console.log(isPalindrome("0000"));
console.log(isPalindrome("0110"));
console.log(isPalindrome("1001"));
console.log(isPalindrome("1111"));
console.log(isPalindrome("0101"));
console.log(isPalindrome("1010"));
console.log(isPalindrome("0011"));
console.log(isPalindrome("1100"));
console.log(isPalindrome("0111"));
console.log(isPalindrome("1000"));
