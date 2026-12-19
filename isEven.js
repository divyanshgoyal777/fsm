const machine = {
  initial: "q0",
  validStates: ["q2"],
  q0: { 1: "q1" },
  q1: { 1: "q2" },
  q2: { 1: "q1" },
};

const isEven = (input) => {
  let state = machine.initial;

  [...input].forEach((char) => {
    state = machine[state][char];
  });

  return machine.validStates.includes(state);
};

console.log(isEven("1"));
console.log(isEven("11"));
console.log(isEven("111"));
console.log(isEven("1111"));

const checkEven = (x) => isEven("1".repeat(x));

console.log(checkEven(1));
console.log(checkEven(2));
console.log(checkEven(3));
console.log(checkEven(4));
