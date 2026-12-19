const machine = {
  initialState: "q0",
  transitions: {
    q0: { 1: "q1" },
    q1: { 1: "q1" },
  },
};

const hasOnes = (input) => {
  let state = machine.initialState;

  [...input].forEach((char) => {
    state = machine.transitions[state][char];
  });

  return state === "q1";
};

console.log(hasOnes(""));
console.log(hasOnes("1"));
console.log(hasOnes("11"));
console.log(hasOnes("111"));
console.log(hasOnes("1111"));
