const isAwesome = (names) => {
  const isAwesomeArr = names.map((name) => {
    return `${name} is awesome`;
  });
  return isAwesomeArr;
};
const result = isAwesome("sharon", "billy", "chad", "cheryl");

const getBigNumbers = (numbers) => {
  const biggerThanTen = numbers.filter((num) => {
    return num > 10;
  });
  return biggerThanTen;
};

const result2 = getBigNumbers([2, 3, 4, 6, 7, 8, 9]);
