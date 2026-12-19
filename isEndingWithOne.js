const machine = {
  initialState: "q0",
  validStates: ["q1"],
  transitions: {
    q0: { 0: "q0", 1: "q1" },
    q1: { 0: "q0", 1: "q1" },
  },
};

const isEndingWithOne = (input) => {
  let state = machine.initialState;

  [...input].forEach((char) => {
    state = machine.transitions[state][char];
  });

  return machine.validStates.includes(state);
};

console.log(isEndingWithOne("0"));
console.log(isEndingWithOne("01"));
console.log(isEndingWithOne("1"));
console.log(isEndingWithOne("111"));
console.log(isEndingWithOne("11"));
console.log(isEndingWithOne("01010101"));
