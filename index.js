// Q-1: Object creation and updation
const citizen = {
  name: 'Rushi',
  age: 18,
  occupation: 'Full Stack Developer',
};
citizen.age = 20;
console.log(`Updated age is : ${citizen.age}`);

citizen.age += 3;
console.log(`Age after 3 years : ${citizen.age}`);

const updatedCitizen = { ...citizen, city: 'Ahmedabad' };
for (key in updatedCitizen) {
  console.log(`${key}: ${updatedCitizen[key]}`);
}

// Q-2: Conversion of function
function isOlder(age1, age2) {
  let result;
  if (age1 > age2) {
    result = 'true';
  }
  return result;
}
console.log(isOlder(30, 25));

// Q-3: Arrow Functions – Strings
const isEmptyString = (str) => str.length === 0;
console.log(isEmptyString('Hello'));
console.log(isEmptyString(''));

// Q-4: String to Object
const strToObj = (str) => ({
  length: str.length,
  uppercase: str.toUpperCase(),
});
console.log(strToObj('hello'));

// Q_5: Number Analysis
const checkNum = (num) => {
  return {
    isPositive: num > 0,
    isNegative: num < 0,
  };
};
console.log(checkNum(10));

// Q-6: Rest Parameter Practice
const logValues = (first, second, ...rest) => {
  console.log('First Value: ', first);
  console.log('Second Value: ', second);
  console.log('Remaining Value: ', rest);
};
logValues(10, 20, 30, 40, 50);

// Q-7: Spread Operator
const mergeArr = (arr1, arr2) => [...arr1, ...arr2];
const first = [1, 2, 3];
const second = [4, 5, 6];
console.log(mergeArr(first, second));

// Q-8: Spread Operator(Order changed)
const mergedArray = (arr1, arr2) => [...arr2, ...arr1];
const first2 = [1, 2, 3];
const second2 = ['a', 'b', 'c'];
console.log(mergedArray(first2, second2));

//Q-9: Spread Operator - Object
const objArr = (obj, key, value) => ({
  ...obj,
  [key]: value,
});
const original = { name: 'Rahul', age: 18 };
const updated = objArr(original, 'city', 'Mehsana');
console.log(updated);

// Q-10: Object Destructuring
const printFruitDetail = ({ fname, color, availability }) => {
  return `The fruit ${fname} is ${color} and it is ${
    availability ? 'available' : 'not available'
  }`;
};
const fruit = { fname: 'Apple', color: 'Red', availability: true };
const fruit2 = { fname: 'Mango', color: 'Yellow', availability: false };
console.log(printFruitDetail(fruit));
console.log(printFruitDetail(fruit2));
