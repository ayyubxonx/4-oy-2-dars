function m(first) {
  let result = Number(first);

  function inner(next) {
    if (next === "=") {
      return result;
    }
    if (!isNaN(next)) {
      result = Number(next);
      return inner;
    }
    if (next === "+") {
      return function (num) {
        result += Number(num);
        return inner;
      };
    }
    if (next === "-") {
      return function (num) {
        result -= Number(num);
        return inner;
      };
    }
    if (next === "*") {
      return function (num) {
        result *= Number(num);
        return inner;
      };
    }
    if (next === "/") {
      return function (num) {
        result /= Number(num);
        return inner;
      };
    }
  }

  return inner;
}

console.log(m("5")("+")("4")("=")); // 9
console.log(m("10")("-")("3")("=")); // 7
console.log(m("2")("*")("5")("=")); // 10
