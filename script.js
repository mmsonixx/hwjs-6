//1
console.log("Завдання 1");
let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}

//2
console.log("Завдання 2");
for (let i = 0; i <= 20; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}

//3 
console.log("Завдання 3");
let seven = 0;
for (let i = 1; i <= 10; i++) {
    seven = 7 * i;
    console.log(` 7 * ${i} = ${seven}`);
}

//4
console.log("Завдання 4");
const n = 14;
for (let i = 0; true; i++) {
  if (i >= n) {
    break;
  }
  console.log(i);
}

//5
console.log("Завдання 5");
let a = 0;
while (a <= 20) {
  if (a % 3 === 0) {
    a++;
    continue;
  }
  console.log(a);
  a++;
}
  
   