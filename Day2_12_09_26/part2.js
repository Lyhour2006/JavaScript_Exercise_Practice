// Exercise 1 - Grade calculator
let score = 50;
if (score >= 90) {
    console.log("A");
}
else if (score >= 80) {
    console.log("B");
}
else if (score >= 70) {
    console.log("C");
}
else if (score >= 60) {
    console.log("D");
}
else
    console.log("F");
// Exercise 2 - Even and Odd number
for (let i = 1; i<=20; i++){
    let result = i % 2 === 0 ? "Even" : "Odd";
    
    console.log(i + ": " + result);
}
// Exercise 3 - Sums of numbers
let sum = 0;
for (let i=1; i<=10; i++) {
    sum += i;
}
console.log(sum);
// Exercise 4 - Skip and Stop
for (let i=1; i<=10; i++) {
    if (i==5)
        continue;
    if (i==8)
        break;
    console.log(i);
}
// Exercise 5 - Number Pattern
for (let i=1; i<=5; i++) {
    let num = "";
    for (let j=1; j<=i; j++){
        num += j;
    }
    console.log(num);
}