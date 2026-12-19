const machine = {
  initialState: "q0",
  validStates: ["q1", "q2", "q3", "q4"],
  transitions: {
    q0: { 0: "q1", 1: "q3" },
    q1: { 0: "q5", 1: "q2" },
    q2: { 0: "q1", 1: "q5" },
    q3: { 0: "q4", 1: "q5" },
    q4: { 0: "q5", 1: "q3" },
    q5: { 0: "q5", 1: "q5" },
  },
};

const isAlternate = (input) => {
  let state = machine.initialState;

  [...input].forEach((char) => {
    state = machine.transitions[state][char];
  });

  return machine.validStates.includes(state);
};

console.log(isAlternate("0"));
console.log(isAlternate("1"));
console.log(isAlternate("01"));
console.log(isAlternate("10"));
console.log(isAlternate("010"));
console.log(isAlternate("0101"));
console.log(isAlternate("00"));
console.log(isAlternate("11"));
console.log(isAlternate("011"));
console.log(isAlternate("101"));
console.log(isAlternate("1011"));
