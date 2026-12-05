
// חלק א

// א1 - פונקציה שמחזירה ערך
function square(n) {
    return n * n;
}

console.log(square(5));


// א2 - ערך ברירת מחדל
function greet(name, greeting = "שלום") {
    return greeting + " " + name;
}

console.log(greet("תמר"));
console.log(greet("תמר", "בוקר טוב"));


// א3 - callback ופונקציית חץ
const calculate = (a, b, operation) => {
    return operation(a, b);
};

console.log(calculate(6, 3, (x, y) => x + y));
console.log(calculate(6, 3, (x, y) => x - y));
console.log(calculate(6, 3, (x, y) => x * y));
