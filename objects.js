

 // חלק ב - אובייקטים

// ב1 - יצירת אובייקט ספר

const book = {
    title: "מבוך הבדולח",
    author: "מיה קינן",
    pages: 320,
    price: 50
};

console.log(`${book.title} - ${book.pages} עמודים`);

book.inStock = true;
book.price = 55;


// ב2 - פונקציה שמחזירה כרטיס HTML

function bookCard(b) {
    return `
        <div style="border: 2px solid #777; padding: 15px; margin: 10px; width: 220px; text-align: center;">
            <h3>📘 ${b.title}</h3>
            <p>מחברת: ${b.author}</p>
            <p>${b.pages} עמודים</p>
            <p>💰 ${b.price} ש"ח</p>
        </div>
    `;
}


// ב3 - פונקציה שיוצרת אובייקט ספר

function createBook(title, author, pages, price = 50) {
    return {
        title: title,
        author: author,
        pages: pages,
        price: price
    };
}

const secondBook = createBook(
    "הסוד שביער",
    "מיה קינן",
    280,
    60
);


// הצגת שני הספרים

function renderBooks() {
    document.body.innerHTML = `
        <div style="display:flex; justify-content:center; flex-wrap:wrap;">
            ${bookCard(book)}
            ${bookCard(secondBook)}
        </div>

        <div style="text-align:center">
            <button onclick="giveDiscount()">הנחה על הספר הראשון</button>
        </div>
    `;
}

renderBooks();


// ב4 - פונקציה שמורידה אחוזים ממחיר הספר

function discount(b, percent) {
    b.price = b.price - (b.price * percent / 100);
}

function giveDiscount() {
    discount(book, 10);
    renderBooks();
}


// פונקציה שמוסיפה 1 למספר

function addOne(n) {
    return n + 1;
}

let x = 5;

addOne(x);

console.log("הערך שמחזירה הפונקציה:", addOne(x));
console.log("הערך של x:", x);


// תשובות לשאלות:

// 1. הפונקציה addOne(x) מחזירה 6, אבל הערך של x נשאר 5.

// 2. אחרי הפעלת discount(book, 10), מחיר הספר הראשון יורד
//    מ-55 ש"ח ל-49.5 ש"ח.

// 3. ההבדל הוא שמספר מועבר לפונקציה כערך,
//    ולכן שינוי הפרמטר לא משנה את המשתנה המקורי.
//    לעומת זאת, כאשר מעבירים אובייקט לפונקציה,
//    אפשר לשנות את המאפיינים של האובייקט המקורי.
