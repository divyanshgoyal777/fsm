const machine = {
  initial: "q0",
  q0: { 1: "q1" },
  q1: { 1: "q1" },
};

const notEmpty = (input) => {
  let state = machine.initial;

  [...input].forEach((char) => {
    state = machine[state][char];
  });

  return state === "q1";
};

console.log(notEmpty("1"));
console.log(notEmpty("11"));
console.log(notEmpty("111"));
console.log(notEmpty("1111"));
