// Перевіряємо, чи влазить повідомлення у дозволений розмір
// Якщо влазить — повертаємо як є
// Якщо не влазить — акуратно обрізаємо і додаємо 3 крапочки, щоб виглядало культурно )

const formatMessage = (message, maxLength) =>
  message.length <= maxLength ? message : `${message.slice(0, maxLength)}...`;


// Перевіряємо, чи вміє функція культурно обрізати довгі фрази.
console.log(formatMessage("Curabitur ligula sapien", 16)); 
// Очікуємо: "Curabitur ligula..."

// Тут довжина дозволяє не різати — функція має повернути все як є.
console.log(formatMessage("Curabitur ligula sapien", 23)); 
// Очікуємо: "Curabitur ligula sapien"

// Дивимось, чи не злякається довшого речення.
console.log(formatMessage("Vestibulum facilisis purus nec", 20)); 
// Очікуємо: "Vestibulum facilisis..."

// А тут знову все влазить — без ножиць.
console.log(formatMessage("Vestibulum facilisis purus nec", 30)); 
// Очікуємо: "Vestibulum facilisis purus nec"

// Перевіряємо, чи функція не розгубиться, коли фраза дуже довга.
console.log(formatMessage("Nunc sed turpis a felis in nunc fringilla", 15)); 
// Очікуємо: "Nunc sed turpis..."

// І фінальний тест — коли все поміщається і обрізати нічого не треба.
console.log(formatMessage("Nunc sed turpis a felis in nunc fringilla", 41)); 
// Очікуємо: "Nunc sed turpis a felis in nunc fringilla"
