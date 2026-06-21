// Задание 6.6.1

const isPalindrome = (str) => {
  const cleanedStr = str.toLowerCase()
  const reversedStr = cleanedStr.split('').reverse().join('')
  if (cleanedStr === reversedStr){
    return console.log('Слово',str,'является палиндромом')
  } else return console.log('Слово',str,'не является палиндромом')
}


isPalindrome('Довод')
isPalindrome('Генадий')


// Задание 6.6.2

const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know' ]
const filterArr = (arr) => {
  const newObj = [];
  return arr.filter(obj => {
    const key = JSON.stringify(obj);
    if (newObj[key]) return false;
    newObj[key] = true;
    return true;
  });
}
console.log(filterArr(arr))


//Задание 6.6.3

let userInput = Number(prompt("Введите число:"))
const newUserObj = (x) => {
    let boxs = []
    for (i = 0; i<=x; i++)
        boxs.push(i)
    console.log(boxs)
}

newUserObj(userInput)

//Задание 6.6.4

const board = [
  ['X', 'O', 'X'],
  ['O', 'X', 'O'],
  ['X', 'O', 'X']
];
for (let i = 0; i < 3; i++) {
  console.log(` ${board[i]}`);
}


//Задание 6.6.5

const obj = {
    some: 'some',
    dom: 'text',
    arr: [1, 2, 3, 4, 5],
    tom: 'there'
}

const arrValues = []
for (const key in obj) {
  arrValues.push(obj[key])
  if (Array.isArray(obj[key])) {
    arrValues.push(...obj[key])
  }
}
console.log(arrValues)


