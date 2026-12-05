
// חלק ג - מצאי את השגיאות

// שגיאה 1 - היה חסר return
function add(a, b) {
  return a + b;
}
console.log("סכום:", add(2, 3));


// שגיאה 2 - שם משתנה שגוי: nam במקום name
function greeting(name) {
  return "שלום " + name;
}
console.log(greeting("תמר"));


// שגיאה 3 - היה חסר ערך לפרמטר amount
const player = { name: "תמר", points: 10 };

function addPoints(p, amount) {
  p.points = p.points + amount;
}

addPoints(player, 1);
console.log(player.points);


// שגיאה 4 - היה צריך להפעיל את הפונקציה עם מספר
const double = x => x * 2;
console.log(double(4));


// שגיאה 5 - quantity הוגדר כמחרוזת במקום כמספר
const quantity = 3;
console.log(quantity + 10);
