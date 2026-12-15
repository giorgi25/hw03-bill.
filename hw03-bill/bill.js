// split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

//calculate each friends whole sgare
const eachshare = (bill - leftover) / friends;
console.log(`Each friend pays:${eachshare}, leftover:${leftover}`);

//check if the number of driends is even or odd
const isEvenFriends = friends % 2 === 0;
console.log(`is friends count even? ${isEvenFriends}`);

//check if wallet has enough money and bill is greater than 0
const canPay = wallet >= eachshare && bill > 0;
console.log(`can pay? ${canPay}`);

console.log(`Number("ten") result:${Number("ten")}`);